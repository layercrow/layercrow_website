"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SearchIcon, HomeIcon, LampIcon, SparklesIcon, MailIcon, InstagramIcon } from "@/components/icons/hugeicons";

export function Navbar({ onSearchClick }) {
  const pathname = usePathname();
  const isContactPage = pathname === "/contact";

  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(
    isContactPage ? "Contact Us" : "Home"
  );

  useEffect(() => {
    if (isContactPage) {
      setActiveSection("Contact Us");
    } else {
      const hash = window.location.hash;
      if (hash === "#shop") setActiveSection("Shop All");
      else if (hash === "#about") setActiveSection("About us");
      else setActiveSection("Home");
    }
  }, [isContactPage]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
      if (
        !isContactPage &&
        window.scrollY < 200 &&
        (!window.location.hash || window.location.hash === "#")
      ) {
        setActiveSection("Home");
      }
    };

    const handleHash = () => {
      if (isContactPage) return;
      const hash = window.location.hash;
      if (hash === "#shop") setActiveSection("Shop All");
      else if (hash === "#about") setActiveSection("About us");
      else if (!hash || hash === "#") setActiveSection("Home");
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("hashchange", handleHash);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("hashchange", handleHash);
    };
  }, [isContactPage]);

  const handleNavClick = (e, href, label) => {
    setActiveSection(label);

    // Let Next.js Link handle /contact directly
    if (href === "/contact") {
      return;
    }

    // Smooth scroll only when already on the homepage
    if (!isContactPage) {
      if (href === "/") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        window.history.pushState(null, "", "/");
        return;
      }

      if (href.startsWith("/#")) {
        const targetId = href.substring(2);
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          e.preventDefault();
          const topOffset = 80;
          const elementPosition = targetEl.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - topOffset;
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth",
          });
          window.history.pushState(null, "", `/#${targetId}`);
        }
      }
    }
  };

  // Exactly 4 links
  const navLinks = [
    { label: "Home", href: "/", icon: HomeIcon },
    { label: "Shop All", href: "/#shop", icon: LampIcon },
    { label: "About us", href: "/#about", icon: SparklesIcon },
    { label: "Contact Us", href: "/contact", icon: MailIcon },
  ];

  return (
    <>
      {/* Floating Pill Navbar */}
      <header className="sticky top-3 sm:top-4 z-40 w-full px-4 sm:px-6 lg:px-8 pointer-events-none transition-all duration-300">
        <div className="max-w-7xl mx-auto pointer-events-auto">
          <div
            className={`w-full rounded-full bg-white border border-[#E8E6E0] px-4 sm:px-7 py-2.5 sm:py-3 transition-all duration-300 ${
              isScrolled
                ? "shadow-[0_12px_28px_-6px_rgba(17,17,17,0.08)] border-[#DFDDD6]"
                : "shadow-[0_4px_18px_-4px_rgba(17,17,17,0.04)]"
            }`}
          >
            <div className="flex items-center justify-between w-full">
              {/* Brand Logo */}
              <div className="flex items-center">
                <Link
                  href="/"
                  onClick={(e) => handleNavClick(e, "/", "Home")}
                  className="flex items-center"
                >
                  <img
                    src="/logo/Dark/600×103.png"
                    alt="LayerCrow"
                    className="h-7 sm:h-8 md:h-9 w-auto object-contain transition-opacity hover:opacity-90"
                  />
                </Link>
              </div>

              {/* Desktop Navigation */}
              <nav className="hidden lg:flex items-center space-x-9 text-sm font-semibold text-[#222222]">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href, link.label)}
                    className={`relative py-1 transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:transition-all after:duration-300 ${
                      activeSection === link.label
                        ? "text-[#7040D8] after:w-full after:bg-[#7040D8]"
                        : "text-[#222222] hover:text-[#7040D8] after:w-0 hover:after:w-full after:bg-[#7040D8]"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              {/* Action Icons (Search + Instagram + Enquire) */}
              <div className="flex items-center gap-2 sm:gap-3">
                {onSearchClick && (
                  <button
                    type="button"
                    onClick={onSearchClick}
                    className="flex size-9 items-center justify-center rounded-full hover:bg-[#FAF9F6] text-[#222222] hover:text-[#7040D8] transition-colors"
                    aria-label="Search lamps"
                    title="Search catalog"
                  >
                    <SearchIcon size={18} />
                  </button>
                )}

                <a
                  href="https://www.instagram.com/layercrow_studios?hvrq=MWI4aHZwMzhwcjNiNA%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    background:
                      "linear-gradient(45deg, #F09433 0%, #E6683C 25%, #DC2743 50%, #CC2366 75%, #BC1888 100%)",
                  }}
                  className="flex size-9 items-center justify-center rounded-full text-white shadow-sm hover:opacity-95 hover:scale-105 transition-all duration-200 active:scale-95"
                  aria-label="Follow LayerCrow on Instagram"
                  title="Follow us on Instagram"
                >
                  <InstagramIcon size={17} />
                </a>

                <Link
                  href="/contact"
                  className="relative ml-1 sm:ml-2 flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#111111] hover:bg-[#7040D8] text-white px-3 sm:px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-300 shadow-sm active:scale-95"
                >
                  <MailIcon size={14} />
                  <span>Enquire</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Floating Glassmorphism Dock */}
      <nav
        aria-label="Mobile Navigation Dock"
        className="fixed bottom-5 inset-x-0 z-40 flex justify-center pointer-events-none lg:hidden px-4 pb-[env(safe-area-inset-bottom,0px)]"
      >
        <div className="pointer-events-auto w-full max-w-sm sm:max-w-md grid grid-cols-4 items-center gap-1.5 rounded-full bg-black/60 backdrop-blur-2xl border border-white/15 p-1.5 shadow-[0_20px_45px_-10px_rgba(0,0,0,0.5),0_0_1px_1px_rgba(255,255,255,0.08)_inset]">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.label;
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href, item.label)}
                className={`relative flex flex-col items-center justify-center py-2 px-1 rounded-2xl transition-all duration-200 active:scale-95 ${
                  isActive
                    ? "bg-[#FAF9F6] text-[#7040D8] shadow-md shadow-black/20"
                    : "text-white/60 hover:text-white hover:bg-white/10"
                }`}
                title={item.label}
                aria-label={item.label}
              >
                <Icon
                  size={19}
                  className={`transition-transform duration-200 ${
                    isActive
                      ? "stroke-[2.2] scale-105 text-[#7040D8]"
                      : "stroke-[1.5]"
                  }`}
                />
                <span
                  className={`text-[10px] tracking-tight mt-1 whitespace-nowrap transition-colors ${
                    isActive
                      ? "font-bold text-[#7040D8]"
                      : "font-medium text-white/70"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
