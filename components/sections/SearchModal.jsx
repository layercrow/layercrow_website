"use client";

import React, { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { SearchIcon, CloseIcon } from "@/components/icons/hugeicons";
import { PRODUCTS } from "@/data/products";

export function SearchModal({ open, onOpenChange, onSelectProduct }) {
  const [query, setQuery] = useState("");

  const results = query.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.modelCode.toLowerCase().includes(query.toLowerCase()) ||
          p.subtitle.toLowerCase().includes(query.toLowerCase())
      )
    : PRODUCTS.slice(0, 4);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl p-6">
        <div className="space-y-4">
          <div className="relative flex items-center border-b border-[#E8E6E0] pb-3">
            <SearchIcon size={20} className="text-[#7040D8] mr-3" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 3D-printed lamps (e.g. Facet, Flame, Spiral)..."
              autoFocus
              className="w-full bg-transparent text-base sm:text-lg font-medium text-[#111111] placeholder-[#888888] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="text-[#888888] hover:text-black p-1"
              >
                <CloseIcon size={16} />
              </button>
            )}
          </div>

          <div className="text-left">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#888888] mb-3">
              {query ? `Search Results (${results.length})` : "Featured Suggestions"}
            </p>

            <div className="space-y-2 max-h-80 overflow-y-auto">
              {results.length === 0 ? (
                <p className="text-xs text-[#777777] py-4 text-center">
                  No lamps found matching "{query}". Try "Facet", "Flame", or "Balloon".
                </p>
              ) : (
                results.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => {
                      onOpenChange(false);
                      onSelectProduct(product);
                    }}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-[#FAF9F6] border border-transparent hover:border-[#E8E6E0] transition-colors text-left group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="size-12 rounded-lg overflow-hidden bg-[#F5F4F0] border border-[#EAE8E2] shrink-0">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-[#111111] group-hover:text-[#7040D8] transition-colors">
                          {product.name}
                        </h4>
                        <p className="text-[11px] text-[#777777] line-clamp-1">
                          {product.modelCode} • {product.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 ml-3">
                      <span className="text-xs font-bold text-[#111111]">
                        {product.formattedPrice}
                      </span>
                      <span className="text-[11px] font-semibold text-[#7040D8] opacity-0 group-hover:opacity-100 transition-opacity">
                        Preview →
                      </span>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
