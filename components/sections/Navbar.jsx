"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SearchIcon, HomeIcon, LampIcon, ShoppingBagIcon, SparklesIcon, MailIcon, InstagramIcon, DownloadIcon } from "@/components/icons/hugeicons";

const CATALOG_PDF_URL = "/Latest%20Product%20catalog%20LayerCrow%20Lamps_compressed.pdf";
const CATALOG_DOWNLOAD_NAME = "LayerCrow-Product-Catalog.pdf";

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

  // Desktop navbar links (4 links)
  const navLinks = [
    { label: "Home", href: "/", icon: HomeIcon },
    { label: "Shop All", href: "/#shop", icon: LampIcon },
    { label: "About us", href: "/#about", icon: SparklesIcon },
    { label: "Contact Us", href: "/contact", icon: MailIcon },
  ];

  // Mobile dock items (About us replaced with Catalog PDF download, Shop uses ShoppingBagIcon)
  const mobileDockLinks = [
    { label: "Home", href: "/", icon: HomeIcon, isDownload: false },
    { label: "Shop All", href: "/#shop", icon: ShoppingBagIcon, isDownload: false },
    {
      label: "Catalog",
      href: CATALOG_PDF_URL,
      icon: DownloadIcon,
      isDownload: true,
    },
    { label: "Contact Us", href: "/contact", icon: MailIcon, isDownload: false },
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
                    className="hidden lg:flex size-9 items-center justify-center rounded-full hover:bg-[#FAF9F6] text-[#222222] hover:text-[#7040D8] transition-colors"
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

      {/* Desktop Floating Catalog Download Button (Bottom Right) */}
      <a
        href={CATALOG_PDF_URL}
        download={CATALOG_DOWNLOAD_NAME}
        style={{
          bottom: "1.5rem",
          right: "1.5rem",
          backgroundColor: "#7040D8",
          color: "#FFFFFF",
          border: "1px solid rgba(255, 255, 255, 0.22)",
          borderRadius: "9999px",
          padding: "0.8rem 1.25rem",
          boxShadow: "0 14px 30px -8px rgba(112, 64, 216, 0.5), 0 4px 12px rgba(17, 17, 17, 0.18)",
        }}
        className="fixed z-40 hidden lg:flex items-center gap-2.5 text-sm font-semibold tracking-wide transition-all duration-200 hover:scale-105 hover:opacity-95 active:scale-95"
        aria-label="Download Product Catalog PDF"
        title="Download LayerCrow Product Catalog (PDF)"
      >
        <DownloadIcon size={18} />
        <span>Download Catalog</span>
      </a>

      {/* Mobile Floating Glassmorphism Dock */}
      <nav
        aria-label="Mobile Navigation Dock"
        className="fixed bottom-5 inset-x-0 z-40 flex justify-center pointer-events-none lg:hidden px-4 pb-[env(safe-area-inset-bottom,0px)]"
      >
        <div
          style={{ position: "relative" }}
          className="pointer-events-auto w-full max-w-sm sm:max-w-md flex items-center justify-between gap-2 rounded-full bg-black/60 backdrop-blur-2xl border border-white/15 px-2.5 py-2 shadow-[0_20px_45px_-10px_rgba(0,0,0,0.5),0_0_1px_1px_rgba(255,255,255,0.08)_inset]"
        >
          {/* Rooftop Snow Cap on Mobile Bottom Dock (remove after Christmas) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 360 28"
            preserveAspectRatio="none"
            style={{
              position: "absolute",
              top: "-11px",
              left: "18px",
              right: "18px",
              width: "calc(100% - 36px)",
              height: "24px",
              pointerEvents: "none",
              zIndex: 10,
              filter: "drop-shadow(0 2px 3px rgba(15, 23, 42, 0.22))",
            }}
          >
            <defs>
              <linearGradient id="lc-dock-snow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="70%" stopColor="#F4F8FC" />
                <stop offset="100%" stopColor="#DCE6F2" />
              </linearGradient>
            </defs>
            <path
              d="M0 16 C12 4, 30 3, 48 11 C62 17, 74 2, 98 6 C114 9, 122 14, 138 9 C156 3, 178 1, 198 8 C212 13, 226 4, 248 6 C266 8, 274 15, 290 10 C308 4, 326 3, 344 10 C352 13, 357 14, 360 16 C352 19, 344 15, 336 17 C328 19, 322 25, 316 19 C310 13, 298 16, 286 15 C270 14, 258 22, 248 16 C240 11, 224 15, 210 14 C196 13, 186 24, 176 17 C168 12, 152 16, 136 15 C118 14, 108 21, 98 16 C90 12, 72 16, 56 15 C42 14, 34 23, 26 17 C18 12, 8 18, 0 16 Z"
              fill="url(#lc-dock-snow)"
            />
          </svg>
          {mobileDockLinks.map((item) => {
            const Icon = item.icon;
            const isActive = !item.isDownload && activeSection === item.label;
            const itemClasses = `relative flex flex-row items-center justify-center gap-2 rounded-full transition-all duration-200 active:scale-95 ${
              isActive
                ? "bg-[#FAF9F6] text-[#7040D8] px-4 py-2.5 shadow-md shadow-black/20"
                : "text-white hover:bg-white/10 p-2.5"
            }`;

            if (item.isDownload) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  download={CATALOG_DOWNLOAD_NAME}
                  className={itemClasses}
                  style={{ color: "#FFFFFF" }}
                  title="Download Product Catalog (PDF)"
                  aria-label="Download Product Catalog PDF"
                >
                  <Icon
                    size={20}
                    strokeWidth={1.8}
                    className="shrink-0"
                  />
                </a>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href, item.label)}
                className={itemClasses}
                style={{ color: isActive ? "#7040D8" : "#FFFFFF" }}
                title={item.label}
                aria-label={item.label}
              >
                <Icon
                  size={20}
                  strokeWidth={isActive ? 2.1 : 1.8}
                  className="shrink-0"
                />
                {isActive && (
                  <span className="text-xs font-bold tracking-tight whitespace-nowrap text-[#7040D8]">
                    {item.label}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
