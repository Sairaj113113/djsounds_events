import {
  collection,
  getDocs,
  addDoc,
  doc,
  updateDoc,
  deleteDoc,
  CollectionReference,
} from "firebase/firestore";

import { db } from "@/firebase/config";

import { Decoration } from "@/types/decoration";

import { uploadToCloudinary } from "./cloudinary";

const decorationIdNumber = (id: unknown) => {
  if (typeof id !== "string") {
    return Number.MAX_SAFE_INTEGER;
  }

  const match = id.match(/^KE-DEC-(\d+)$/);
  if (!match) {
    return Number.MAX_SAFE_INTEGER;
  }

  return parseInt(match[1], 10);
};

export async function getDecorations(): Promise<Array<Decoration & { firestoreId: string }>> {
  const decorationsCollection = collection(db, "decorations") as CollectionReference<Decoration>;
  const snapshot = await getDocs(decorationsCollection);

  return snapshot.docs
    .map((doc) => ({
      firestoreId: doc.id,
      ...doc.data(),
    }))
    .sort((a, b) => {
      return (
        decorationIdNumber(a.id) -
        decorationIdNumber(b.id)
      );
    });
}

export async function addDecoration(
  file: File,
  decoration: Omit<Decoration, "image">
) {
  const imageUrl =
    await uploadToCloudinary(file);

  await addDoc(
    collection(
      db,
      "decorations"
    ),
    {
      ...decoration,
      image: imageUrl,
    }
  );
}

export async function updateDecoration(
  firestoreId: string,
  data: Partial<Decoration>
) {
  await updateDoc(
    doc(
      db,
      "decorations",
      firestoreId
    ),
    data
  );
}

export async function deleteDecoration(
  firestoreId: string
) {
  await deleteDoc(
    doc(
      db,
      "decorations",
      firestoreId
    )
  );
}

export interface BulkDecorationInput {
  id: string;
  title: string;
  category: string;
  description: string;
  imageFile: File;
}

export async function addBulkDecorations(
  decorations: BulkDecorationInput[],
  onProgress?: (completed: number) => void
) {
  let completed = 0;

  for (const decoration of decorations) {
    const imageUrl = await uploadToCloudinary(
      decoration.imageFile
    );

    await addDoc(
      collection(db, "decorations"),
      {
        id: decoration.id,
        title: decoration.title,
        category: decoration.category,
        description: decoration.description,
        image: imageUrl,
      }
    );

    completed += 1;
    onProgress?.(completed);
  }
}