"use client";

import { motion } from "framer-motion";
import React from "react";

/**
 * React Bits - BlurText
 * Smooth text animation with blur and vertical slide-in
 */
export function BlurText({
  text = "",
  delay = 50,
  animateBy = "words", // 'words' | 'letters'
  direction = "top", // 'top' | 'bottom'
  threshold = 0.1,
  className = "",
  onAnimationComplete,
}) {
  const elements = animateBy === "words" ? text.split(" ") : text.split("");

  const defaultFrom =
    direction === "top"
      ? { filter: "blur(10px)", opacity: 0, transform: "translate3d(0, -20px, 0)" }
      : { filter: "blur(10px)", opacity: 0, transform: "translate3d(0, 20px, 0)" };

  const defaultTo = {
    filter: "blur(0px)",
    opacity: 1,
    transform: "translate3d(0, 0, 0)",
  };

  return (
    <span className={`inline-flex flex-wrap ${className}`}>
      {elements.map((segment, index) => (
        <motion.span
          key={index}
          initial={defaultFrom}
          whileInView={defaultTo}
          viewport={{ once: true, amount: threshold }}
          transition={{
            duration: 0.7,
            delay: (index * delay) / 1000,
            ease: [0.25, 0.1, 0.25, 1],
          }}
          onAnimationComplete={
            index === elements.length - 1 ? onAnimationComplete : undefined
          }
          className="inline-block whitespace-pre"
        >
          {segment}
          {animateBy === "words" && index < elements.length - 1 && "\u00A0"}
        </motion.span>
      ))}
    </span>
  );
}
