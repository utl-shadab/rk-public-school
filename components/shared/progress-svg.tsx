"use client";

import { motion } from "framer-motion";

/**
 * ProgressSvg component renders a premium, animated SVG for the "Celebrate Progress" block.
 * Uses a graduation theme with rising elements to represent growth.
 */
export function ProgressSvg() {
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[2rem] bg-gradient-to-br from-[var(--brand)] to-[var(--brand-strong)] p-8 shadow-2xl">
      <svg
        viewBox="0 0 300 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
      >
        {/* Background Grid */}
        <path
          d="M0 180H400M0 140H400M0 100H400M0 60H400M0 20H400"
          stroke="white"
          strokeOpacity="0.1"
          strokeWidth="1"
        />
        <path
          d="M40 0V220M120 0V220M200 0V220M280 0V220M360 0V220"
          stroke="white"
          strokeOpacity="0.1"
          strokeWidth="1"
        />

        {/* Rising Chart Line */}
        <motion.path
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
          d="M40 180C100 160 140 80 200 100C260 120 300 40 360 30"
          stroke="#fff"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="8 8"
        />

        {/* Growth Blocks */}
        {[
          { x: 60, h: 40, delay: 0.2 },
          { x: 140, h: 80, delay: 0.4 },
          { x: 220, h: 120, delay: 0.6 },
          { x: 300, h: 160, delay: 0.8 },
        ].map((bar, i) => (
          <motion.rect
            key={i}
            x={bar.x}
            y={180 - bar.h}
            width="40"
            height={bar.h}
            rx="8"
            fill="white"
            fillOpacity={0.1 + i * 0.1}
            initial={{ height: 0, y: 180 }}
            animate={{ height: bar.h, y: 180 - bar.h }}
            transition={{ delay: bar.delay, duration: 1, ease: "easeOut" }}
          />
        ))}

        {/* Floating Icons */}
        <motion.g
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Graduation Cap */}
          <path
            d="M360 30L330 45L360 60L390 45L360 30Z"
            fill="white"
          />
          <path
            d="M340 50V60C340 60 350 65 360 65C370 65 380 60 380 60V50"
            fill="white"
            fillOpacity="0.8"
          />
        </motion.g>

        {/* Star Sparkles */}
        {[
          { x: 100, y: 40, s: 1.5 },
          { x: 280, y: 80, s: 1 },
          { x: 350, y: 120, s: 1.2 }
        ].map((star, i) => (
          <motion.circle
            key={i}
            cx={star.x}
            cy={star.y}
            r={2 * star.s}
            fill="white"
            animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: 2 + i, repeat: Infinity }}
          />
        ))}
      </svg>

      {/* Overlay Glow */}
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--brand-strong)]/20 to-transparent pointer-events-none" />
    </div>
  );
}
