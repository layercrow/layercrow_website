"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  MailIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  LeafIcon,
  SparklesIcon,
} from "@/components/icons/hugeicons";
import { PRODUCTS } from "@/data/products";

const FORMSUBMIT_ACTION = "https://formsubmit.co/business@layercrow.com";

export function ContactForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialLamp = searchParams.get("lamp") || "";
  const isSubmitted = searchParams.get("submitted") === "true";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    lamp: initialLamp || "General Enquiry",
    quantity: "1",
    message: initialLamp
      ? `Hi LayerCrow, I would like to enquire about the ${initialLamp}.`
      : "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [nextUrl, setNextUrl] = useState("");

  useEffect(() => {
    setNextUrl(`${window.location.origin}/contact?submitted=true`);
  }, []);

  useEffect(() => {
    if (initialLamp) {
      setFormData((prev) => ({
        ...prev,
        lamp: initialLamp,
        message:
          prev.message ||
          `Hi LayerCrow, I would like to enquire about the ${initialLamp}.`,
      }));
    }
  }, [initialLamp]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const selectedProduct = PRODUCTS.find((p) => p.name === formData.lamp);

  if (isSubmitted) {
    return (
      <div className="rounded-3xl bg-white border border-[#EAE8E2] p-8 sm:p-12 text-center shadow-sm max-w-2xl mx-auto">
        <div className="size-14 rounded-2xl bg-[#F2ECFD] text-[#7040D8] flex items-center justify-center mx-auto mb-5">
          <CheckCircleIcon size={28} />
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] mb-2">
          Enquiry Received
        </h2>
        <p className="text-sm text-[#666666] leading-relaxed max-w-md mx-auto mb-6">
          Thank you for reaching out to LayerCrow. Our studio has received your
          enquiry and will respond within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitting(false);
            setFormData({
              name: "",
              email: "",
              phone: "",
              lamp: "General Enquiry",
              quantity: "1",
              message: "",
            });
            router.replace("/contact");
          }}
          className="inline-flex items-center gap-2 rounded-full bg-[#111111] hover:bg-[#7040D8] text-white px-6 py-3 text-xs font-semibold transition-colors"
        >
          <span>Send Another Enquiry</span>
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left: Contact / Enquiry Form (FormSubmit.co) */}
      <form
        action={FORMSUBMIT_ACTION}
        method="POST"
        onSubmit={() => setSubmitting(true)}
        className="lg:col-span-7 rounded-3xl bg-white border border-[#EAE8E2] p-6 sm:p-9 shadow-xs space-y-5 text-left"
      >
        {/* FormSubmit configuration fields */}
        <input
          type="hidden"
          name="_subject"
          value={`New LayerCrow Enquiry: ${formData.lamp}`}
        />
        <input type="hidden" name="_template" value="table" />
        <input type="hidden" name="_captcha" value="false" />
        {nextUrl && <input type="hidden" name="_next" value={nextUrl} />}
        <input
          type="text"
          name="_honey"
          style={{ display: "none" }}
          tabIndex={-1}
          autoComplete="off"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="name"
              className="block text-xs font-semibold text-[#111111] mb-1.5"
            >
              Full Name *
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              className="w-full rounded-xl bg-[#FAF9F6] border border-[#E5E3DC] px-4 py-3 text-sm text-[#111111] placeholder-[#999999] focus:outline-none focus:border-[#7040D8] focus:ring-2 focus:ring-[#7040D8]/15 transition-all"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-xs font-semibold text-[#111111] mb-1.5"
            >
              Email Address *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full rounded-xl bg-[#FAF9F6] border border-[#E5E3DC] px-4 py-3 text-sm text-[#111111] placeholder-[#999999] focus:outline-none focus:border-[#7040D8] focus:ring-2 focus:ring-[#7040D8]/15 transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="phone"
              className="block text-xs font-semibold text-[#111111] mb-1.5"
            >
              Phone / WhatsApp
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              className="w-full rounded-xl bg-[#FAF9F6] border border-[#E5E3DC] px-4 py-3 text-sm text-[#111111] placeholder-[#999999] focus:outline-none focus:border-[#7040D8] focus:ring-2 focus:ring-[#7040D8]/15 transition-all"
            />
          </div>

          <div>
            <label
              htmlFor="quantity"
              className="block text-xs font-semibold text-[#111111] mb-1.5"
            >
              Quantity
            </label>
            <input
              id="quantity"
              name="quantity"
              type="number"
              min="1"
              value={formData.quantity}
              onChange={handleChange}
              className="w-full rounded-xl bg-[#FAF9F6] border border-[#E5E3DC] px-4 py-3 text-sm text-[#111111] focus:outline-none focus:border-[#7040D8] focus:ring-2 focus:ring-[#7040D8]/15 transition-all"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="lamp"
            className="block text-xs font-semibold text-[#111111] mb-1.5"
          >
            Select Lamp
          </label>
          <select
            id="lamp"
            name="lamp"
            value={formData.lamp}
            onChange={handleChange}
            className="w-full rounded-xl bg-[#FAF9F6] border border-[#E5E3DC] px-4 py-3 text-sm text-[#111111] focus:outline-none focus:border-[#7040D8] focus:ring-2 focus:ring-[#7040D8]/15 transition-all"
          >
            <option value="General Enquiry">General Enquiry</option>
            {PRODUCTS.map((p) => (
              <option key={p.id} value={p.name}>
                {p.name} — {p.formattedPrice}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-xs font-semibold text-[#111111] mb-1.5"
          >
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us about your space, preferred quantity, or delivery city..."
            className="w-full rounded-xl bg-[#FAF9F6] border border-[#E5E3DC] px-4 py-3 text-sm text-[#111111] placeholder-[#999999] focus:outline-none focus:border-[#7040D8] focus:ring-2 focus:ring-[#7040D8]/15 transition-all resize-none"
          />
        </div>

        <button
          type="submit"
          aria-disabled={submitting}
          className={`w-full flex items-center justify-center gap-2 rounded-xl bg-[#111111] hover:bg-[#7040D8] text-white px-6 py-3.5 text-sm font-semibold transition-all duration-300 shadow-md active:scale-98 ${
            submitting ? "opacity-70 pointer-events-none" : ""
          }`}
        >
          <span>{submitting ? "Sending Enquiry..." : "Send Enquiry"}</span>
          <ArrowRightIcon size={16} />
        </button>
      </form>

      {/* Right: Selected Lamp Preview & Studio Details */}
      <div className="lg:col-span-5 space-y-5 text-left">
        {selectedProduct && (
          <div className="rounded-3xl bg-white border border-[#EAE8E2] p-5 shadow-xs flex items-center gap-4">
            <div className="size-24 rounded-2xl overflow-hidden bg-[#F5F4F0] border border-[#EAE8E2] shrink-0">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#7040D8] block">
                Selected Piece
              </span>
              <h3 className="text-base font-bold text-[#111111] truncate">
                {selectedProduct.name}
              </h3>
              <p className="text-xs text-[#777777] line-clamp-1 mb-1">
                {selectedProduct.subtitle}
              </p>
              <span className="text-sm font-bold text-[#111111]">
                {selectedProduct.formattedPrice}
              </span>
            </div>
          </div>
        )}

        <div className="rounded-3xl bg-[#111111] text-white p-7 space-y-5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#B392F0]">
            <MailIcon size={14} />
            <span>Direct Studio Desk</span>
          </div>
          <h3 className="text-xl font-bold tracking-tight">
            Let&apos;s light up your space.
          </h3>
          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
            Every LayerCrow lamp is 3D-printed to order. Send us an enquiry for pricing confirmation, custom bulk quantities, or pan-India shipping estimates.
          </p>

          <div className="space-y-3 pt-4 border-t border-white/10 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-neutral-400">Email</span>
              <a
                href="mailto:business@layercrow.com"
                className="font-mono text-white hover:text-[#B392F0] transition-colors"
              >
                business@layercrow.com
              </a>
            </div>
            <div className="flex items-start justify-between">
              <span className="text-neutral-400">Phone</span>
              <div className="flex flex-col items-end font-mono text-white space-y-0.5">
                <a href="tel:9650967292" className="hover:text-[#B392F0] transition-colors">
                  9650967292
                </a>
                <a href="tel:7408932641" className="hover:text-[#B392F0] transition-colors">
                  7408932641
                </a>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-neutral-400">Collection Range</span>
              <span className="font-semibold text-white">₹549 – ₹999</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-neutral-400">Response Time</span>
              <span className="font-semibold text-white">Within 24 hours</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl bg-white border border-[#EAE8E2] p-4">
            <LeafIcon size={18} className="text-[#7040D8] mb-2" />
            <h4 className="text-xs font-bold text-[#111111]">Bio-Polymer</h4>
            <p className="text-[11px] text-[#777777] mt-0.5">
              100% plant-derived material
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-[#EAE8E2] p-4">
            <SparklesIcon size={18} className="text-[#7040D8] mb-2" />
            <h4 className="text-xs font-bold text-[#111111]">Made to Order</h4>
            <p className="text-[11px] text-[#777777] mt-0.5">
              Printed fresh for every order
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
