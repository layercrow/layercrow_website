"use client";

import React from "react";

/**
 * React Bits - ShinyText
 * Elegant moving light shimmer across text
 */
export function ShinyText({
  text = "",
  disabled = false,
  speed = 4,
  className = "",
  children,
}) {
  const content = children || text;

  return (
    <span
      className={`inline-block bg-clip-text text-transparent ${
        disabled
          ? "text-inherit"
          : "bg-gradient-to-r from-neutral-900 via-[#7040D8] to-neutral-900 animate-shimmer"
      } ${className}`}
      style={{
        animationDuration: `${speed}s`,
      }}
    >
      {content}
    </span>
  );
}
