import { useState } from "react";
import Navbar from "@/components/Navbar";
import SearchModal from "@/components/SearchModal";
import HeroSection from "@/components/HeroSection";
import OffersSlider from "@/components/OffersSlider";
import FeaturedProducts from "@/components/FeaturedProducts";
import ReviewsSection from "@/components/ReviewsSection";
import Footer from "@/components/Footer";

const Index = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Navbar onSearchOpen={() => setIsSearchOpen(true)} />
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      
      <main>
        <HeroSection />
        <OffersSlider />
        <FeaturedProducts />
        <ReviewsSection />
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
