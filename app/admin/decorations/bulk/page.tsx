"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  getDecorations,
  addBulkDecorations,
} from "@/services/decorationService";
import { Decoration } from "@/types/decoration";
import { getCategories } from "@/services/categoryService";



interface BulkItem {
  id: string;
  category: string;
  title: string;
  description: string;
  imageFile: File;
  previewUrl: string;
  completed: boolean;
}

type Step = "setup" | "entry" | "uploading" | "done";

export default function BulkUploadPage() {

  const [files, setFiles] = useState<File[]>([]);
  const [categories, setCategories] = useState<string[]>([]);

  const [step, setStep] = useState<Step>("setup");
  const [category, setCategory] = useState("");
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [items, setItems] = useState<BulkItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadTotal, setUploadTotal] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const completedCount = items.filter((i) => i.completed).length;

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await getCategories();
        const names = data
          .map((cat) => cat.name)
          .filter((name): name is string => Boolean(name));

        setCategories(names);

        if (names.length > 0) {
          setCategory(names[0]);
        }
      } catch (err) {
        console.error(err);
      }
    };

    loadCategories();
  }, []);

  const generateIds = (startFrom: number, count: number): string[] => {
    return Array.from({ length: count }, (_, i) =>
      `KE-DEC-${String(startFrom + 1 + i).padStart(3, "0")}`
    );
  };

  const handleStartBulkEntry = async () => {
    if (selectedFiles.length === 0) {
      alert("Please select at least one image.");
      return;
    }

    const existing = await getDecorations() as Decoration[];
    const maxNumber =
      existing.length === 0
        ? 0
        : Math.max(
            ...existing.map((d) => {
              const n = parseInt(d.id.replace("KE-DEC-", ""));
              return isNaN(n) ? 0 : n;
            })
          );

    const ids = generateIds(maxNumber, selectedFiles.length);

    const newItems: BulkItem[] = selectedFiles.map((file, i) => ({
      id: ids[i],
      category,
      title: "",
      description: "",
      imageFile: file,
      previewUrl: URL.createObjectURL(file),
      completed: false,
    }));

    setItems(newItems);
    setCurrentIndex(0);
    setStep("entry");
  };

  const handleNext = () => {
    const updated = [...items];
    const cur = updated[currentIndex];
    cur.completed = cur.title.trim() !== "" && cur.description.trim() !== "";
    setItems(updated);
    if (currentIndex < items.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  const handleFieldChange = (field: "title" | "description", value: string) => {
    const updated = [...items];
    updated[currentIndex][field] = value;
    updated[currentIndex].completed =
      updated[currentIndex].title.trim() !== "" &&
      updated[currentIndex].description.trim() !== "";
    setItems(updated);
  };

  const handleUploadAll = async () => {
    setStep("uploading");
    setUploadTotal(items.length);
    setUploadProgress(0);

    const decorations = items.map((item) => ({
      id: item.id,
      title: item.title,
      category: item.category,
      description: item.description,
      imageFile: item.imageFile,
    }));

    try {
      await addBulkDecorations(decorations, (done: number) => {
        setUploadProgress(done);
      });
      setStep("done");
      setTimeout(() => {
        window.location.href = "/admin/decorations";
      }, 2000);
    } catch (err) {
      console.error(err);
      alert("Upload failed. Please try again.");
      setStep("entry");
    }
  };

  const current = items[currentIndex];

  // ─── SETUP STEP ───────────────────────────────────────────────────────────
  if (step === "setup") {
    return (
      <main className="min-h-screen bg-[#FAF7F2]">
        <section className="max-w-2xl mx-auto px-6 py-16">
          <Link href="/admin/dashboard" className="text-[#D4AF37] mb-6 inline-block text-sm tracking-wide hover:underline">
            ← Back to Dashboard
          </Link>
          <p className="uppercase tracking-[3px] text-[#D4AF37] text-xs mb-2 font-medium">
            Decorations Management
          </p>
          <h1 className="text-5xl font-serif text-black mb-12">Bulk Upload Decorations</h1>

          <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#F0EAD6]">
            <div className="space-y-6">
              {/* Category */}
              <div>
                <label className="block text-black text-sm font-medium mb-2 tracking-wide">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-black bg-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              {/* Image Select */}
              <div>
                <label className="block text-black text-sm font-medium mb-2 tracking-wide">
                  Select Images
                </label>
                <label className="flex flex-col items-center justify-center gap-3 border-2 border-dashed border-[#D4AF37] rounded-2xl py-10 px-4 cursor-pointer hover:bg-[#FFF9E8] transition bg-[#FDFAF3]">
                  <span className="text-4xl">🖼️</span>
                  <span className="text-black font-medium">
                    {selectedFiles.length > 0
                      ? `${selectedFiles.length} image${selectedFiles.length > 1 ? "s" : ""} selected`
                      : "Click to select multiple images"}
                  </span>
                  <span className="text-xs text-gray-400">20, 50, 100+ images supported</span>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    hidden
                    onChange={(e) => {
                      const files = Array.from(e.target.files || []);
                      setSelectedFiles(files);
                    }}
                  />
                </label>

                {selectedFiles.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedFiles.slice(0, 6).map((f, i) => (
                      <img
                        key={i}
                        src={URL.createObjectURL(f)}
                        alt=""
                        className="w-14 h-14 object-cover rounded-lg border border-gray-200"
                      />
                    ))}
                    {selectedFiles.length > 6 && (
                      <div className="w-14 h-14 rounded-lg border border-gray-200 bg-gray-100 flex items-center justify-center text-xs text-gray-500 font-medium">
                        +{selectedFiles.length - 6}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Start Button */}
              <button
                onClick={handleStartBulkEntry}
                disabled={selectedFiles.length === 0}
                className="w-full bg-[#D4AF37] text-white py-4 rounded-2xl font-semibold text-lg shadow-md hover:opacity-90 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Start Bulk Entry →
              </button>
            </div>
          </div>
        </section>
      </main>
    );
  }

  // ─── UPLOADING STEP ───────────────────────────────────────────────────────
  if (step === "uploading") {
    const pct = uploadTotal > 0 ? Math.round((uploadProgress / uploadTotal) * 100) : 0;
    return (
      <main className="min-h-screen bg-[#FAF7F2] flex items-center justify-center">
        <div className="bg-white rounded-3xl p-12 shadow-sm border border-[#F0EAD6] max-w-md w-full text-center mx-4">
          <div className="text-5xl mb-6">✨</div>
          <h2 className="text-3xl font-serif text-black mb-2">Uploading Decorations</h2>
          <p className="text-gray-500 mb-8">
            {uploadProgress} / {uploadTotal} uploaded
          </p>
          <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
            <div
              className="h-3 rounded-full transition-all duration-500"
              style={{ width: `${pct}%`, background: "linear-gradient(90deg,#D4AF37,#F0C84A)" }}
            />
          </div>
          <p className="text-[#D4AF37] font-semibold mt-4">{pct}%</p>
        </div>
      </main>
    );
  }

  // ─── DONE STEP ─────────────────────────────────────────────────────────────
  if (step === "done") {
    return (
      <main className="min-h-screen bg-[#FAF7F2] flex items-center justify-center">
        <div className="bg-white rounded-3xl p-12 shadow-sm border border-[#F0EAD6] max-w-md w-full text-center mx-4">
          <div className="text-6xl mb-6">🎉</div>
          <h2 className="text-3xl font-serif text-black mb-2">All Done!</h2>
          <p className="text-gray-500">Redirecting to Decorations...</p>
        </div>
      </main>
    );
  }

  // ─── ENTRY STEP ───────────────────────────────────────────────────────────
  const allComplete = completedCount === items.length;

  return (
    <main className="min-h-screen bg-[#FAF7F2]">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <Link href="/admin/dashboard" className="text-[#D4AF37] mb-4 inline-block text-sm tracking-wide hover:underline">
          ← Back to Dashboard
        </Link>
        <p className="uppercase tracking-[3px] text-[#D4AF37] text-xs mb-1 font-medium">
          Decorations Management
        </p>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h1 className="text-4xl font-serif text-black">Bulk Upload Decorations</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-500">
              <span className={allComplete ? "text-green-600 font-bold" : "text-[#D4AF37] font-bold"}>
                {completedCount}
              </span>
              {" / "}
              {items.length} Completed
            </span>
            {allComplete && (
              <button
                onClick={handleUploadAll}
                className="bg-black text-[#D4AF37] px-6 py-3 rounded-2xl font-semibold shadow-md hover:bg-[#1a1a1a] transition-all duration-300 text-sm"
              >
                Upload All Decorations ↑
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Main Layout */}
      <section className="max-w-7xl mx-auto px-6 pb-8">
        <div className="flex gap-6 items-start">
          {/* LEFT: Current Form */}
          <div className="flex-1 min-w-0">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#F0EAD6]">
              <p className="text-xs uppercase tracking-widest text-[#D4AF37] font-medium mb-4">
                Image #{currentIndex + 1} of {items.length}
              </p>

              {/* Preview */}
              <div className="rounded-2xl overflow-hidden mb-5 border border-gray-100" style={{ maxHeight: 280 }}>
                <img
                  src={current.previewUrl}
                  alt="Preview"
                  className="w-full object-cover"
                  style={{ maxHeight: 280 }}
                />
              </div>

              {/* ID */}
              <div className="mb-4">
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-1">
                  Decoration ID
                </label>
                <input
                  type="text"
                  value={current.id}
                  readOnly
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 bg-gray-50 text-black font-mono text-sm"
                />
              </div>

              {/* Category */}
              <div className="mb-4">
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-1">
                  Category
                </label>
                <input
                  type="text"
                  value={current.category}
                  readOnly
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 bg-gray-50 text-black text-sm"
                />
              </div>

              {/* Title */}
              <div className="mb-4">
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-1">
                  Title
                </label>
                <input
                  type="text"
                  value={current.title}
                  onChange={(e) => handleFieldChange("title", e.target.value)}
                  placeholder="Enter decoration title..."
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-black text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition"
                />
              </div>

              {/* Description */}
              <div className="mb-6">
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={current.description}
                  onChange={(e) => handleFieldChange("description", e.target.value)}
                  placeholder="Enter decoration description..."
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-black text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition resize-none"
                />
              </div>

              {/* Prev / Next */}
              <div className="flex gap-3">
                <button
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                  className="flex-1 border border-gray-200 text-black py-3 rounded-2xl font-semibold hover:bg-gray-50 transition disabled:opacity-30 disabled:cursor-not-allowed text-sm"
                >
                  ← Previous
                </button>
                <button
                  onClick={handleNext}
                  disabled={currentIndex === items.length - 1}
                  className="flex-1 bg-[#D4AF37] text-white py-3 rounded-2xl font-semibold hover:opacity-90 transition disabled:opacity-30 disabled:cursor-not-allowed text-sm shadow-md"
                >
                  Next →
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT: Navigation Panel */}
          <div className="w-48 flex-shrink-0 hidden lg:block">
            <div className="bg-white rounded-3xl p-4 shadow-sm border border-[#F0EAD6] sticky top-6">
              <p className="text-xs uppercase tracking-widest text-gray-400 mb-3 text-center">Navigate</p>
              <div className="grid grid-cols-4 gap-1.5 max-h-[480px] overflow-y-auto">
                {items.map((item, idx) => {
                  const isCurrent = idx === currentIndex;
                  const isDone = item.completed;
                  return (
                    <button
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      className={`
                        w-9 h-9 rounded-lg text-xs font-bold flex items-center justify-center transition-all duration-200
                        ${isCurrent
                          ? "bg-[#D4AF37] text-white shadow-md scale-105"
                          : isDone
                          ? "bg-green-100 text-green-700 border border-green-200"
                          : "bg-gray-100 text-gray-400 hover:bg-gray-200"}
                      `}
                    >
                      {isDone && !isCurrent ? "✓" : idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <div className="w-3 h-3 rounded bg-[#D4AF37]" /> Current
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <div className="w-3 h-3 rounded bg-green-100 border border-green-200" /> Done
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <div className="w-3 h-3 rounded bg-gray-100" /> Pending
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Row */}
        <div className="lg:hidden mt-4 bg-white rounded-2xl p-4 shadow-sm border border-[#F0EAD6]">
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-3">Navigate</p>
          <div className="flex flex-wrap gap-1.5">
            {items.map((item, idx) => {
              const isCurrent = idx === currentIndex;
              const isDone = item.completed;
              return (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`
                    w-8 h-8 rounded-lg text-xs font-bold flex items-center justify-center transition-all
                    ${isCurrent
                      ? "bg-[#D4AF37] text-white shadow"
                      : isDone
                      ? "bg-green-100 text-green-700 border border-green-200"
                      : "bg-gray-100 text-gray-400"}
                  `}
                >
                  {isDone && !isCurrent ? "✓" : idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom Card Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-serif text-black mb-6">Decoration Queue</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map((item, idx) => {
            const isCurrent = idx === currentIndex;
            const isDone = item.completed;
            return (
              <div
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`
                  bg-white rounded-2xl overflow-hidden cursor-pointer transition-all duration-200
                  ${isCurrent
                    ? "ring-2 ring-[#D4AF37] shadow-lg shadow-[#D4AF3730]"
                    : "shadow-sm hover:shadow-md border border-gray-100"}
                `}
              >
                <div className="relative">
                  <img
                    src={item.previewUrl}
                    alt=""
                    className="w-full h-32 object-cover"
                  />
                  {isCurrent && (
                    <div className="absolute inset-0 bg-[#D4AF37]/10" />
                  )}
                  <div className="absolute top-2 right-2">
                    {isDone ? (
                      <span className="bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                        Done
                      </span>
                    ) : isCurrent ? (
                      <span className="bg-[#D4AF37] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                        Editing
                      </span>
                    ) : (
                      <span className="bg-gray-300 text-gray-600 text-[10px] font-bold px-2 py-0.5 rounded-full">
                        Pending
                      </span>
                    )}
                  </div>
                </div>
                <div className="p-3">
                  <p className="text-[#D4AF37] text-[10px] uppercase font-bold tracking-wider mb-0.5">
                    {item.id}
                  </p>
                  <p className="text-gray-500 text-[10px] uppercase tracking-wide mb-1">
                    {item.category}
                  </p>
                  {item.title && (
                    <p className="text-black text-xs font-medium truncate">{item.title}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Sticky Upload Bar */}
      {allComplete && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#F0EAD6] shadow-2xl px-6 py-4 z-50">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div>
              <p className="text-green-600 font-bold text-sm">
                ✓ All {items.length} decorations completed
              </p>
              <p className="text-gray-400 text-xs">Ready to upload to Firestore & Cloudinary</p>
            </div>
            <button
              onClick={handleUploadAll}
              className="bg-[#D4AF37] text-white px-8 py-3 rounded-2xl font-semibold shadow-lg hover:opacity-90 transition-all duration-300 text-sm"
            >
              Upload All Decorations ↑
            </button>
          </div>
        </div>
      )}
    </main>
  );
}  
