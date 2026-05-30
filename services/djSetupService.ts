import {
  collection,
  getDocs,
  addDoc,
  doc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";

import { db } from "@/firebase/config";

import { DJSetup } from "@/types/djSetup";

import { uploadToCloudinary } from "./cloudinary";

export async function getDJSetups() {
  const snapshot = await getDocs(
    collection(db, "djSetups")
  );

  return snapshot.docs.map((doc) => ({
    firestoreId: doc.id,
    ...doc.data(),
  }));
}

export async function addDJSetup(
  file: File,
  djSetup: Omit<DJSetup, "image">
) {
  const imageUrl =
    await uploadToCloudinary(file);

  await addDoc(
    collection(db, "djSetups"),
    {
      ...djSetup,
      image: imageUrl,
    }
  );
}

export async function updateDJSetup(
  firestoreId: string,
  data: Partial<DJSetup>
) {
  await updateDoc(
    doc(
      db,
      "djSetups",
      firestoreId
    ),
    data
  );
}

export async function deleteDJSetup(
  firestoreId: string
) {
  await deleteDoc(
    doc(
      db,
      "djSetups",
      firestoreId
    )
  );
}