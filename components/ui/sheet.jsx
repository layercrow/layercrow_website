"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { CloseIcon } from "@/components/icons/hugeicons";
import { cn } from "@/lib/utils";

export function Sheet({ open, onOpenChange, children, side = "right" }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && open) {
        onOpenChange?.(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange]);

  if (!mounted) return null;

  const slideVariants = {
    right: { initial: { x: "100%" }, animate: { x: 0 }, exit: { x: "100%" } },
    left: { initial: { x: "-100%" }, animate: { x: 0 }, exit: { x: "-100%" } },
  };

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => onOpenChange?.(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
          />
          <div
            className={cn(
              "fixed inset-y-0 flex max-w-full z-20 pointer-events-none",
              side === "right" ? "right-0 pl-0 sm:pl-10" : "left-0 pr-0 sm:pr-10"
            )}
          >
            <motion.div
              initial={slideVariants[side].initial}
              animate={slideVariants[side].animate}
              exit={slideVariants[side].exit}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="w-full sm:w-[420px] max-w-full bg-white shadow-2xl flex flex-col justify-between pointer-events-auto h-full"
            >
              {children}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export function SheetHeader({ className, children, onClose, ...props }) {
  return (
    <div
      className={cn(
        "flex items-center justify-between border-b border-[#F0EFEB] px-6 py-5",
        className
      )}
      {...props}
    >
      <div className="space-y-1">{children}</div>
      {onClose && (
        <button
          onClick={onClose}
          className="flex size-9 items-center justify-center rounded-full bg-[#FAF9F6] text-[#666666] hover:bg-[#F2ECFD] hover:text-[#7040D8] transition-colors border border-[#EAEAE7]"
          aria-label="Close sheet"
        >
          <CloseIcon size={18} />
        </button>
      )}
    </div>
  );
}

export function SheetTitle({ className, ...props }) {
  return (
    <h3
      className={cn("text-lg font-bold tracking-tight text-[#111111]", className)}
      {...props}
    />
  );
}

export function SheetDescription({ className, ...props }) {
  return (
    <p
      className={cn("text-xs text-[#777777]", className)}
      {...props}
    />
  );
}

export function SheetContent({ className, ...props }) {
  return (
    <div
      className={cn("flex-1 overflow-y-auto px-6 py-4", className)}
      {...props}
    />
  );
}

export function SheetFooter({ className, ...props }) {
  return (
    <div
      className={cn("border-t border-[#F0EFEB] p-6 bg-[#FAF9F6]", className)}
      {...props}
    />
  );
}
