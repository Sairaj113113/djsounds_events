import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";

import Hero from "@/components/home/Hero";
import FeaturedDecorations from "@/components/home/FeaturedDecorations";
import FeaturedDJ from "@/components/home/FeaturedDJ";
import Reviews from "@/components/home/Reviews";
import InstagramSection from "@/components/home/InstagramSection";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <FeaturedDecorations />
        <FeaturedDJ />
        <Reviews />
        <InstagramSection />
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}