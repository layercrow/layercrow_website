"use client";

import React from "react";
import { SpotlightCard } from "@/components/react-bits/SpotlightCard";
import {
  EyeIcon,
  WhatsAppIcon,
  LayersIcon,
} from "@/components/icons/hugeicons";

const WHATSAPP_NUMBER = "919650967292";

export function ShopAllSection({ products, onQuickView }) {
  return (
    <section
      id="shop"
      style={{ backgroundColor: "#F2EFE9" }}
      className="py-20 sm:py-28 bg-[#F2EFE9]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#7040D8] mb-3">
            <LayersIcon size={14} />
            <span>Complete Collection</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#111111] mb-4">
            Our 3D-Printed Lamps
          </h2>
          <p className="text-sm sm:text-base text-[#666666] leading-relaxed">
            Every lamp is 3D-printed upon order from renewable biopolymers.
            Click any piece to preview it up close, or chat with us on WhatsApp to order.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {products.map((product) => (
            <SpotlightCard
              key={product.id}
              className="group flex flex-col justify-between h-full bg-white border border-[#E8E7E2] rounded-2xl p-4 hover:border-[#7040D8]/40 hover:shadow-xl transition-all duration-300"
            >
              <div>
                {/* Image Showcase */}
                <div
                  onClick={() => onQuickView(product)}
                  className="relative aspect-4/5 w-full rounded-xl overflow-hidden bg-[#F6F5F2] mb-4 border border-[#ECEAE4] cursor-pointer"
                >
                  {/* Model tag */}
                  <div className="absolute top-2.5 right-2.5 z-10 font-mono text-[10px] font-semibold text-[#888888] bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded-md border border-[#E8E6E0]">
                    {product.modelCode}
                  </div>

                  {/* Main Product Image */}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Preview Button Hover Overlay */}
                  <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-3">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onQuickView(product);
                      }}
                      className="flex items-center gap-2 rounded-xl bg-white text-[#111111] px-4 py-2.5 text-xs font-bold hover:bg-[#7040D8] hover:text-white transition-all shadow-md active:scale-95"
                    >
                      <EyeIcon size={15} />
                      <span>Preview</span>
                    </button>
                  </div>
                </div>

                {/* Name */}
                <h3
                  onClick={() => onQuickView(product)}
                  className="text-base font-bold text-[#111111] tracking-tight mb-1 group-hover:text-[#7040D8] transition-colors cursor-pointer"
                >
                  {product.name}
                </h3>
                <p className="text-xs text-[#777777] line-clamp-2 mb-4">
                  {product.subtitle}
                </p>
              </div>

              {/* Price & WhatsApp Action Footer */}
              <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#F0EFEB] mt-auto">
                <span className="text-base font-bold text-[#111111]">
                  {product.formattedPrice}
                </span>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    `Hi LayerCrow, I'm interested in the ${product.name} (${product.formattedPrice}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  style={{ backgroundColor: "#25D366", color: "#FFFFFF" }}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-all duration-200 hover:opacity-90 active:scale-95 whitespace-nowrap shadow-xs"
                  aria-label={`Chat on WhatsApp about ${product.name}`}
                >
                  <WhatsAppIcon size={14} />
                  <span>Chat with us</span>
                </a>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
