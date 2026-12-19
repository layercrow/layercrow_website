"use client";

import React from "react";
import {
  Sheet,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetContent,
  SheetFooter,
} from "@/components/ui/sheet";
import {
  ShoppingBagIcon,
  TrashIcon,
  PlusIcon,
  MinusIcon,
  TruckIcon,
  LeafIcon,
  ArrowRightIcon,
  CheckCircleIcon,
} from "@/components/icons/hugeicons";

export function CartDrawer({
  open,
  onOpenChange,
  items = [],
  onUpdateQuantity,
  onRemoveItem,
}) {
  const freeShippingThreshold = 2999;
  const subtotal = items.reduce(
    (sum, item) => sum + (item.price || 3499) * (item.quantity || 1),
    0
  );
  const progressToFreeShipping = Math.min(
    100,
    Math.round((subtotal / freeShippingThreshold) * 100)
  );
  const amountRemaining = Math.max(0, freeShippingThreshold - subtotal);

  return (
    <Sheet open={open} onOpenChange={onOpenChange} side="right">
      <SheetHeader onClose={() => onOpenChange(false)}>
        <div className="flex items-center gap-2">
          <ShoppingBagIcon size={20} className="text-[#7040D8]" />
          <SheetTitle>Your Shopping Bag ({items.length})</SheetTitle>
        </div>
        <SheetDescription>
          Every luminaire is individually 3D-printed upon order.
        </SheetDescription>
      </SheetHeader>

      {/* Free Shipping Progress Meter in Rupees */}
      <div className="bg-[#FAF9F6] border-b border-[#F0EFEB] px-6 py-3.5">
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="font-medium text-[#111111] flex items-center gap-1.5">
            <TruckIcon size={14} className="text-[#7040D8]" />
            {amountRemaining > 0 ? (
              <>
                Add <span className="font-bold text-[#7040D8]">₹{amountRemaining.toLocaleString()}</span>{" "}
                more for free delivery
              </>
            ) : (
              <span className="font-bold text-[#2E7D32] flex items-center gap-1">
                <CheckCircleIcon size={14} />
                Unlocked: Free Carbon-Neutral Delivery!
              </span>
            )}
          </span>
          <span className="text-[11px] text-[#777777] font-semibold">
            {progressToFreeShipping}%
          </span>
        </div>
        <div className="h-1.5 w-full bg-[#E8E6E0] rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#7040D8] to-[#9B6DF0] rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressToFreeShipping}%` }}
          />
        </div>
      </div>

      <SheetContent>
        {items.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4 space-y-4">
            <div className="size-16 rounded-full bg-[#F2ECFD] text-[#7040D8] flex items-center justify-center">
              <ShoppingBagIcon size={28} />
            </div>
            <div className="space-y-1">
              <h4 className="text-base font-bold text-[#111111]">
                Your bag is currently empty
              </h4>
              <p className="text-xs text-[#777777] max-w-xs">
                Explore our collection of sculptural 3D-printed lamps made from
                sustainable cornstarch polymers.
              </p>
            </div>
            <button
              onClick={() => onOpenChange(false)}
              className="rounded-xl bg-[#111111] text-white text-xs font-semibold px-5 py-2.5 hover:bg-[#7040D8] transition-colors"
            >
              Explore Shop Collection
            </button>
          </div>
        ) : (
          <div className="space-y-4 divide-y divide-[#F2F1EC]">
            {items.map((item, index) => (
              <div key={`${item.id}-${index}`} className="pt-4 first:pt-0 flex gap-4">
                <div className="relative size-20 rounded-xl overflow-hidden bg-[#F5F4F0] border border-[#E8E6E0] shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex-1 text-left flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between">
                      <h4 className="text-sm font-bold text-[#111111]">
                        {item.name}
                      </h4>
                      <span className="text-xs font-bold text-[#111111]">
                        ₹{((item.price || 3499) * (item.quantity || 1)).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#777777]">
                      {item.category} • 2700K Warm Glow
                    </p>
                    <p className="text-[10px] text-[#7040D8] font-mono mt-0.5">
                      Model {item.modelCode}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center border border-[#E8E6E0] rounded-lg bg-[#FAF9F6]">
                      <button
                        onClick={() =>
                          onUpdateQuantity(
                            item.id,
                            Math.max(1, (item.quantity || 1) - 1)
                          )
                        }
                        className="p-1 text-[#666666] hover:text-black transition-colors"
                      >
                        <MinusIcon size={12} />
                      </button>
                      <span className="px-2 text-xs font-bold text-[#111111]">
                        {item.quantity || 1}
                      </span>
                      <button
                        onClick={() =>
                          onUpdateQuantity(item.id, (item.quantity || 1) + 1)
                        }
                        className="p-1 text-[#666666] hover:text-black transition-colors"
                      >
                        <PlusIcon size={12} />
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-[11px] text-[#999999] hover:text-[#DC2626] transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </SheetContent>

      {items.length > 0 && (
        <SheetFooter>
          <div className="w-full space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#666666]">
                <span>Estimated Subtotal (Mock)</span>
                <span className="font-semibold text-[#111111]">
                  ₹{subtotal.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-[#666666]">
                <span>Carbon-Neutral Delivery</span>
                <span className="font-semibold text-[#111111]">
                  {amountRemaining === 0 ? "FREE" : "₹199 (Standard)"}
                </span>
              </div>
              <div className="flex justify-between text-sm font-bold text-[#111111] pt-2 border-t border-[#E8E6E0]">
                <span>Total Due</span>
                <span>
                  ₹{(subtotal + (amountRemaining === 0 ? 0 : 199)).toLocaleString()} (Placeholder)
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                alert(
                  "Order checkout is a mock placeholder. In production, this proceeds to secure payment processing."
                );
              }}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#111111] hover:bg-[#7040D8] text-white py-3.5 text-xs font-semibold uppercase tracking-wider transition-colors shadow-md active:scale-98"
            >
              <span>Checkout Order (Mock)</span>
              <ArrowRightIcon size={16} />
            </button>

            <div className="flex items-center justify-center gap-2 text-[10px] text-[#888888] pt-1">
              <LeafIcon size={12} className="text-[#7040D8]" />
              <span>Zero-waste additive packaging • 2-Year Warranty</span>
            </div>
          </div>
        </SheetFooter>
      )}
    </Sheet>
  );
}
