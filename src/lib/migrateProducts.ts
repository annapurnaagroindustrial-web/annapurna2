import { products } from "@/data/products";

export const migrateProductsToFirestore = async (): Promise<number> => {
  const { db } = await import("@/lib/firebase");
  const { collection, getDocs, writeBatch, doc } = await import("firebase/firestore");

  // Check if products already exist
  const snap = await getDocs(collection(db, "products"));
  if (!snap.empty) {
    throw new Error(`Firestore already has ${snap.size} products. Delete them first or skip migration.`);
  }

  const batch = writeBatch(db);
  products.forEach((p) => {
    const ref = doc(collection(db, "products"));
    const { id, ...data } = p;
    batch.set(ref, { ...data, legacyId: id });
  });

  await batch.commit();
  return products.length;
};
