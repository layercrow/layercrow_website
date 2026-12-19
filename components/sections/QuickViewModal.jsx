"use client";

import React from "react";
import Link from "next/link";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import {
  CheckCircleIcon,
  SunIcon,
  LeafIcon,
  MailIcon,
} from "@/components/icons/hugeicons";

export function QuickViewModal({ product, open, onOpenChange }) {
  if (!product) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl p-0">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Left: Single Product Image Only */}
          <div className="relative aspect-4/5 w-full overflow-hidden rounded-2xl bg-[#F5F4F0] border border-[#EAE8E2]">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* Right: Product Details & Enquire CTA */}
          <div className="flex flex-col space-y-5 text-left">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#7040D8] mb-1">
                <span>{product.modelCode}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
                {product.name}
              </h2>
              <p className="text-xs text-[#777777] mt-0.5">{product.subtitle}</p>

              {/* Price row */}
              <div className="mt-3 flex items-center justify-between border-y border-[#F0EFEB] py-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#888888]">
                  Price
                </span>
                <div className="text-xl sm:text-2xl font-bold text-[#111111]">
                  {product.formattedPrice}
                </div>
              </div>
            </div>

            {/* Editorial Description */}
            <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
              {product.description}
            </p>

            {/* Enquire Button redirecting to /contact */}
            <div className="pt-2">
              <Link
                href={`/contact?lamp=${encodeURIComponent(product.name)}`}
                onClick={() => onOpenChange(false)}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#111111] py-3.5 px-6 text-sm font-semibold text-white hover:bg-[#7040D8] transition-all duration-300 shadow-md active:scale-98"
              >
                <MailIcon size={18} />
                <span>Enquire • {product.formattedPrice}</span>
              </Link>
            </div>

            {/* Micro guarantees */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#777777] border-t border-[#F0EFEB] pt-4">
              <span className="flex items-center gap-1">
                <LeafIcon size={13} className="text-[#7040D8]" />
                100% Bio-Plastic
              </span>
              <span className="flex items-center gap-1">
                <CheckCircleIcon size={13} className="text-[#7040D8]" />
                Custom 3D-Printed
              </span>
              <span className="flex items-center gap-1">
                <SunIcon size={13} className="text-[#7040D8]" />
                Warm LED Glow
              </span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
