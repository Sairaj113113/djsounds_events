"use client";

import { BulkDecoration } from "@/types/bulkDecoration";

type Props = {
  item: BulkDecoration;
  index: number;
  currentIndex: number;
  onClick: () => void;
};

export default function BulkDecorationCard({
  item,
  index,
  currentIndex,
  onClick,
}: Props) {
  const isActive =
    index === currentIndex;

  return (
    <button
      onClick={onClick}
      className={`
        w-full
        overflow-hidden
        rounded-2xl
        bg-white
        shadow-sm
        border-2
        transition-all
        duration-300
        hover:shadow-lg

        ${
          isActive
            ? "border-[#D4AF37] shadow-lg"
            : item.completed
            ? "border-green-500"
            : "border-[#EEE7DA]"
        }
      `}
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={item.preview}
          alt={item.id}
          className="
            w-full
            h-full
            object-cover
          "
        />
      </div>

      <div className="p-4">

        <div className="flex justify-between items-center mb-2">

          <span
            className="
              text-xs
              font-semibold
              text-[#D4AF37]
            "
          >
            {item.id}
          </span>

          {isActive && (
            <span
              className="
                text-xs
                bg-[#FFF7E0]
                text-[#D4AF37]
                px-2
                py-1
                rounded-full
              "
            >
              Editing
            </span>
          )}

          {!isActive &&
            item.completed && (
              <span
                className="
                  text-xs
                  bg-green-100
                  text-green-700
                  px-2
                  py-1
                  rounded-full
                "
              >
                Complete
              </span>
            )}

          {!isActive &&
            !item.completed && (
              <span
                className="
                  text-xs
                  bg-gray-100
                  text-gray-600
                  px-2
                  py-1
                  rounded-full
                "
              >
                Pending
              </span>
            )}

        </div>

        <p
          className="
            text-sm
            text-gray-500
            uppercase
            mb-2
          "
        >
          {item.category}
        </p>

        <h3
          className="
            text-lg
            font-serif
            text-black
            truncate
          "
        >
          {item.title || "Untitled"}
        </h3>

      </div>
    </button>
  );
}