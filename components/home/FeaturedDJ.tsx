import Image from "next/image";

export default function FeaturedDJ() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <p className="uppercase tracking-[3px] text-[#D4AF37] text-sm mb-3">
            DJ Experience
          </p>

          <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-5">
            DJ Setup Showcase
          </h2>

          <p className="max-w-2xl mx-auto text-gray-600">
            Professional sound systems and DJ setups for weddings,
            birthdays, receptions and grand celebrations.
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* DJ Image */}
          <div className="relative h-[450px] rounded-3xl overflow-hidden shadow-lg">

            <Image
              src="/decorations/hdj.png"
              alt="Professional DJ Setup"
              fill
              priority
              className="object-cover hover:scale-105 transition duration-500"
            />

          </div>

          {/* Content */}
          <div>

            <span className="text-[#D4AF37] uppercase tracking-[2px] text-sm">
              Premium Sound System
            </span>

            <h3 className="text-4xl font-serif text-gray-900 mt-4 mb-6">
              Powerful DJ Experience
            </h3>

            <p className="text-gray-600 leading-relaxed mb-8">
              High-quality sound systems, professional DJ equipment
              and complete event audio solutions designed to make
              every celebration memorable.
            </p>

            <div className="space-y-4 mb-10">

              <div className="flex items-center gap-3">
                <span className="text-[#D4AF37]">✓</span>
                <p>Premium Sound Quality</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-[#D4AF37]">✓</span>
                <p>Dual Loaded DJ Systems</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-[#D4AF37]">✓</span>
                <p>LED Dance Floor & Lighting</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-[#D4AF37]">✓</span>
                <p>Professional Team Support</p>
              </div>

            </div>

            <a
              href="/dj-setups"
              className="inline-block bg-[#D4AF37] text-white px-8 py-4 rounded-xl font-medium hover:opacity-90 transition"
            >
              View All DJ Setups
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}