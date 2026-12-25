"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  SparklesIcon,
  LayersIcon,
  LeafIcon,
  SunIcon,
} from "@/components/icons/hugeicons";

export function HeroSection({ onShopClick }) {
  const [kelvin, setKelvin] = useState("2700K"); // "2200K" | "2700K" | "3500K"

  return (
    <section
      style={{ backgroundColor: "#F2EFE9" }}
      className="relative pt-6 pb-16 sm:pt-10 sm:pb-24 lg:pt-12 lg:pb-28 bg-[#F2EFE9]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 1. Minimal Centered Editorial Header */}
        <div className="relative text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          {/* Festive Die-Cut Merry Christmas Sticker */}
          <style>{`
            .lc-xmas-sticker-wrap {
              display: flex;
              justify-content: center;
              margin-bottom: 1.25rem;
              pointer-events: none;
              user-select: none;
              z-index: 20;
            }
          `}</style>
          <div className="lc-xmas-sticker-wrap" aria-label="Merry Christmas">
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.45rem",
                padding: "0.48rem 1rem",
                borderRadius: "9999px",
                background: "linear-gradient(135deg, #DC2626 0%, #991B1B 100%)",
                border: "4px solid #FFFFFF",
                boxShadow:
                  "0 12px 24px -6px rgba(17, 17, 17, 0.28), 0 3px 8px rgba(17, 17, 17, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.28)",
                transform: "rotate(-6deg)",
                color: "#FFFFFF",
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                style={{ flexShrink: 0 }}
              >
                <path
                  d="M12 2L14.3 8.2L21 8.8L15.9 13.1L17.5 19.6L12 16.1L6.5 19.6L8.1 13.1L3 8.8L9.7 8.2L12 2Z"
                  fill="#FFD54F"
                  stroke="#FFF7D6"
                  strokeWidth="1"
                  strokeLinejoin="round"
                />
              </svg>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  lineHeight: 1.05,
                }}
              >
                <span
                  style={{
                    fontSize: "0.62rem",
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "#FFE082",
                  }}
                >
                  Ho Ho Ho
                </span>
                <span
                  style={{
                    fontSize: "0.95rem",
                    fontWeight: 800,
                    letterSpacing: "-0.02em",
                    color: "#FFFFFF",
                    whiteSpace: "nowrap",
                  }}
                >
                  Merry Christmas!
                </span>
              </div>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                style={{ flexShrink: 0 }}
              >
                <path
                  d="M12 2C10.2 5.5 7 7 3.5 8C6.5 10.2 8 13.5 8.5 17C11 15 13 15 15.5 17C16 13.5 17.5 10.2 20.5 8C17 7 13.8 5.5 12 2Z"
                  fill="#2E9B5F"
                />
                <circle cx="10.5" cy="14" r="2" fill="#FFD54F" />
                <circle cx="13.5" cy="14" r="2" fill="#FFD54F" />
                <circle cx="12" cy="11.5" r="2" fill="#FFF3B0" />
              </svg>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#EAE8E2] px-3.5 py-1 text-xs font-medium text-[#7040D8] shadow-2xs mb-4">
            <span className="size-1.5 rounded-full bg-[#7040D8] animate-pulse" />
            <span>3D-Printed Architectural Illumination</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#111111] leading-[1.08] mb-4">
            Light sculpted <span className="text-[#7040D8]">layer by layer.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#666666] font-normal leading-relaxed max-w-xl mx-auto">
            Sculptural lamps 3D-printed from biodegradable plant polymers. Designed for quiet, ambient warmth in modern spaces.
          </p>
        </div>

        {/* 2. Modern Minimalist Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
          {/* Tile 1: Main Hero Showcase using all_lamps.webp (7 cols, row-span-2) */}
          <div
            onClick={(e) => {
              e.preventDefault();
              onShopClick?.();
            }}
            className="md:col-span-7 md:row-span-2 relative min-h-[420px] sm:min-h-[500px] rounded-3xl overflow-hidden bg-[#1D1B1A] border border-[#EAE8E2] shadow-sm hover:shadow-xl transition-all duration-500 group cursor-pointer flex flex-col justify-between p-6 sm:p-8"
          >
            {/* Full Collection Lamp Image */}
            <img
              src="/lamp_images/all_lamps.webp"
              alt="LayerCrow complete 3D-printed lamp collection"
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-103"
            />

            {/* Subtle Ambient Tint reactive to Kelvin selection */}
            <div
              className={`absolute inset-0 pointer-events-none transition-all duration-700 ${
                kelvin === "2200K"
                  ? "bg-amber-500/10"
                  : kelvin === "2700K"
                  ? "bg-transparent"
                  : "bg-[#7040D8]/10"
              }`}
            />

            {/* Top Badge Overlay */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-md px-3 py-1 text-xs font-semibold text-[#111111] shadow-xs">
                <SparklesIcon size={13} className="text-[#7040D8]" />
                Full Collection
              </span>
            </div>
          </div>

          {/* Tile 2: Interactive Light Warmth Simulator (5 cols) */}
          <div className="md:col-span-5 rounded-3xl bg-white border border-[#EAE8E2] p-6 sm:p-7 shadow-xs relative overflow-hidden flex flex-col justify-between text-left">
            {/* Ambient Kelvin Backlight Glow */}
            <div
              className={`absolute top-0 right-0 w-44 h-44 rounded-full blur-3xl pointer-events-none transition-all duration-700 ${
                kelvin === "2200K"
                  ? "bg-amber-500/25"
                  : kelvin === "2700K"
                  ? "bg-orange-400/20"
                  : "bg-[#7040D8]/20"
              }`}
            />

            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-[#7040D8] uppercase tracking-wider flex items-center gap-1.5">
                  <SunIcon size={14} />
                  Interactive Ambience
                </span>
                <span className="text-xs font-mono font-bold text-[#111111]">
                  {kelvin}
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#111111] mb-1.5">
                Dim-to-Warm Light
              </h3>
              <p className="text-xs text-[#666666] leading-relaxed">
                Preview how warm glow tones transform the collection showcase.
              </p>
            </div>

            {/* Kelvin Selector Pills */}
            <div className="grid grid-cols-3 gap-2 mt-6 bg-[#FAF9F6] p-1.5 rounded-2xl border border-[#EAE8E2]">
              {[
                { val: "2200K", label: "Sunset", dot: "#FF7700" },
                { val: "2700K", label: "Warm Dusk", dot: "#FFAA33" },
                { val: "3500K", label: "Studio", dot: "#7040D8" },
              ].map((k) => (
                <button
                  key={k.val}
                  type="button"
                  onClick={() => setKelvin(k.val)}
                  className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl text-xs font-semibold transition-all ${
                    kelvin === k.val
                      ? "bg-white text-[#111111] shadow-xs"
                      : "text-[#666666] hover:text-black hover:bg-white/50"
                  }`}
                >
                  <span
                    className="size-2 rounded-full mb-1"
                    style={{ backgroundColor: k.dot }}
                  />
                  <span>{k.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Tile 3: Direct Enquiry & Custom Orders (5 cols) */}
          <div className="md:col-span-5 rounded-3xl bg-[#F2ECFD] border border-[#E2D6FA] p-6 sm:p-7 shadow-xs flex flex-col justify-between text-left">
            <div>
              <span className="text-[11px] font-semibold text-[#7040D8] uppercase tracking-wider block mb-1">
                Made to Order
              </span>
              <h3 className="text-xl font-bold text-[#111111] tracking-tight mb-1.5">
                ₹549 – ₹999 Collection
              </h3>
              <p className="text-xs text-[#555555] leading-relaxed">
                Interested in a single lamp, gift set, or bulk interior order? Reach out directly for availability and dispatch details.
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between pt-4 border-t border-[#DFD2F8]">
              <span className="text-xs font-semibold text-[#111111]">
                Direct Studio Enquiry
              </span>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#7040D8] hover:bg-[#5B2FC0] text-white px-4 py-2 text-xs font-semibold transition-colors active:scale-95"
              >
                <span>Enquire</span>
                <ArrowRightIcon size={13} />
              </Link>
            </div>
          </div>

          {/* Tile 4: Material Purity (4 cols) */}
          <div className="md:col-span-4 rounded-3xl bg-white border border-[#EAE8E2] p-6 text-left shadow-xs hover:border-[#7040D8]/40 transition-colors">
            <div className="size-10 rounded-2xl bg-[#F2ECFD] text-[#7040D8] flex items-center justify-center mb-4 font-bold">
              <LeafIcon size={20} />
            </div>
            <h4 className="text-base font-bold text-[#111111] mb-1.5">
              100% Bio-Polymer
            </h4>
            <p className="text-xs text-[#666666] leading-relaxed">
              Extruded entirely from non-GMO cornstarch and plant polymers. Circular, odorless, and zero petroleum plastic.
            </p>
          </div>

          {/* Tile 5: Additive Precision Fluting (4 cols) */}
          <div className="md:col-span-4 rounded-3xl bg-white border border-[#EAE8E2] p-6 text-left shadow-xs hover:border-[#7040D8]/40 transition-colors">
            <div className="size-10 rounded-2xl bg-[#F2ECFD] text-[#7040D8] flex items-center justify-center mb-4 font-bold">
              <LayersIcon size={20} />
            </div>
            <h4 className="text-base font-bold text-[#111111] mb-1.5">
              0.14mm Micro-Fluting
            </h4>
            <p className="text-xs text-[#666666] leading-relaxed">
              Continuous single-perimeter toolpaths create micro-ridges that diffuse raw LEDs into tranquil ambient gradients.
            </p>
          </div>

          {/* Tile 6: Explore Full Collection Action Tile (4 cols) */}
          <div
            onClick={(e) => {
              e.preventDefault();
              onShopClick?.();
            }}
            className="md:col-span-4 rounded-3xl bg-[#111111] hover:bg-[#7040D8] text-white p-6 sm:p-7 text-left shadow-md transition-all duration-300 cursor-pointer flex flex-col justify-between group active:scale-98"
          >
            <div>
              <span className="text-[10px] font-mono tracking-widest uppercase text-white/70 block mb-1">
                Atelier Catalog
              </span>
              <h4 className="text-xl font-bold tracking-tight text-white mb-1">
                Explore All Lamps
              </h4>
              <p className="text-xs text-white/80">
                Browse all 8 sculptural luminaires with preview details.
              </p>
            </div>

            <div className="flex items-center justify-between pt-6 mt-4 border-t border-white/15">
              <span className="text-xs font-semibold text-white">8 Pieces</span>
              <span className="flex size-8 items-center justify-center rounded-full bg-white/20 group-hover:translate-x-1 transition-transform">
                <ArrowRightIcon size={14} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
