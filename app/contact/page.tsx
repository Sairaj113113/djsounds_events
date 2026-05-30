import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[#FAF7F2] min-h-screen">

        {/* Hero */}
        <section className="py-24">
          <div className="max-w-5xl mx-auto px-6 text-center">

            <p className="uppercase tracking-[3px] text-[#D4AF37] text-sm mb-3">
              Contact Us
            </p>

            <h1 className="text-5xl md:text-6xl font-serif text-gray-900 mb-6">
              Let's Plan Your Event
            </h1>

            <p className="text-gray-600 max-w-2xl mx-auto">
              Have an event coming up? Contact us on WhatsApp
              and let's create something memorable together.
            </p>

          </div>
        </section>

        {/* Contact Cards */}
        <section className="max-w-6xl mx-auto px-6 pb-20">

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

            {/* Call */}
            <a
              href="tel:+918125113113"
              className="
                bg-white
                rounded-3xl
                p-8
                text-center
                shadow-sm
                hover:shadow-xl
                hover:-translate-y-1
                transition
                block
              "
            >
              <div className="text-4xl mb-4">
                📞
              </div>

              <h3 className="text-2xl font-serif text-gray-900 mb-3">
                Call Us
              </h3>

              <p className="text-gray-600">
                +91 81251 13113
              </p>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/918125113113"
              target="_blank"
              rel="noopener noreferrer"
              className="
                bg-white
                rounded-3xl
                p-8
                text-center
                shadow-sm
                hover:shadow-xl
                hover:-translate-y-1
                transition
                block
              "
            >
              <div className="text-4xl mb-4">
                📲
              </div>

              <h3 className="text-2xl font-serif text-gray-900 mb-3">
                WhatsApp
              </h3>

              <p className="text-gray-600">
                Quick Event Enquiries
              </p>
            </a>

            {/* Decorations */}
            <a
              href="/decorations"
              className="
                bg-white
                rounded-3xl
                p-8
                text-center
                shadow-sm
                hover:shadow-xl
                hover:-translate-y-1
                transition
                block
              "
            >
              <div className="text-4xl mb-4">
                🎉
              </div>

              <h3 className="text-2xl font-serif text-gray-900 mb-3">
                View Our Work
              </h3>

              <p className="text-gray-600">
                Browse Decorations
              </p>
            </a>

            {/* Location */}
            <a
              href="https://www.google.com/maps/place/Kalyan+Dj+Sounds+%26+Events"
              target="_blank"
              rel="noopener noreferrer"
              className="
                bg-white
                rounded-3xl
                p-8
                text-center
                shadow-sm
                hover:shadow-xl
                hover:-translate-y-1
                transition
                block
              "
            >
              <div className="text-4xl mb-4">
                📍
              </div>

              <h3 className="text-2xl font-serif text-gray-900 mb-3">
                Location
              </h3>

              <p className="text-gray-600">
                Pratap Nagar, Warangal
              </p>
            </a>

          </div>

        </section>

        {/* Embedded Map */}
        <section className="max-w-6xl mx-auto px-6 pb-24">

          <div className="bg-white rounded-[40px] overflow-hidden shadow-sm">

            <div className="p-10 text-center">

              <p className="uppercase tracking-[3px] text-[#D4AF37] text-sm mb-3">
                Visit Us
              </p>

              <h2 className="text-4xl font-serif text-gray-900 mb-4">
                Find Our Location
              </h2>

              <p className="text-gray-600">
                Ursu Road, Pratap Nagar,
                Warangal, Telangana 506002
              </p>

            </div>

            <iframe
              src="https://www.google.com/maps?q=Kalyan+Dj+Sounds+%26+Events,+Warangal&output=embed"
              width="100%"
              height="450"
              loading="lazy"
              className="border-0"
            />

          </div>

        </section>

        {/* CTA */}
        <section className="pb-24">

          <div className="max-w-4xl mx-auto px-6">

            <div className="bg-white rounded-[40px] p-10 md:p-14 text-center shadow-sm">

              <p className="uppercase tracking-[3px] text-[#D4AF37] text-sm mb-4">
                Ready To Get Started?
              </p>

              <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">
                Start Your Event Discussion
              </h2>

              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                Share your decoration ideas, event type,
                and requirements. We'll help create
                the perfect setup for your occasion.
              </p>

              <a
                href="https://wa.me/918125113113"
                target="_blank"
                rel="noopener noreferrer"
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