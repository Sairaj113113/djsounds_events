import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";

import IdeasList from "@/components/ideas/IdeasList";
import IdeasActions from "@/components/ideas/IdeasActions";

export default function IdeasPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[#FAF7F2] min-h-screen">

        {/* Hero */}
        <section className="py-24">

          <div className="max-w-5xl mx-auto px-6 text-center">

            <p className="uppercase tracking-[3px] text-[#D4AF37] text-sm mb-3">
              Saved Collection
            </p>

            <h1 className="text-5xl md:text-6xl font-serif text-gray-900 mb-6">
              My Ideas
            </h1>

            

          </div>

        </section>

        {/* Action Buttons FIRST */}
        <section className="max-w-5xl mx-auto px-6 pb-16">

          <div className="text-center">

            <h2 className="text-4xl font-serif text-gray-900 mb-5">
              Ready To Plan Your Event?
            </h2>

            <p className="text-gray-600 mb-8">
              Download your shortlist or send it
              directly to us on WhatsApp.
            </p>

            <IdeasActions />

          </div>

        </section>

        {/* Saved Ideas Grid */}
        <section className="max-w-7xl mx-auto px-6 pb-24">

          <IdeasList />

        </section>

      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}