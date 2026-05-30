import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";

import DJList from "@/components/dj/DJList";

export default function DJSetupsPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[#FAF7F2] min-h-screen">

        {/* Hero */}
        <section className="py-24">

          <div className="max-w-5xl mx-auto px-6 text-center">

            <p className="uppercase tracking-[3px] text-[#D4AF37] text-sm mb-3">
              Professional Sound & Lighting
            </p>

            <h1 className="text-5xl md:text-6xl font-serif text-gray-900 mb-6">
              DJ Setups
            </h1>

            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our premium DJ setups designed for weddings,
              receptions, birthdays, and special events.
            </p>

          </div>

        </section>

        {/* DJ Grid */}
        <section className="max-w-7xl mx-auto px-6 pb-24">

          <DJList />

        </section>

        {/* CTA */}
        <section className="pb-24">

          <div className="max-w-4xl mx-auto px-6">

            <div className="bg-white rounded-[40px] p-10 md:p-14 text-center shadow-sm">

              <p className="uppercase tracking-[3px] text-[#D4AF37] text-sm mb-4">
                Need More Details?
              </p>

              <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">
                Let's Discuss Your Event
              </h2>

              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                Contact us directly on WhatsApp to discuss pricing,
                availability, and setup requirements.
              </p>

              <a
                href="https://wa.me/918125113113"
                target="_blank"
                className="
                  inline-flex
                  items-center
                  gap-3
                  bg-green-600
                  text-white
                  px-10
                  py-5
                  rounded-2xl
                  font-medium
                  text-lg
                  hover:bg-green-700
                  transition
                "
              >
                📲 Contact On WhatsApp
              </a>

            </div>

          </div>

        </section>

      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}