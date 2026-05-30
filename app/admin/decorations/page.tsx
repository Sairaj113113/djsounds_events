"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import {
  addDecoration,
  getDecorations,
  deleteDecoration,
  updateDecoration,
} from "@/services/decorationService";
import { getCategories } from "@/services/categoryService";

import { Decoration } from "@/types/decoration";

export default function AdminDecorationsPage() {
  const [decorations, setDecorations] =
    useState<Decoration[]>([]);
  const [categories, setCategories] =
    useState<string[]>([]);

  const [title, setTitle] = useState("");
  const [category, setCategory] =
    useState("");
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
    loadDecorations();
    loadCategories();
  }, []);

  const loadCategories = async () => {
    const data = await getCategories();
    const names = data
      .map((cat) => cat.name)
      .filter((name): name is string => Boolean(name));

    setCategories(names);

    if (!category && names.length > 0) {
      setCategory(names[0]);
    }
  };

  const loadDecorations = async () => {
    const data =
      await getDecorations();

    setDecorations(
      data as Decoration[]
    );
  };

 const generateId = () => {
  if (decorations.length === 0) {
    return "KE-DEC-001";
  }

  const maxNumber = Math.max(
    ...decorations.map((item) => {
      const number =
        parseInt(
          item.id.replace(
            "KE-DEC-",
            ""
          )
        );

      return isNaN(number)
        ? 0
        : number;
    })
  );

  return `KE-DEC-${String(
    maxNumber + 1
  ).padStart(3, "0")}`;
};
  const handleUpload = async () => {
  if (!title.trim()) {
    alert("Enter Title");
    return;
  }

  setLoading(true);

  try {

    if (
      editingMode &&
      editingFirestoreId
    ) {

      await updateDecoration(
        editingFirestoreId,
        {
          title,
          category,
          description,
        }
      );

      setSuccess(
        "Decoration Updated Successfully"
      );

      setEditingMode(false);

      setEditingFirestoreId(
        null
      );

    } else {

      if (!imageFile) {
        alert("Select Image");
        return;
      }

      await addDecoration(
        imageFile,
        {
          id: generateId(),
          title,
          category,
          description,
        }
      );

      setSuccess(
        "Decoration Uploaded Successfully"
      );
    }

    setTitle("");
    setCategory(categories[0] ?? "");
    setDescription("");
    setImageFile(null);
    setPreviewUrl("");

    await loadDecorations();

  } catch (error) {

    console.error(error);

    alert(
      "Operation Failed"
    );

  }

  setLoading(false);
};

 const handleDelete = async (
  firestoreId: string
) => {
  try {
    await deleteDecoration(
      firestoreId
    );

    setSuccess(
      "Decoration Deleted Successfully"
    );

    await loadDecorations();

  } catch (error) {
    console.error(error);

    alert(
      "Delete Failed"
    );
  }
};

const handleEdit = (
  item: Decoration
) => {
  setEditingMode(true);

  setEditingFirestoreId(
    item.firestoreId || null
  );

  setTitle(item.title);

  setCategory(item.category);

  setDescription(
    item.description
  );

  setPreviewUrl(item.image);

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

  return (
    <main className="min-h-screen bg-[#FAF7F2]">

      <section className="max-w-7xl mx-auto px-6 py-16">

        <Link
          href="/admin/dashboard"
          className="text-[#D4AF37] mb-4 inline-block"
        >
          ← Back to Dashboard
        </Link>

        <p className="uppercase tracking-[3px] text-[#D4AF37] text-sm mb-2">
          Decorations Management
        </p>

        <h1 className="text-5xl font-serif text-black">
          Decorations
        </h1>

      </section>

      <section className="max-w-2xl mx-auto px-4 pb-8">

  <div className="bg-white rounded-2xl p-5 shadow-sm">

    <h2 className="text-2xl font-serif text-black mb-4">
      Upload Decoration
    </h2>

    {success && (
      <div
        className="
          bg-green-100
          text-green-700
          rounded-xl
          p-3
          mb-4
        "
      >
        {success}
      </div>
    )}

    <div className="space-y-3">

      {/* Decoration ID */}
      <div>

        <label className="block text-black mb-1">
          Decoration ID
        </label>

        <input
          type="text"
          value={generateId()}
          readOnly
          className="
            w-full
            border
            rounded-lg
            px-4
            py-2
            bg-gray-100
            text-black
          "
        />

      </div>

      {/* Image Upload */}
      <div>

        <label className="block text-black mb-1">
          Decoration Image
        </label>

        <label
          className="
            flex
            items-center
            justify-center
            gap-2
            border
            border-[#D4AF37]
            rounded-lg
            py-3
            px-4
            cursor-pointer
            hover:bg-[#FFF9E8]
            transition
          "
        >

          <span>📷</span>

          <span className="font-medium">
            Upload Decoration Image
          </span>

          <input
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => {
              const file =
                e.target.files?.[0] ||
                null;

              setImageFile(file);

              if (file) {
                setPreviewUrl(
                  URL.createObjectURL(
                    file
                  )
                );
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
              className="
                w-full
                rounded-xl
                border
              "
            />

          </div>
        )}

      </div>

      {/* Title */}
      <div>

        <label className="block text-black mb-1">
          Title
        </label>

        <input
          type="text"
          value={title}
          onChange={(e) =>
            setTitle(
              e.target.value
            )
          }
          className="
            w-full
            border
            rounded-lg
            px-4
            py-2
            text-black
          "
        />

      </div>

      {/* Category */}
      <div>

<select
  value={category}
  onChange={(e) =>
    setCategory(
      e.target.value
    )
  }
  className="
    w-full
    border
    rounded-lg
    px-4
    py-2
    text-black
  "
>
  {categories.map((c) => (
    <option
      key={c}
      value={c}
    >
      {c}
    </option>
  ))}
</select>
</div>

      {/* Description */}
      <div>

        <label className="block text-black mb-1">
          Description
        </label>

        <textarea
          rows={3}
          value={description}
          onChange={(e) =>
            setDescription(
              e.target.value
            )
          }
          className="
            w-full
            border
            rounded-lg
            px-4
            py-2
            text-black
          "
        />

      </div>

      <div className="pt-4">
  <button
    onClick={handleUpload}
    disabled={loading}
    className="
      w-full
      bg-[#D4AF37]
      text-white
      py-4
      rounded-xl
      font-medium
      hover:opacity-90
      transition
      disabled:opacity-50
    "
  >
    {loading
      ? "Saving..."
      : editingMode
      ? "Update Decoration"
      : "Save Decoration"}
  </button>
</div>

    </div>

  </div>

</section>

      <section className="max-w-7xl mx-auto px-6 pb-24">

        <h2 className="text-3xl font-serif text-black mb-8">
          Existing Decorations
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {decorations.map(
            (
              item,
              index
            ) => (
              <div
  key={
    item.firestoreId ||
    index
  }
  className="
    bg-white
    rounded-3xl
    overflow-hidden
    shadow-sm
    flex
    flex-col
    min-h-[500px]
  "
>
 <img
  src={item.image}
  alt={item.title}
  className="
    w-full
    h-auto
    block
  "
/>

  <div className="p-6 flex flex-col flex-1">

  <div className="flex-1">

    <p className="text-[#D4AF37] text-xs uppercase mb-2">
      {item.id}
    </p>

    <p className="text-gray-500 text-xs uppercase mb-3">
      {item.category}
    </p>

    <h3 className="text-2xl font-serif text-black mb-3">
      {item.title}
    </h3>

    <p className="text-gray-600 text-sm">
      {item.description}
    </p>

  </div>

      <div className="flex gap-4 mt-6">

    <button
      onClick={() =>
        handleEdit(item)
      }
      className="
        flex-1
        border
        border-[#D4AF37]
        text-[#D4AF37]
        py-3
        rounded-2xl
        text-sm
        font-medium
        hover:bg-[#D4AF37]
        hover:text-white
        transition-all
        duration-300
      "
    >
      ✏ Edit
    </button>

    <button
      onClick={() =>
        item.firestoreId &&
        handleDelete(
          item.firestoreId
        )
      }
      className="
        flex-1
        border
        border-red-200
        text-red-500
        py-3
        rounded-2xl
        text-sm
        font-medium
        hover:bg-red-50
        transition-all
        duration-300
      "
    >
      🗑 Delete
    </button>

  </div>

</div>

    </div>

 
            )
          )}

        </div>

      </section>

    </main>
  );
}