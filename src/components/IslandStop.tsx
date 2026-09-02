"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

type Variant = 1 | 2 | 3 | 4;

/**
 * IslandStop — a piece of real island artwork anchored to a section, sitting
 * low so it overlaps the fixed ocean band from <ShipJourney>. As the section
 * scrolls up through the viewport the island rises and fades in, so it reads
 * as land coming into view on the voyage — the point the sailing ship
 * "arrives" at. Each variant is a distinct illustrated island.
 *
 * Positioned absolutely at the bottom of a `relative` section, pointer-events
 * off, and transform/opacity only. The horizontal alignment nudges the island
 * toward the side of the band the ship is nearing at that scroll depth, so the
 * arrival lands where the ship is.
 */
export default function IslandStop({
  variant,
  align = "center",
  className,
}: {
  variant: Variant;
  align?: "left" | "center" | "right";
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Rise from below the fold into place, then drift on out the top as the
  // section leaves — a gentle pass-by rather than a static prop.
  const y = useTransform(scrollYProgress, [0, 0.45, 1], [90, 0, -70]);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.75, 1],
    [0, 1, 1, 0.15],
  );

  const alignClass =
    align === "left"
      ? "justify-start pl-[4vw]"
      : align === "right"
        ? "justify-end pr-[4vw]"
        : "justify-center";

  return (
    <div
      aria-hidden
      ref={ref}
      className={`pointer-events-none absolute inset-x-0 bottom-0 flex ${alignClass} ${className ?? ""}`}
    >
      <motion.img
        src={`/images/island-${variant}.svg`}
        alt=""
        draggable={false}
        style={reduce ? { opacity: 0.9 } : { y, opacity }}
        className="h-auto w-[70vw] max-w-[520px] min-w-[260px] select-none drop-shadow-[0_18px_20px_rgba(3,22,38,0.35)] will-change-transform"
      />
    </div>
  );
}
