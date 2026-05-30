"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import {
  getCategories,
  addCategory,
  updateCategory,
  deleteCategory,
} from "@/services/categoryService";

type Category = {
  id: string;
  name: string;
};

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [newName, setNewName] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState("");

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    setLoading(true);
    try {
      const data = await getCategories();
      setCategories(data as Category[]);
    } catch (err) {
      console.error(err);
      setError("Failed to load categories.");
    }
    setLoading(false);
  };

  const flash = (msg: string) => {
    setSuccess(msg);
    setTimeout(() => setSuccess(""), 3000);
  };

  const handleAdd = async () => {
    if (!newName.trim()) {
      setError("Please enter a category name.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      await addCategory(newName.trim());
      setNewName("");
      flash("Category added successfully.");
      await load();
    } catch (err) {
      console.error(err);
      setError("Failed to add category.");
    }
    setSubmitting(false);
  };

  const handleEditSave = async (id: string) => {
    if (!editingName.trim()) {
      setError("Category name cannot be empty.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      await updateCategory(id, editingName.trim());
      setEditingId(null);
      setEditingName("");
      flash("Category updated successfully.");
      await load();
    } catch (err) {
      console.error(err);
      setError("Failed to update category.");
    }
    setSubmitting(false);
  };

 const [deleteOpen, setDeleteOpen] = useState(false);

const [categoryToDelete, setCategoryToDelete] = useState<{
  id: string;
  name: string;
} | null>(null);

const handleDelete = async () => {
  if (!categoryToDelete) return;

  try {
    await deleteCategory(categoryToDelete.id);

    flash("Category deleted.");

    await load();

    setDeleteOpen(false);
    setCategoryToDelete(null);
  } catch (err) {
    console.error(err);
    setError("Failed to delete category.");
  }
};

  const startEdit = (cat: Category) => {
    setEditingId(cat.id);
    setEditingName(cat.name);
    setError("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingName("");
    setError("");
  };

  return (
    <main className="min-h-screen bg-[#FAF9F6]">

      {/* ── Header ─────────────────────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 pt-14 pb-8">
        <Link
          href="/admin/dashboard"
          className="text-[#D4AF37] text-sm tracking-wide hover:underline inline-block mb-6"
        >
          ← Back to Dashboard
        </Link>

        <p className="uppercase tracking-[3px] text-[#D4AF37] text-xs font-semibold mb-2">
          Admin Panel
        </p>

        <div className="flex items-center justify-between gap-4 flex-wrap">
          <h1 className="text-4xl font-serif text-[#0F172A]">
            Categories
          </h1>
          <span className="text-sm text-gray-400 font-medium">
            {categories.length} categor{categories.length === 1 ? "y" : "ies"}
          </span>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-24 space-y-8">

        {/* ── Feedback banners ──────────────────────────────────────────── */}
        {success && (
          <div className="flex items-center gap-3 bg-green-50 border border-green-200 text-green-700 rounded-2xl px-5 py-3.5 text-sm font-medium">
            <span className="text-lg">✓</span>
            {success}
          </div>
        )}
        {error && (
          <div className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-600 rounded-2xl px-5 py-3.5 text-sm font-medium">
            <span className="text-lg">✕</span>
            {error}
          </div>
        )}

        {/* ── Add Category Card ─────────────────────────────────────────── */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-7">
          <h2 className="text-xl font-serif text-[#0F172A] mb-5">
            Add New Category
          </h2>

          <div className="flex gap-3 flex-col sm:flex-row">
            <input
              type="text"
              value={newName}
              onChange={(e) => {
                setNewName(e.target.value);
                setError("");
              }}
              onKeyDown={(e) => e.key === "Enter" && handleAdd()}
              placeholder="e.g. Wedding, Reception, Birthday..."
              className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-[#0F172A] text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition"
              suppressHydrationWarning
            />
            <button
              onClick={handleAdd}
              disabled={submitting || !newName.trim()}
              className="bg-[#D4AF37] text-white px-7 py-3 rounded-xl font-semibold text-sm shadow-md hover:opacity-90 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
            >
              {submitting ? "Adding..." : "+ Add Category"}
            </button>
          </div>
        </div>

        {/* ── Category List ─────────────────────────────────────────────── */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">

          <div className="px-7 py-5 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-xl font-serif text-[#0F172A]">
              All Categories
            </h2>
            <button
              onClick={load}
              className="text-xs text-[#D4AF37] font-medium hover:underline"
              suppressHydrationWarning
            >
              ↻ Refresh
            </button>
          </div>

          {/* Loading */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <div className="w-8 h-8 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin" />
              <p className="text-gray-400 text-sm">Loading categories...</p>
            </div>
          )}

          {/* Empty */}
          {!loading && categories.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 gap-3">
              <span className="text-5xl">🏷️</span>
              <p className="text-[#0F172A] font-semibold">No categories yet</p>
              <p className="text-gray-400 text-sm">Add your first category above.</p>
            </div>
          )}

          {/* List */}
          {!loading && categories.length > 0 && (
            <ul className="divide-y divide-gray-100">
              {categories.map((cat, idx) => (
                <li
                  key={cat.id || cat.name || idx}
                  className="flex items-center gap-4 px-7 py-4 hover:bg-[#FAF9F6] transition group"
                >
                  {/* Index */}
                  <span className="w-7 h-7 rounded-full bg-[#FFF7E0] text-[#D4AF37] text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {idx + 1}
                  </span>

                  {/* Name / Edit input */}
                  {editingId === cat.id ? (
                    <input
                      type="text"
                      value={editingName}
                      onChange={(e) => setEditingName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleEditSave(cat.id);
                        if (e.key === "Escape") cancelEdit();
                      }}
                      autoFocus
                      className="flex-1 border border-[#D4AF37] rounded-xl px-4 py-2 text-[#0F172A] text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37] transition"
                      suppressHydrationWarning
                    />
                  ) : (
                    <span className="flex-1 text-[#0F172A] font-medium text-sm">
                      {cat.name}
                    </span>
                  )}

                  {/* Action buttons */}
                  <div className="flex gap-2 flex-shrink-0">
                    {editingId === cat.id ? (
                      <>
                        <button
                          onClick={() => handleEditSave(cat.id)}
                          disabled={submitting}
                          className="bg-[#D4AF37] text-white px-4 py-2 rounded-xl text-xs font-semibold hover:opacity-90 transition disabled:opacity-50"
                        >
                          {submitting ? "Saving..." : "Save"}
                        </button>
                        <button
                          onClick={cancelEdit}
                          className="border border-gray-200 text-gray-500 px-4 py-2 rounded-xl text-xs font-semibold hover:bg-gray-50 transition"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => startEdit(cat)}
                          className="bg-[#0F172A] text-white px-4 py-2 rounded-xl text-xs font-semibold hover:bg-[#1e293b] transition opacity-0 group-hover:opacity-100 focus:opacity-100"
                        >
                          ✏ Edit
                        </button>
                        <button
                          onClick={() => {
  setCategoryToDelete({
    id: cat.id,
    name: cat.name,
  });

  setDeleteOpen(true);
}}
                          className="border border-red-200 text-red-500 px-4 py-2 rounded-xl text-xs font-semibold hover:bg-red-50 transition opacity-0 group-hover:opacity-100 focus:opacity-100"
                        >
                          🗑 Delete
                        </button>
                      </>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

      </section>

      {deleteOpen && categoryToDelete && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">

    <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl">

      <h2 className="text-2xl font-serif text-[#0F172A] mb-3">
        Delete Category
      </h2>

      <p className="text-gray-600 mb-8">
        Are you sure you want to delete
        <span className="font-semibold text-[#0F172A]">
          {" "}
          {categoryToDelete.name}
        </span>
        ?
      </p>

      <div className="flex justify-end gap-3">

        <button
          onClick={() => {
            setDeleteOpen(false);
            setCategoryToDelete(null);
          }}
          className="
            px-5
            py-2
            rounded-xl
            border
            border-gray-300
            hover:bg-gray-50
            transition
          "
        >
          Cancel
        </button>

        <button
          onClick={handleDelete}
          className="
            px-5
            py-2
            rounded-xl
            bg-red-500
            text-white
            hover:bg-red-600
            transition
          "
        >
          Delete
        </button>

      </div>

    </div>

  </div>
)}
    </main>
  );
}