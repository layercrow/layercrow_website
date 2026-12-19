"use client";

import React from "react";
import { InstagramIcon } from "@/components/icons/hugeicons";

export function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#111111] text-white pt-16 sm:pt-20 pb-12 border-t border-neutral-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Footer Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 sm:gap-10 pb-16 border-b border-neutral-800">
          {/* Brand Col */}
          <div className="col-span-2 space-y-4">
            <div className="flex items-center">
              <img
                src="/logo/Light/600×103.png"
                alt="LayerCrow"
                className="h-8 sm:h-9 w-auto object-contain"
              />
            </div>
            <p className="text-xs text-neutral-400 max-w-sm leading-relaxed">
              An independent lighting design brand specializing exclusively in
              3D-printed architectural lamps. Precision additive manufacturing
              engineered from renewable plant biopolymers.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/layercrow_studios?hvrq=MWI4aHZwMzhwcjNiNA%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background:
                    "linear-gradient(45deg, #F09433 0%, #E6683C 25%, #DC2743 50%, #CC2366 75%, #BC1888 100%)",
                }}
                className="inline-flex items-center gap-2.5 rounded-full hover:opacity-95 hover:scale-[1.03] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#DC2743]/30 transition-all duration-300 active:scale-95"
                aria-label="Follow us at Instagram"
              >
                <InstagramIcon size={20} />
                <span>Follow us at Instagram</span>
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-neutral-400">
              <li>
                <a href="/" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/#shop" className="hover:text-white transition-colors">
                  Shop All
                </a>
              </li>
              <li>
                <a href="/#about" className="hover:text-white transition-colors">
                  About us
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Collection */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Collection
            </h4>
            <ul className="space-y-2 text-xs text-neutral-400">
              <li>
                <a href="/#shop" className="hover:text-white transition-colors">
                  Facet Tripod Lamp
                </a>
              </li>
              <li>
                <a href="/#shop" className="hover:text-white transition-colors">
                  Flame Campfire Lamp
                </a>
              </li>
              <li>
                <a href="/#shop" className="hover:text-white transition-colors">
                  Spiral Twist Lamp
                </a>
              </li>
              <li>
                <a href="/#shop" className="hover:text-white transition-colors">
                  Balloon Pendant
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Studio Contact & Support */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Contact &amp; Support
            </h4>
            <ul className="space-y-2 text-xs text-neutral-400">
              <li>
                <span className="block text-white font-medium">Email:</span>
                <a
                  href="mailto:business@layercrow.com"
                  className="font-mono text-[11px] text-[#B392F0] hover:text-white transition-colors"
                >
                  business@layercrow.com
                </a>
              </li>
              <li>
                <span className="block text-white font-medium">Phone:</span>
                <div className="flex flex-col space-y-0.5 font-mono text-[11px]">
                  <a
                    href="tel:9650967292"
                    className="hover:text-white transition-colors"
                  >
                    9650967292
                  </a>
                  <a
                    href="tel:7408932641"
                    className="hover:text-white transition-colors"
                  >
                    7408932641
                  </a>
                </div>
              </li>
              <li>
                <span className="block text-white font-medium">Dispatch:</span>
                <span>All India Carbon-Neutral Delivery</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-500">
          <div>
            © 2026 LayerCrow. All rights reserved. 3D-Printed Architectural
            Illumination.
          </div>
        </div>
      </div>
    </footer>
  );
}
