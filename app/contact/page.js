import React, { Suspense } from "react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata = {
  title: "Contact & Enquire — LayerCrow",
  description:
    "Enquire about LayerCrow 3D-printed architectural lamps, custom orders, and availability.",
};

export default function ContactPage() {
  return (
    <div
      style={{ backgroundColor: "#F2EFE9" }}
      className="min-h-screen bg-[#F2EFE9] text-[#111111] flex flex-col selection:bg-[#7040D8]/15 selection:text-[#7040D8]"
    >
      <Navbar />

      <main className="flex-1 py-12 sm:py-20 pb-28 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#EAE8E2] px-3.5 py-1 text-xs font-medium text-[#7040D8] shadow-2xs mb-4">
              <span className="size-1.5 rounded-full bg-[#7040D8]" />
              <span>LayerCrow Studio Enquiry</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111111] mb-3">
              Enquire about a <span className="text-[#7040D8]">lamp.</span>
            </h1>
            <p className="text-sm sm:text-base text-[#666666] leading-relaxed">
              Interested in any of our 3D-printed lamps? Share your details below and we&apos;ll get back to you with availability and delivery info.
            </p>
          </div>

          <Suspense
            fallback={
              <div className="rounded-3xl bg-white border border-[#EAE8E2] p-12 text-center text-sm text-[#777777]">
                Loading enquiry form...
              </div>
            }
          >
            <ContactForm />
          </Suspense>
        </div>
      </main>

      <Footer />
    </div>
  );
}
