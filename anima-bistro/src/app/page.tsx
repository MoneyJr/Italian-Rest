import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MenuSection from "@/components/MenuSection";
import RoadmapSection from "@/components/RoadmapSection";
import DeliveryBanner from "@/components/DeliveryBanner";
import TestimonialsSection from "@/components/TestimonialsSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      <Navbar />
      <Hero />
      <MenuSection />
      <RoadmapSection />
      <DeliveryBanner />
      <TestimonialsSection />
      <Footer />
    </main>
  );
}
