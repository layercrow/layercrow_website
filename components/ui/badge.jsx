import React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium tracking-wide transition-colors select-none",
  {
    variants: {
      variant: {
        default:
          "bg-[#111111] text-white hover:bg-black",
        secondary:
          "bg-[#F4F3EE] text-[#444444] border border-[#E8E6E0]",
        purple:
          "bg-[#F2ECFD] text-[#7040D8] border border-[#E1D4F9]",
        outline:
          "border border-[#E0DED7] text-[#555555] bg-transparent",
        glow:
          "bg-white/80 backdrop-blur-md text-[#111111] border border-white/40 shadow-sm",
      },
      size: {
        sm: "text-[10px] px-2 py-0.5 uppercase tracking-wider",
        default: "text-xs px-2.5 py-1",
        lg: "text-sm px-3 py-1.5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export function Badge({ className, variant, size, ...props }) {
  return (
    <div className={cn(badgeVariants({ variant, size }), className)} {...props} />
  );
}

export { badgeVariants };
