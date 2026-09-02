"use client";

import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";

/**
 * ShipJourney — the site's signature interaction.
 *
 * A fixed ocean band sits along the bottom of the viewport (a persistent
 * "sea level"): a coral-to-teal water wash plus three parallax wave layers.
 * A detailed tall ship sails horizontally across that band from the left
 * shore to the right as the reader scrolls the page vertically — scroll
 * progress (0→1) maps to the ship's X. The ship also bobs and tilts on the
 * swell via a transform-only keyframe loop, so it reads as a real voyage
 * rather than a static icon.
 *
 * The band is anchored to the bottom of the screen and fades to transparent
 * at its top edge, so page content scrolls cleanly above the waterline and
 * stays readable. Island artwork (see IslandStop) is anchored per section and
 * rises into this same band, so the ship visibly "arrives" at each island.
 *
 * Everything animates only transform/opacity to stay on the compositor at
 * 60fps. Under `prefers-reduced-motion` the ship parks mid-voyage and the
 * swell stops.
 */
export default function ShipJourney() {
  const reduce = useReducedMotion();

  // Track the whole document's scroll: 0 at the top, 1 at the bottom.
  const { scrollYProgress } = useScroll();

  // Smooth the raw progress so the ship glides instead of snapping to every
  // wheel tick.
  const smooth = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
    mass: 0.4,
  });

  // Sail from just off the left edge to near the right edge. vw-based so it
  // scales with the viewport; the fixed parent clips any bleed (no overflow).
  const shipX = useTransform(smooth, [0, 1], ["1vw", "74vw"]);
  // Slow pitch that tracks progress, layered under the fast bob keyframes.
  const shipLean = useTransform(smooth, [0, 0.5, 1], [-2, 1.5, -1]);
  // Wave layers drift horizontally for parallax depth as you scroll.
  const foamShift = useTransform(smooth, [0, 1], [0, -90]);
  const midShift = useTransform(smooth, [0, 1], [0, -45]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 bottom-0 -z-10 h-[42vh] min-h-[280px] overflow-hidden"
    >
      {/* Water wash — a warm coral glow at the horizon melting into vivid
          deep-ocean teal below. */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#f6a06b] via-[#1f8aa0] to-[#0b3f57]" />

      {/* Sun-glitter reflection column shimmering on the water toward the
          ship's destination. */}
      <div className="absolute right-[16%] top-0 h-full w-20 -translate-x-1/2 bg-gradient-to-b from-[#ffe6a8]/55 via-[#ffd27a]/20 to-transparent blur-md" />

      {/* The sailing ship. It rides on the horizon line near the top of the
          band and moves horizontally with scroll. Outer motion.div owns the
          scroll-linked X + lean; the inner one owns the perpetual bob so the
          two transforms never fight. */}
      <motion.div
        style={{ x: shipX, rotate: reduce ? 0 : shipLean }}
        className="absolute top-2 left-0 w-[34vw] max-w-[360px] min-w-[190px] will-change-transform"
      >
        <motion.div
          animate={
            reduce
              ? undefined
              : { y: [0, -9, 0, -5, 0], rotate: [0, 1.4, 0, -1.4, 0] }
          }
          transition={
            reduce
              ? undefined
              : { duration: 6, repeat: Infinity, ease: "easeInOut" }
          }
          className="will-change-transform"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/ship.svg"
            alt=""
            className="h-auto w-full select-none drop-shadow-[0_16px_16px_rgba(3,22,38,0.45)]"
            draggable={false}
          />
        </motion.div>
      </motion.div>

      {/* --- Parallax ocean layers, back to front --- */}
      <motion.div
        style={{ x: reduce ? 0 : midShift }}
        className="absolute inset-x-[-12%] top-[34%] text-[#12708a] will-change-transform"
      >
        <WaveBand className="h-20 opacity-90 md:h-24" />
      </motion.div>

      <motion.div
        style={{ x: reduce ? 0 : midShift }}
        className="absolute inset-x-[-12%] top-[52%] text-[#0d5e78] will-change-transform"
      >
        <WaveBand className="h-24 md:h-32" />
      </motion.div>

      <motion.div
        style={{ x: reduce ? 0 : foamShift }}
        className="absolute inset-x-[-16%] bottom-0 text-[#0b4a63] will-change-transform"
      >
        <WaveBand className="h-28 md:h-40" />
      </motion.div>

      {/* Feather the top edge of the band into the page background so content
          above the waterline stays clean. */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-background to-transparent" />
    </div>
  );
}

/**
 * A single tileable wave band, rendered twice side by side so the horizontal
 * parallax drift never exposes an edge. `currentColor` lets each layer pick
 * its own teal from the parent's text color.
 */
function WaveBand({ className }: { className?: string }) {
  return (
    <div className={`flex w-[130%] ${className ?? ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/wave.svg"
        alt=""
        className="h-full w-1/2 shrink-0"
        style={{ objectFit: "fill" }}
        draggable={false}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/wave.svg"
        alt=""
        className="h-full w-1/2 shrink-0"
        style={{ objectFit: "fill" }}
        draggable={false}
      />
    </div>
  );
}
