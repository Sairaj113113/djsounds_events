"use client";

import { useEffect, useState } from "react";

import DecorationCard from "./DecorationCard";

import { getDecorations } from "@/services/decorationService";
import { getCategories } from "@/services/categoryService";

type Decoration = {
  firestoreId: string;
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
};

export default function DecorationsGrid() {
  const [decorations, setDecorations] =
    useState<Decoration[]>([]);

  const [categories, setCategories] =
    useState<string[]>(["All"]);

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  useEffect(() => {
    const fetchData = async () => {
      const [decorationData, categoryData] = await Promise.all([
        getDecorations(),
        getCategories(),
      ]);

      setDecorations(decorationData as Decoration[]);

      const names = (categoryData as { id: string; name: string }[])
        .map((c) => c.name)
        .filter(Boolean);

      setCategories(["All", ...names]);
    };

    fetchData();
  }, []);

  const filteredDecorations =
    selectedCategory === "All"
      ? decorations
      : decorations.filter(
          (item) => item.category === selectedCategory
        );

  return (
    <>
      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-4 mb-16">

        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`
              px-6 py-3 rounded-full
              border transition duration-300
              ${
                selectedCategory === category
                  ? "bg-[#D4AF37] text-white border-[#D4AF37]"
                  : "bg-white text-gray-700 border-[#D4AF37]/30 hover:bg-[#D4AF37] hover:text-white"
              }
            `}
          >
            {category}
          </button>
        ))}

      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-3 gap-8">

        {filteredDecorations.map((item) => (
          <DecorationCard
            key={item.firestoreId}
            id={item.id}
            title={item.title}
            category={item.category}
            description={item.description}
            image={item.image}
          />
        ))}

      </div>
    </>
  );
}