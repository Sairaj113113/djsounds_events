import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";


import DecorationsGrid from "@/components/decorations/DecorationsGrid";

export default function DecorationsPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[#FAF7F2] min-h-screen">

        <section className="max-w-7xl mx-auto px-6 py-20">

          <div className="text-center mb-16">

            <p className="uppercase tracking-[4px] text-[#D4AF37] font-medium mb-3">
              Premium Event Collections
            </p>

            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-5">
              Decorations
            </h1>

            <p className="max-w-2xl mx-auto text-gray-600 text-lg">
              Discover elegant decoration setups for weddings,
              birthdays, receptions, haldi ceremonies and
              special celebrations.
            </p>

          </div>

        

          <DecorationsGrid />

        </section>

      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}