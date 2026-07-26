import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProductsSection from "@/components/ProductsSection";
import ProofSection from "@/components/ProofSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-brand-bg text-brand-white">
      <Navbar />
      <HeroSection />
      <ProductsSection />
      <ProofSection />
      <Footer />
    </main>
  );
}


