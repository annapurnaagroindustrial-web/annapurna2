import { useState, useEffect, useCallback } from "react";
import { Product, products as staticProducts, categories as staticCategories } from "@/data/products";

let cachedProducts: Product[] | null = null;
let listeners: Array<(products: Product[]) => void> = [];

const notify = (products: Product[]) => {
  cachedProducts = products;
  listeners.forEach((l) => l(products));
};

const fetchProducts = async (): Promise<Product[]> => {
  try {
    const { db } = await import("@/lib/firebase");
    if (!db) throw new Error("No db");
    const { collection, getDocs, orderBy, query } = await import("firebase/firestore");
    const snap = await getDocs(query(collection(db, "products"), orderBy("name")));
    if (snap.empty) return staticProducts;
    return snap.docs.map((doc) => {
      const d = doc.data();
      const images = Array.isArray(d.images) ? d.images.filter(Boolean) : [];
      const fallbackImages = [d.image, d.image2].filter(Boolean);
      const allImages = (images.length > 0 ? images : fallbackImages) as string[];

      return {
        id: doc.id,
        name: d.name || "",
        price: d.price,
        priceMax: d.priceMax,
        category: d.category || "",
        image: allImages[0] || "",
        image2: allImages[1],
        images: allImages,
        description: d.description || "",
        features: d.features || [],
        inStock: d.inStock ?? true,
        rating: d.rating ?? 4.0,
        reviews: d.reviews ?? 0,
        badge: d.badge,
      } as Product;
    });
  } catch {
    return staticProducts;
  }
};

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>(cachedProducts || staticProducts);
  const [loading, setLoading] = useState(!cachedProducts);

  useEffect(() => {
    listeners.push(setProducts);
    if (!cachedProducts) {
      fetchProducts().then((p) => {
        notify(p);
        setLoading(false);
      });
    }
    return () => {
      listeners = listeners.filter((l) => l !== setProducts);
    };
  }, []);

  const refetch = useCallback(async () => {
    setLoading(true);
    const p = await fetchProducts();
    notify(p);
    setLoading(false);
  }, []);

  const categories = (() => {
    const counts: Record<string, number> = {};
    products.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    const cats = Object.entries(counts)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([name, count]) => ({ name, count }));
    return [{ name: "All", count: products.length }, ...cats];
  })();

  const categoryNames = categories.filter((c) => c.name !== "All").map((c) => c.name);

  return { products, categories, categoryNames, loading, refetch };
};

export const addProduct = async (product: Omit<Product, "id">): Promise<string> => {
  const { db } = await import("@/lib/firebase");
  const { collection, addDoc } = await import("firebase/firestore");
  const ref = await addDoc(collection(db, "products"), product);
  const updated = await fetchProducts();
  notify(updated);
  return ref.id;
};

export const updateProduct = async (id: string, data: Partial<Product>): Promise<void> => {
  const { db } = await import("@/lib/firebase");
  const { doc, updateDoc } = await import("firebase/firestore");
  const { id: _, ...rest } = data;
  await updateDoc(doc(db, "products", id), rest);
  const updated = await fetchProducts();
  notify(updated);
};

export const deleteProduct = async (id: string): Promise<void> => {
  const { db } = await import("@/lib/firebase");
  const { doc, deleteDoc } = await import("firebase/firestore");
  await deleteDoc(doc(db, "products", id));
  const updated = await fetchProducts();
  notify(updated);
};