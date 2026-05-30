"use client";

import { useIdeas } from "@/context/IdeasContext";
import IdeaCard from "./IdeaCard";


export default function IdeasList() {
  const { ideas, clearIdeas } = useIdeas();

  if (ideas.length === 0) {
    return (
      <div className="text-center py-20">

        <p className="text-[#D4AF37] uppercase tracking-[3px] mb-4">
          No Saved Ideas
        </p>

        <h2 className="text-4xl font-serif text-gray-900 mb-4">
          Your Ideas List Is Empty
        </h2>

        <p className="text-gray-600">
          Browse decorations and save your favourite setups.
        </p>

      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col md:flex-row justify-between items-center gap-5 mb-10">

        <div>

          <h3 className="text-3xl font-serif text-gray-900">
            {ideas.length} Saved Ideas
          </h3>

          <p className="text-gray-600 mt-1">
            Your event inspiration shortlist
          </p>

        </div>

        <button
          onClick={clearIdeas}
          className="
            border
            border-red-300
            text-red-500
            px-5
            py-3
            rounded-xl
            hover:bg-red-50
            transition
          "
        >
          Clear All
        </button>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {ideas.map((idea) => (
          <IdeaCard
            key={idea.id}
            id={idea.id}
            title={idea.title}
            image={idea.image}
            category={idea.category}
            description={idea.description}
          />
        ))}

      </div>
    </>
  );
}