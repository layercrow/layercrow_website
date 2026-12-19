"use client";

import React from "react";
import { SpotlightCard } from "@/components/react-bits/SpotlightCard";
import {
  StarIcon,
  EyeIcon,
  ShoppingBagIcon,
  LayersIcon,
  ArrowRightIcon,
  SparklesIcon,
} from "@/components/icons/hugeicons";
import { Badge } from "@/components/ui/badge";

export function BestSellersSection({
  products,
  onQuickView,
  onAddToCart,
}) {
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 3);

  return (
    <section id="bestsellers" className="py-20 sm:py-28 bg-white border-y border-[#EAE8E2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#7040D8] mb-2">
              <SparklesIcon size={15} />
              <span>Collector Favorites // Most Acquired</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#111111]">
              Best-Selling Luminaires
            </h2>
          </div>
          <p className="text-sm text-[#666666] max-w-md leading-relaxed">
            Our most celebrated parametric light forms. Sculpted upon demand with
            zero manufacturing waste, bringing architectural warmth to modern spaces.
          </p>
        </div>

        {/* 3-Column Best Sellers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {bestSellers.map((product, idx) => (
            <SpotlightCard
              key={product.id}
              className="group flex flex-col justify-between h-full bg-[#FAF9F6] border border-[#E8E6E0] rounded-3xl p-5 hover:border-[#7040D8]/40 transition-all duration-300"
            >
              <div>
                {/* Image Container */}
                <div className="relative aspect-4/5 w-full rounded-2xl overflow-hidden bg-white mb-5 border border-[#ECEAE4]">
                  {/* Number Badge */}
                  <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 rounded-full bg-[#111111]/80 backdrop-blur-md px-3 py-1 text-[11px] font-mono font-bold text-white">
                    <span>0{idx + 1}</span>
                    <span className="text-[#7040D8]">/</span>
                    <span className="uppercase text-[10px] tracking-wider text-neutral-300">
                      {product.modelCode}
                    </span>
                  </div>

                  {/* Product Badge */}
                  {product.badge && (
                    <div className="absolute top-3 right-3 z-10">
                      <Badge variant="purple" size="sm">
                        {product.badge}
                      </Badge>
                    </div>
                  )}

                  {/* Primary Product Image with smooth zoom */}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-106"
                  />

                  {/* Quick View Button Overlay */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-4">
                    <button
                      onClick={() => onQuickView(product)}
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-white/95 backdrop-blur-md py-3 text-xs font-bold text-[#111111] hover:bg-[#7040D8] hover:text-white transition-colors shadow-lg"
                    >
                      <EyeIcon size={16} />
                      <span>Quick View & Specs</span>
                    </button>
                  </div>
                </div>

                {/* Rating and Category */}
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-[#7040D8] font-semibold text-[11px] uppercase tracking-wider">
                    {product.category}
                  </span>
                  <div className="flex items-center gap-1 text-[#FF9933]">
                    <StarIcon size={13} filled />
                    <span className="text-xs font-bold text-[#111111]">
                      {product.rating}
                    </span>
                    <span className="text-[11px] text-[#888888]">
                      ({product.reviewCount})
                    </span>
                  </div>
                </div>

                {/* Product Name */}
                <h3 className="text-xl font-bold text-[#111111] tracking-tight mb-1 group-hover:text-[#7040D8] transition-colors">
                  {product.name}
                </h3>
                <p className="text-xs text-[#666666] line-clamp-2 leading-relaxed mb-4">
                  {product.subtitle}
                </p>

                {/* Print specs chip */}
                <div className="flex items-center gap-2 text-[11px] text-[#666666] bg-white rounded-lg p-2 border border-[#EAE8E2] mb-4">
                  <LayersIcon size={14} className="text-[#7040D8]" />
                  <span>{product.specs?.layerResolution}</span>
                  <span className="text-[#CCCCCC]">•</span>
                  <span>{product.specs?.printDuration}</span>
                </div>
              </div>

              {/* Price and Add to Bag */}
              <div className="flex items-center justify-between pt-4 border-t border-[#EAE8E2] mt-auto">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#888888] block">
                    Price (Sample)
                  </span>
                  <span className="text-lg font-bold text-[#111111]">
                    {product.formattedPrice}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onQuickView(product)}
                    className="flex size-9 items-center justify-center rounded-xl border border-[#E0DED7] bg-white text-[#444444] hover:text-[#7040D8] hover:border-[#7040D8] transition-colors"
                    title="Quick preview"
                  >
                    <EyeIcon size={16} />
                  </button>
                  <button
                    onClick={() => onAddToCart(product)}
                    className="flex items-center gap-2 rounded-xl bg-[#111111] hover:bg-[#7040D8] text-white px-4 py-2 text-xs font-bold transition-all duration-300 shadow-sm active:scale-95"
                  >
                    <ShoppingBagIcon size={14} />
                    <span>Add to Bag</span>
                  </button>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
