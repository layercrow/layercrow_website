"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { ShopAllSection } from "@/components/sections/ShopAllSection";
import { FeaturedProductSection } from "@/components/sections/FeaturedProductSection";
import { CustomerReviewsSection } from "@/components/sections/CustomerReviewsSection";
import { Footer } from "@/components/sections/Footer";
import { QuickViewModal } from "@/components/sections/QuickViewModal";
import { SearchModal } from "@/components/sections/SearchModal";
import { PRODUCTS } from "@/data/products";

export default function Home() {
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [quickViewOpen, setQuickViewOpen] = useState(false);

  const handleQuickView = (product) => {
    setQuickViewProduct(product);
    setQuickViewOpen(true);
  };

  return (
    <div
      style={{ backgroundColor: "#F2EFE9" }}
      className="min-h-screen bg-[#F2EFE9] text-[#111111] flex flex-col selection:bg-[#7040D8]/15 selection:text-[#7040D8]"
    >
      {/* Navigation Bar */}
      <Navbar onSearchClick={() => setSearchModalOpen(true)} />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* 1. Hero Section (all_lamps.webp) */}
        <HeroSection
          onShopClick={() => {
            const el = document.getElementById("shop");
            el?.scrollIntoView({ behavior: "smooth" });
          }}
        />

        {/* 2. Product Gallery Section (lamp1.webp - lamp8.webp) */}
        <ShopAllSection products={PRODUCTS} onQuickView={handleQuickView} />

        {/* 3. The LayerCrow Atelier & Craft Bento Section */}
        <FeaturedProductSection
          onShopClick={() => {
            const el = document.getElementById("shop");
            el?.scrollIntoView({ behavior: "smooth" });
          }}
        />

        {/* 4. Collector Impressions */}
        <CustomerReviewsSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Single-Image Lamp Preview Modal */}
      <QuickViewModal
        product={quickViewProduct}
        open={quickViewOpen}
        onOpenChange={setQuickViewOpen}
      />

      {/* Quick Search Modal */}
      <SearchModal
        open={searchModalOpen}
        onOpenChange={setSearchModalOpen}
        onSelectProduct={handleQuickView}
      />
    </div>
  );
}
