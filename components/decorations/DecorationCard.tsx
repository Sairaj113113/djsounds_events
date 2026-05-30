"use client";

import { useIdeas } from "@/context/IdeasContext";

type DecorationCardProps = {
  id: string;
  title: string;
  image: string;
  category: string;
  description: string;
};

export default function DecorationCard({
  id,
  title,
  image,
  category,
  description,
}: DecorationCardProps) {
  const { addIdea, removeIdea, isSaved } = useIdeas();

  const handleSave = () => {
    if (isSaved(id)) {
      removeIdea(id);
    } else {
      addIdea({
        id,
        title,
        image,
        category,
        description,
      });
    }
  };

  return (
    <div
      className="
        bg-white
        rounded-3xl
        overflow-hidden
        shadow-sm
        hover:shadow-xl
        transition
        duration-300
        flex
        flex-col
        min-h-[500px]
      "
    >
      <img
        src={image}
        alt={title}
        className="w-full h-auto block"
      />

      <div className="p-6 flex flex-col flex-1">

        <div className="flex-1">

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

        </div>

        <button
          onClick={handleSave}
          className={`
            w-full
            py-3
            rounded-xl
            font-medium
            transition
            ${
              isSaved(id)
                ? "bg-red-500 text-white hover:bg-red-600"
                : "border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white"
            }
          `}
        >
          {isSaved(id)
            ? "❌ Remove From Ideas"
            : "❤️ Save To Ideas"}
        </button>

      </div>
    </div>
  );
}