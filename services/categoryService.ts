import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

import { db } from "@/firebase/config";

const categoriesRef = collection(db, "categories");

// Get all categories
export const getCategories = async () => {
  const snapshot = await getDocs(categoriesRef);

  return snapshot.docs.map((docSnap) => {
    const data = docSnap.data();

    // Handle both flat { name: "Wedding" }
    // and nested { name: { name: "Wedding" } } shapes
    const rawName = data.name;
    const resolvedName =
      typeof rawName === "object" && rawName !== null && "name" in rawName
        ? rawName.name
        : typeof rawName === "string"
        ? rawName
        : "";

    return {
      id: docSnap.id,
      name: resolvedName as string,
    };
  });
};

// Add category — always saves name as a plain string
export const addCategory = async (name: string) => {
  return await addDoc(categoriesRef, {
    name: typeof name === "string" ? name : (name as any).name ?? "",
  });
};

// Update category — always saves name as a plain string
export const updateCategory = async (id: string, name: string) => {
  const categoryDoc = doc(db, "categories", id);

  return await updateDoc(categoryDoc, {
    name: typeof name === "string" ? name : (name as any).name ?? "",
  });
};

// Delete category
export const deleteCategory = async (id: string) => {
  const categoryDoc = doc(db, "categories", id);

  return await deleteDoc(categoryDoc);
};