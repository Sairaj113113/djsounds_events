"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import {
  addDJSetup,
  getDJSetups,
  deleteDJSetup,
  updateDJSetup,
} from "@/services/djSetupService";

import { DJSetup } from "@/types/djSetup";

export default function AdminDJSetupsPage() {
  const [djSetups, setDJSetups] =
    useState<DJSetup[]>([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] =
    useState("");

  const [imageFile, setImageFile] =
    useState<File | null>(null);

  const [previewUrl, setPreviewUrl] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [success, setSuccess] =
    useState("");

  const [editingFirestoreId, setEditingFirestoreId] =
    useState<string | null>(null);

  const [editingMode, setEditingMode] =
    useState(false);

  useEffect(() => {
    loadDJSetups();
  }, []);

  const loadDJSetups = async () => {
    const data = await getDJSetups();
    setDJSetups(data as DJSetup[]);
  };

  const generateId = () => {
    if (djSetups.length === 0) {
      return "KE-DJ-001";
    }

    const maxNumber = Math.max(
      ...djSetups.map((item) => {
        const number = parseInt(
          item.id.replace("KE-DJ-", "")
        );
        return isNaN(number) ? 0 : number;
      })
    );

    return `KE-DJ-${String(maxNumber + 1).padStart(3, "0")}`;
  };

  const handleUpload = async () => {
    if (!title.trim()) {
      alert("Enter Title");
      return;
    }

    setLoading(true);

    try {
      if (editingMode && editingFirestoreId) {
        await updateDJSetup(editingFirestoreId, {
          title,
          description,
        });

        setSuccess("DJ Setup Updated Successfully");
        setEditingMode(false);
        setEditingFirestoreId(null);
      } else {
        if (!imageFile) {
          alert("Select Image");
          setLoading(false);
          return;
        }

        await addDJSetup(imageFile, {
          id: generateId(),
          title,
          description,
        });

        setSuccess("DJ Setup Uploaded Successfully");
      }

      setTitle("");
      setDescription("");
      setImageFile(null);
      setPreviewUrl("");

      await loadDJSetups();
    } catch (error) {
      console.error(error);
      alert("Operation Failed");
    }

    setLoading(false);
  };

 const handleDelete = async (
  firestoreId: string
) => {
  try {
    await deleteDJSetup(
      firestoreId
    );

    setSuccess(
      "DJ Setup Deleted Successfully"
    );

    await loadDJSetups();

  } catch (error) {
    console.error(error);

    alert("Delete Failed");
  }
};

  const handleEdit = (item: DJSetup) => {
    setEditingMode(true);
    setEditingFirestoreId(item.firestoreId || null);
    setTitle(item.title);
    setDescription(item.description);
    setPreviewUrl(item.image);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditingMode(false);
    setEditingFirestoreId(null);
    setTitle("");
    setDescription("");
    setImageFile(null);
    setPreviewUrl("");
    setSuccess("");
  };

  return (
    <main className="min-h-screen bg-[#FAF7F2]">

      {/* Header */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <Link
          href="/admin/dashboard"
          className="text-[#D4AF37] mb-4 inline-block text-sm tracking-wide hover:underline"
        >
          ← Back to Dashboard
        </Link>

        <p className="uppercase tracking-[3px] text-[#D4AF37] text-sm mb-2 font-medium">
          DJ Setups Management
        </p>

        <h1 className="text-5xl font-serif text-black">
          DJ Setups
        </h1>
      </section>

      {/* Upload / Edit Form */}
      <section className="max-w-2xl mx-auto px-4 pb-10">
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#F0EAD6]">

          <h2 className="text-2xl font-serif text-black mb-6">
            {editingMode ? "Edit DJ Setup" : "Upload DJ Setup"}
          </h2>

          {success && (
            <div className="bg-green-100 text-green-700 rounded-xl p-3 mb-5 text-sm">
              {success}
            </div>
          )}

          <div className="space-y-4">

            {/* DJ Setup ID */}
            <div>
              <label className="block text-black text-sm font-medium mb-1.5">
                DJ Setup ID
              </label>
              <input
                type="text"
                value={editingMode ? (djSetups.find(d => d.firestoreId === editingFirestoreId)?.id ?? "") : generateId()}
                readOnly
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 bg-gray-50 text-black font-mono text-sm"
              />
            </div>

            {/* Image Upload */}
            {!editingMode && (
              <div>
                <label className="block text-black text-sm font-medium mb-1.5">
                  DJ Setup Image
                </label>
                <label className="flex items-center justify-center gap-2 border border-[#D4AF37] rounded-xl py-3 px-4 cursor-pointer hover:bg-[#FFF9E8] transition bg-white">
                  <span>📷</span>
                  <span className="font-medium text-sm">Upload DJ Setup Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) => {
                      const file = e.target.files?.[0] || null;
                      setImageFile(file);
                      if (file) {
                        setPreviewUrl(URL.createObjectURL(file));
                      }
                    }}
                  />
                </label>

                {imageFile && (
                  <div className="mt-3">
                    <p className="text-green-700 text-sm mb-2">
                      Selected: {imageFile.name}
                    </p>
                    <img
                      src={previewUrl}
                      alt="Preview"
                      className="w-full rounded-2xl border border-gray-100"
                    />
                  </div>
                )}
              </div>
            )}

            {/* Preview when editing */}
            {editingMode && previewUrl && (
              <div>
                <label className="block text-black text-sm font-medium mb-1.5">
                  Current Image
                </label>
                <img
                  src={previewUrl}
                  alt="Current"
                  className="w-full rounded-2xl border border-gray-100"
                />
              </div>
            )}

            {/* Title */}
            <div>
              <label className="block text-black text-sm font-medium mb-1.5">
                Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter DJ setup title..."
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-black text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-black text-sm font-medium mb-1.5">
                Description
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter DJ setup description..."
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-black text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition resize-none"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-1">
              <button
                onClick={handleUpload}
                disabled={loading}
                className="flex-1 bg-[#D4AF37] text-white py-3.5 rounded-2xl font-semibold shadow-md hover:opacity-90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
              >
                {loading
                  ? editingMode ? "Updating..." : "Uploading..."
                  : editingMode ? "Update DJ Setup" : "Upload DJ Setup"}
              </button>

              {editingMode && (
                <button
                  onClick={handleCancelEdit}
                  className="flex-1 border border-gray-200 text-black py-3.5 rounded-2xl font-semibold hover:bg-gray-50 transition text-sm"
                >
                  Cancel
                </button>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* Existing DJ Setups Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-24">

        <h2 className="text-3xl font-serif text-black mb-8">
          Existing DJ Setups
        </h2>

        {djSetups.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            <p className="text-5xl mb-4">🎧</p>
            <p className="text-lg">No DJ Setups uploaded yet.</p>
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-8">
          {djSetups.map((item, index) => (
            <div
              key={item.firestoreId || index}
              className="bg-white rounded-3xl overflow-hidden shadow-sm flex flex-col"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-auto block"
              />

              <div className="p-6 flex flex-col flex-1">

                <div className="flex-1">
                  <p className="text-[#D4AF37] text-xs uppercase font-bold tracking-wider mb-2">
                    {item.id}
                  </p>

                  <h3 className="text-2xl font-serif text-black mb-3">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="flex gap-4 mt-6">
                  <button
                    onClick={() => handleEdit(item)}
                    className="flex-1 border border-[#D4AF37] text-[#D4AF37] py-3 rounded-2xl text-sm font-medium hover:bg-[#D4AF37] hover:text-white transition-all duration-300"
                  >
                    ✏ Edit
                  </button>

                  <button
                    onClick={() =>
                      item.firestoreId &&
                      handleDelete(item.firestoreId)
                    }
                    className="flex-1 border border-red-200 text-red-500 py-3 rounded-2xl text-sm font-medium hover:bg-red-50 transition-all duration-300"
                  >
                    🗑 Delete
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

      </section>

    </main>
  );
}