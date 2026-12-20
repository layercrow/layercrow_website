"use client";

import React from "react";
import {
  SparklesIcon,
  LayersIcon,
  SunIcon,
  LeafIcon,
  CheckCircleIcon,
  ArrowRightIcon,
} from "@/components/icons/hugeicons";

export function FeaturedProductSection({ onShopClick }) {
  return (
    <section
      id="about"
      style={{ backgroundColor: "#F2EFE9" }}
      className="py-20 sm:py-28 bg-[#F2EFE9] border-y border-[#E3DFD7] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#E3DFD7] px-3.5 py-1 text-xs font-semibold text-[#7040D8] mb-4">
            <span className="size-1.5 rounded-full bg-[#7040D8]" />
            <span>The LayerCrow Atelier</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#111111] leading-tight mb-4">
            Sculptural light. <span className="text-[#7040D8]">Zero waste.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#666666] font-normal leading-relaxed">
            We reject mass injection-molded plastics. Every luminaire is algorithmic by design,
            continuous in geometry, and 3D-printed upon order from renewable biopolymers.
          </p>
        </div>

        {/* Modern Craft Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
          {/* Card 1: Architectural Ambient Visual (8 cols) */}
          <div className="md:col-span-8 relative min-h-[380px] sm:min-h-[440px] rounded-3xl overflow-hidden bg-[#111111] border border-[#EAE8E2] p-8 flex flex-col justify-between group text-left">
            <img
              src="https://images.unsplash.com/photo-1540932239986-30128078f3c5?q=80&w=1200&auto=format&fit=crop"
              alt="Sculptural ambient lamp casting fluted shadows in modern living interior"
              className="absolute inset-0 h-full w-full object-cover object-center opacity-70 group-hover:scale-103 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-md px-3 py-1 text-xs font-semibold text-white">
                <SunIcon size={14} className="text-[#FFAA33]" />
                Passive Optical Diffusion
              </span>
            </div>

            <div className="relative z-10 max-w-xl">
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2">
                Light sculpted through mathematical ridges.
              </h3>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-normal">
                Continuous single-perimeter toolpaths produce micro-flutes that refract internal LED light, eliminating harsh direct glare and painting calm, organic gradients across your room.
              </p>
            </div>
          </div>

          {/* Card 2: 100% Plant Biopolymers (4 cols) */}
          <div className="md:col-span-4 rounded-3xl bg-white border border-[#E3DFD7] p-7 sm:p-8 flex flex-col justify-between text-left hover:border-[#7040D8]/40 transition-colors">
            <div>
              <div className="size-11 rounded-2xl bg-[#F2ECFD] text-[#7040D8] flex items-center justify-center font-bold mb-5">
                <LeafIcon size={22} />
              </div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#7040D8] font-bold block mb-1">
                Material Chemistry
              </span>
              <h3 className="text-xl font-bold text-[#111111] mb-2">
                100% Bio-Polymer
              </h3>
              <p className="text-xs text-[#666666] leading-relaxed">
                Extruded from non-GMO plant starch and circular polymers. Completely free of petroleum resins, phthalates, and persistent microplastics.
              </p>
            </div>

            <div className="pt-6 border-t border-[#EAE8E2] flex items-center gap-2 text-xs font-semibold text-[#111111]">
              <CheckCircleIcon size={16} className="text-[#7040D8]" />
              <span>Renewable & non-toxic</span>
            </div>
          </div>

          {/* Card 3: Parametric & Minimal Surfaces (4 cols) */}
          <div className="md:col-span-4 rounded-3xl bg-white border border-[#E3DFD7] p-7 sm:p-8 flex flex-col justify-between text-left hover:border-[#7040D8]/40 transition-colors">
            <div>
              <div className="size-11 rounded-2xl bg-[#F2ECFD] text-[#7040D8] flex items-center justify-center font-bold mb-5">
                <LayersIcon size={22} />
              </div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#7040D8] font-bold block mb-1">
                Generative Geometry
              </span>
              <h3 className="text-xl font-bold text-[#111111] mb-2">
                Minimal Surfaces
              </h3>
              <p className="text-xs text-[#666666] leading-relaxed">
                Forms generated through differential algorithms: gyroids, pleated shells, and logarithmic spirals impossible to craft with traditional factory tooling.
              </p>
            </div>

            <div className="pt-6 border-t border-[#EAE8E2] flex items-center gap-2 text-xs font-semibold text-[#111111]">
              <CheckCircleIcon size={16} className="text-[#7040D8]" />
              <span>Zero-joint continuous forms</span>
            </div>
          </div>

          {/* Card 4: Zero Waste On-Demand Fabrication (4 cols) */}
          <div className="md:col-span-4 rounded-3xl bg-white border border-[#E3DFD7] p-7 sm:p-8 flex flex-col justify-between text-left hover:border-[#7040D8]/40 transition-colors">
            <div>
              <div className="size-11 rounded-2xl bg-[#F2ECFD] text-[#7040D8] flex items-center justify-center font-bold mb-5">
                <SparklesIcon size={22} />
              </div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#7040D8] font-bold block mb-1">
                Conscious Production
              </span>
              <h3 className="text-xl font-bold text-[#111111] mb-2">
                On-Demand Atelier
              </h3>
              <p className="text-xs text-[#666666] leading-relaxed">
                We manufacture strictly upon order. No warehouses filled with unsold units, zero overproduction scrap, and virtually zero manufacturing water footprint.
              </p>
            </div>

            <div className="pt-6 border-t border-[#EAE8E2] flex items-center gap-2 text-xs font-semibold text-[#111111]">
              <CheckCircleIcon size={16} className="text-[#7040D8]" />
              <span>Zero warehouse waste</span>
            </div>
          </div>

          {/* Card 5: High-CRI Warmth & Serenity (4 cols) */}
          <div className="md:col-span-4 rounded-3xl bg-[#111111] text-white p-7 sm:p-8 flex flex-col justify-between text-left">
            <div>
              <div className="size-11 rounded-2xl bg-white/10 text-white flex items-center justify-center font-bold mb-5">
                <SunIcon size={22} />
              </div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-white/60 font-bold block mb-1">
                Circadian Lighting
              </span>
              <h3 className="text-xl font-bold text-white mb-2">
                2200K – 2700K Glow
              </h3>
              <p className="text-xs text-white/70 leading-relaxed">
                Custom high-CRI (95+) flicker-free illumination tuned to evening color temperatures, promoting relaxation and tranquil visual comfort.
              </p>
            </div>

            <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-white/90">
              <span>95+ Color Rendering Index</span>
              <span className="size-2 rounded-full bg-[#FFAA33]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
