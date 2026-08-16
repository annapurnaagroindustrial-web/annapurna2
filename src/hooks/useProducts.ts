import { useState, useEffect, useCallback } from "react";
import { Product, products as staticProducts, categories as staticCategories } from "@/data/products";

let cachedProducts: Product[] | null = null;
let listeners: Array<(products: Product[]) => void> = [];
let productFetchPromise: Promise<Product[]> | null = null;

const isLocalDevelopment =
  import.meta.env.DEV && ["localhost", "127.0.0.1", "::1"].includes(window.location.hostname);
const LOCAL_PRODUCT_OVERRIDES_KEY = "annapurna-local-product-overrides";

type LocalProductOverride = Partial<Product> & { __deleted?: boolean };

const normalizeProductRating = (rating: unknown) =>
  Math.min(5, Math.max(4.5, Number(rating) || 4.5));

const normalizeProduct = (product: Product): Product => ({
  ...product,
  rating: normalizeProductRating(product.rating),
});

const readLocalOverrides = (): Record<string, LocalProductOverride> => {
  if (!isLocalDevelopment) return {};
  try {
    const saved = localStorage.getItem(LOCAL_PRODUCT_OVERRIDES_KEY);
    if (!saved) return {};
    const parsed = JSON.parse(saved);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
};

const applyLocalOverrides = (products: Product[]): Product[] => {
  if (!isLocalDevelopment) return products;
  const overrides = readLocalOverrides();
  const existing = products
    .filter((product) => !overrides[product.id]?.__deleted)
    .map((product) => ({ ...product, ...overrides[product.id], id: product.id }));
  const added = Object.entries(overrides)
    .filter(([id, value]) => id.startsWith("local-") && !value.__deleted)
    .map(([id, value]) => ({ ...value, id } as Product));
  return [...existing, ...added].map(normalizeProduct);
};

const saveLocalOverride = (id: string, data: LocalProductOverride) => {
  const overrides = readLocalOverrides();
  overrides[id] = { ...overrides[id], ...data };
  localStorage.setItem(LOCAL_PRODUCT_OVERRIDES_KEY, JSON.stringify(overrides));
};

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
    if (snap.empty) return applyLocalOverrides(staticProducts.map(normalizeProduct));
    const fetchedProducts = snap.docs.filter((doc) => doc.id !== "_site_appearance" && doc.data().kind !== "siteAppearance").map((doc) => {
      const d = doc.data();
      const images = Array.isArray(d.images) ? d.images.filter(Boolean) : [];
      const fallbackImages = [d.image, d.image2].filter(Boolean);
      const allImages = (images.length > 0 ? images : fallbackImages) as string[];

      const staticProd = staticProducts.find(
        (sp) => sp.id === doc.id || sp.id === d.legacyId || sp.name === d.name
      );

      return {
        id: doc.id,
        name: d.name || "",
        slug: d.slug || staticProd?.slug || "",
        price: d.price,
        priceMax: d.priceMax,
        category: d.category || "",
        image: allImages[0] || "",
        image2: allImages[1],
        images: allImages,
        description: d.description || "",
        features: d.features || [],
        inStock: d.inStock ?? true,
        rating: normalizeProductRating(d.rating),
        reviews: d.reviews ?? 0,
        testimonials: Array.isArray(d.testimonials) ? d.testimonials : staticProd?.testimonials,
        badge: d.badge,
        youtubeUrl: typeof d.youtubeUrl === "string" ? d.youtubeUrl.trim() : "",
        videoAutoplay: d.videoAutoplay ?? false,
        videoMuted: d.videoMuted ?? true,
      } as Product;
    });
    return applyLocalOverrides(fetchedProducts);
  } catch {
    return applyLocalOverrides(staticProducts.map(normalizeProduct));
  }
};

export const useProducts = ({ immediate = false }: { immediate?: boolean } = {}) => {
  const [products, setProducts] = useState<Product[]>(cachedProducts || staticProducts.map(normalizeProduct));
  const [loading, setLoading] = useState(!cachedProducts);

  useEffect(() => {
    listeners.push(setProducts);
    if (!cachedProducts) {
      const loadProducts = () => {
        productFetchPromise ||= fetchProducts();
        productFetchPromise.then((p) => {
          notify(p);
          setLoading(false);
        });
      };
      let scheduleId: number;
      // Static product data renders immediately. Keep the much larger Firebase
      // bundle outside the initial mobile rendering window, then refresh from
      // Firestore once the visitor has had time to see and use the page.
      scheduleId = window.setTimeout(loadProducts, immediate ? 0 : 8000);
      return () => {
        listeners = listeners.filter((l) => l !== setProducts);
        window.clearTimeout(scheduleId);
      };
    }
    return () => {
      listeners = listeners.filter((l) => l !== setProducts);
    };
  }, [immediate]);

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
  if (isLocalDevelopment) {
    const id = `local-${Date.now()}`;
    saveLocalOverride(id, product);
    notify(applyLocalOverrides(cachedProducts || staticProducts.map(normalizeProduct)));
    return id;
  }
  const { db } = await import("@/lib/firebase");
  const { collection, addDoc } = await import("firebase/firestore");
  const ref = await addDoc(collection(db, "products"), product);
  const updated = await fetchProducts();
  notify(updated);
  return ref.id;
};

export const updateProduct = async (id: string, data: Partial<Product>): Promise<void> => {
  if (isLocalDevelopment) {
    saveLocalOverride(id, data);
    notify(applyLocalOverrides(cachedProducts || staticProducts.map(normalizeProduct)));
    return;
  }
  const { db } = await import("@/lib/firebase");
  const { doc, updateDoc } = await import("firebase/firestore");
  const { id: _, ...rest } = data;
  await updateDoc(doc(db, "products", id), rest);
  const updated = await fetchProducts();
  notify(updated);
};

export const deleteProduct = async (id: string): Promise<void> => {
  if (isLocalDevelopment) {
    saveLocalOverride(id, { __deleted: true });
    notify(applyLocalOverrides(cachedProducts || staticProducts.map(normalizeProduct)));
    return;
  }
  const { db } = await import("@/lib/firebase");
  const { doc, deleteDoc } = await import("firebase/firestore");
  await deleteDoc(doc(db, "products", id));
  const updated = await fetchProducts();
  notify(updated);
};
