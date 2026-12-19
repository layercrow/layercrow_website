"use client";

import React from "react";
import {
  PHILOSOPHY_PILLARS,
  BRAND_STATS,
} from "@/data/products";
import {
  LayersIcon,
  LeafIcon,
  SparklesIcon,
  CheckCircleIcon,
} from "@/components/icons/hugeicons";
import { ShinyText } from "@/components/react-bits/ShinyText";

export function DesignPhilosophySection() {
  return (
    <section id="philosophy" className="py-20 sm:py-32 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Intro */}
        <div className="max-w-3xl mb-16 sm:mb-20 text-left">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#7040D8] mb-3">
            <LayersIcon size={14} />
            <span>The Additive Manufacturing Manifesto</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#111111] leading-tight mb-6">
            Where Algorithmic Computation Meets Atmospheric Warmth.
          </h2>
          <p className="text-base sm:text-lg text-[#555555] leading-relaxed font-normal">
            Traditional luminaire manufacturing is subtractive: raw metal blocks are turned on
            lathes, glass is blown in massive furnaces, and up to 40% of the raw material is
            discarded as scrap. LayerCrow turns the manufacturing paradigm upside down.
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {PHILOSOPHY_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="relative rounded-3xl bg-white border border-[#E8E7E2] p-8 flex flex-col justify-between hover:border-[#7040D8]/40 hover:shadow-lg transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-3xl font-extrabold text-[#7040D8]/30">
                    {pillar.number}
                  </span>
                  <span className="size-2 rounded-full bg-[#7040D8]" />
                </div>
                <h3 className="text-xl font-bold text-[#111111] mb-1">
                  {pillar.title}
                </h3>
                <p className="text-xs font-semibold text-[#7040D8] uppercase tracking-wider mb-4">
                  {pillar.tagline}
                </p>
                <p className="text-xs sm:text-sm text-[#666666] leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-[#F2F1EC] flex items-center gap-2 text-[11px] text-[#888888]">
                <CheckCircleIcon size={14} className="text-[#7040D8]" />
                <span>Engineered in LayerCrow Studio</span>
              </div>
            </div>
          ))}
        </div>

        {/* Big Editorial Quote & Stats Strip */}
        <div className="rounded-3xl bg-[#111111] text-white p-8 sm:p-14 relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#7040D8]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-mono uppercase tracking-widest text-[#7040D8] block mb-3">
                Zero-Waste Lighting Promise
              </span>
              <blockquote className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white leading-snug">
                “We do not conceal the 3D print lines. We calibrate them. Each 0.16mm ridge
                acts as a microscopic lens, bending light into organic waves of serene radiance.”
              </blockquote>
              <p className="text-xs text-neutral-400 mt-4 font-mono">
                — LayerCrow Studio Engineering Principle (Sample)
              </p>
            </div>

            {/* Stats 2x2 Grid */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {BRAND_STATS.map((stat, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-white/5 border border-white/10 p-4 sm:p-5 backdrop-blur-xs"
                >
                  <p className="text-2xl sm:text-3xl font-extrabold text-white mb-1">
                    {stat.value}
                  </p>
                  <p className="text-[11px] text-neutral-300 leading-tight">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
