"use client";

import { motion } from "framer-motion";
import React, { useRef, useState } from "react";

/**
 * React Bits - Magnet
 * Gentle magnetic attraction towards cursor on hover
 */
export function Magnet({
  children,
  padding = 40,
  disabled = false,
  magnetStrength = 0.25,
  activeTransition = "transform 0.2s cubic-bezier(0.25, 1, 0.5, 1)",
  inactiveTransition = "transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)",
  className = "",
  ...props
}) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const magnetRef = useRef(null);

  const handleMouseMove = (e) => {
    if (disabled || !magnetRef.current) return;

    const { left, top, width, height } = magnetRef.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;

    if (
      Math.abs(distanceX) < width / 2 + padding &&
      Math.abs(distanceY) < height / 2 + padding
    ) {
      setPosition({ x: distanceX * magnetStrength, y: distanceY * magnetStrength });
    } else {
      setPosition({ x: 0, y: 0 });
    }
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={magnetRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 350, damping: 25, mass: 0.5 }}
      className={`inline-block ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
