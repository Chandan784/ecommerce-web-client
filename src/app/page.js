import HeroSlider from "@/components/HeroSlide";
import React from "react";
import Header from "@/components/Header";

import Footer from "@/components/Footer";
import CategorySection from "@/components/Category";
import FeaturedProducts from "@/components/FeaturedProducts";
import OfferBanner from "@/components/OfferBanner";
import BestSellerSection from "@/components/BestSeller";
function Home() {
  return (
    <div>
      <Header />
      <HeroSlider />
      <CategorySection />
      <FeaturedProducts />
      <OfferBanner />
      <BestSellerSection />
      <OfferBanner />
      <Footer />
    </div>
  );
}

export default Home;
