export default function CategoryTabs() {
  const categories = [
    "All",
    "Wedding",
    "Birthday",
    "Reception",
    "Haldi",
    "Entry",
  ];

  return (
    <div className="flex flex-wrap justify-center gap-4 mb-16">

      {categories.map((category, index) => (
        <button
          key={category}
          className={`
            px-6 py-3 rounded-full
            border transition duration-300
            ${
              index === 0
                ? "bg-[#D4AF37] text-white border-[#D4AF37]"
                : "bg-white text-gray-700 border-[#D4AF37]/30 hover:bg-[#D4AF37] hover:text-white"
            }
          `}
        >
          {category}
        </button>
      ))}

    </div>
  );
}