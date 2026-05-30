import Image from "next/image";

export default function FeaturedDecorations() {
  return (
    <section className="py-24 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="text-center mb-16">

          <p className="uppercase tracking-[3px] text-[#D4AF37] text-sm mb-3">
            Featured Collection
          </p>

          <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-5">
            Featured Decorations
          </h2>

          <p className="max-w-2xl mx-auto text-gray-600">
            Explore some of our most loved decoration setups for weddings,
            birthdays, receptions and special celebrations.
          </p>

        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:-translate-y-2 hover:shadow-xl transition-all duration-300">

            <div className="relative h-64">
              <Image
                src="/decorations/hdec1.jpg"
                alt="Royal Wedding Stage"
                fill
                className="object-cover"
              />
            </div>

            <div className="p-6">

              <span className="text-[#D4AF37] text-xs uppercase tracking-[2px]">
                Wedding
              </span>

              <h3 className="text-2xl font-serif text-gray-900 mt-2 mb-3">
                Royal Wedding Stage
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                Elegant floral stage decoration with luxury seating,
                warm lighting and premium wedding ambience.
              </p>

              <span className="text-[#D4AF37] font-medium">
                View Details →
              </span>

            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:-translate-y-2 hover:shadow-xl transition-all duration-300">

            <div className="relative h-64">
              <Image
                src="/decorations/hdec2.png"
                alt="Birthday Setup"
                fill
                className="object-cover"
              />
            </div>

            <div className="p-6">

              <span className="text-[#D4AF37] text-xs uppercase tracking-[2px]">
                Birthday
              </span>

              <h3 className="text-2xl font-serif text-gray-900 mt-2 mb-3">
                Birthday Setup
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                Beautiful birthday backdrop with balloons,
                lighting and customized decoration themes.
              </p>

              <span className="text-[#D4AF37] font-medium">
                View Details →
              </span>

            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:-translate-y-2 hover:shadow-xl transition-all duration-300">

            <div className="relative h-64">
              <Image
                src="/decorations/hdec3.png"
                alt="Haldi Decoration"
                fill
                className="object-cover"
              />
            </div>

            <div className="p-6">

              <span className="text-[#D4AF37] text-xs uppercase tracking-[2px]">
                Haldi
              </span>

              <h3 className="text-2xl font-serif text-gray-900 mt-2 mb-3">
                Haldi Decoration
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                Traditional yellow-themed haldi setup with floral
                arrangements and vibrant celebration decor.
              </p>

              <span className="text-[#D4AF37] font-medium">
                View Details →
              </span>

            </div>
          </div>

        </div>

        {/* Button */}
        <div className="text-center mt-14">

          <a
            href="/decorations"
            className="inline-block bg-[#D4AF37] text-white px-8 py-4 rounded-xl font-medium hover:opacity-90 transition"
          >
            View All Decorations
          </a>

        </div>

      </div>
    </section>
  );
}