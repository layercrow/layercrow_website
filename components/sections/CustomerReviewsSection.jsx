"use client";

import React from "react";
import { TESTIMONIALS } from "@/data/products";
import { QuoteIcon, CheckCircleIcon } from "@/components/icons/hugeicons";

export function CustomerReviewsSection() {
  return (
    <section
      id="reviews"
      style={{ backgroundColor: "#F2EFE9" }}
      className="py-20 sm:py-28 bg-[#F2EFE9] border-b border-[#E3DFD7]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#7040D8] mb-2">
            <QuoteIcon size={14} />
            <span>Collector Impressions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#111111]">
            Atmospheres in Homes & Studios
          </h2>
        </div>

        {/* 3 Collector Quote Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="flex flex-col justify-between rounded-3xl bg-white border border-[#E3DFD7] p-8 hover:border-[#7040D8]/40 hover:shadow-md transition-all duration-300"
            >
              <div>
                <div className="text-[#7040D8]/40 mb-4">
                  <QuoteIcon size={24} />
                </div>

                {/* Quote */}
                <p className="text-sm sm:text-base text-[#222222] leading-relaxed font-normal italic mb-6">
                  "{review.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-4 border-t border-[#EAE8E2]">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-sm font-bold text-[#111111]">
                    {review.author}
                  </h4>
                  <span className="flex items-center gap-1 text-[10px] font-semibold text-[#7040D8] bg-[#F2ECFD] px-2 py-0.5 rounded-full">
                    <CheckCircleIcon size={12} />
                    Verified
                  </span>
                </div>
                <p className="text-xs text-[#666666]">{review.role}</p>
                <div className="flex items-center justify-between text-[11px] text-[#888888] mt-2">
                  <span>{review.location}</span>
                  <span className="font-mono text-[#7040D8]">{review.product}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
