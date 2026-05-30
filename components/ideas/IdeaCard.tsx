"use client";

import { useIdeas } from "@/context/IdeasContext";

type IdeaCardProps = {
  id: string;
  title: string;
  image: string;
  category: string;
  description: string;
};

export default function IdeaCard({
  id,
  title,
  image,
  category,
  description,
}: IdeaCardProps) {
  const { removeIdea } = useIdeas();

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300">

      <img
        src={image}
        alt={title}
        className="w-full h-60 object-cover"
      />

      <div className="p-6">

        <p className="text-xs tracking-[2px] uppercase text-[#D4AF37] font-medium mb-2">
          {id}
        </p>

        <p className="text-xs tracking-[2px] uppercase text-gray-500 mb-3">
          {category}
        </p>

        <h3 className="text-2xl font-serif text-gray-900 mb-3">
          {title}
        </h3>

        <p className="text-gray-600 text-sm leading-relaxed mb-6">
          {description}
        </p>

        <button
          onClick={() => removeIdea(id)}
          className="
            w-full
            bg-red-500
            text-white
            py-3
            rounded-xl
            font-medium
            hover:bg-red-600
            transition
          "
        >
          Remove From Ideas
        </button>

      </div>
    </div>
  );
}