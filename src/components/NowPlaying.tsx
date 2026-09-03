"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import PaperPhoto from "@/components/PaperPhoto";
import { useT } from "@/components/LocaleProvider";
import { DURATION, EASE } from "@/lib/motion";

const songs = ["drivers license", "good 4 u", "vampire", "deja vu", "obsessed"];

export default function NowPlaying() {
  const t = useT();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  // Same "pull apart" exit as AboutStage, mirrored direction (photo right,
  // copy left this time) so it doesn't read as a copy-paste of that section.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["center center", "end start"] });
  const photoX = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const photoOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const copyX = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div ref={ref} className="mt-24 grid gap-8 overflow-x-clip border-t-2 border-foreground/40 pt-16 md:grid-cols-[280px_1fr] md:items-center md:gap-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: DURATION.entrance, ease: EASE }}
        className="mx-auto w-48 md:mx-0 md:w-full"
      >
        <motion.div style={reduce ? undefined : { x: photoX, opacity: photoOpacity }} className="will-change-transform">
          <PaperPhoto src="/images/olivia-rodrigo-v2.png" alt="Olivia Rodrigo" rotate={-4} />
        </motion.div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: DURATION.entrance, delay: 0.08, ease: EASE }}
        className="min-w-0"
      >
        <motion.div style={reduce ? undefined : { x: copyX, opacity: copyOpacity }} className="will-change-transform">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-muted">
            {t.nowPlaying.eyebrow}
          </span>
          <h3 className="mt-3 text-5xl font-bold uppercase leading-[0.9] tracking-[-0.03em] md:text-7xl">Olivia Rodrigo</h3>
          <p className="mt-3 max-w-xl text-foreground/80">{t.nowPlaying.blurb}</p>
          <div className="mt-6 min-w-0 overflow-hidden border-y-2 border-foreground/40 py-2">
            <p className="animate-marquee whitespace-nowrap font-mono text-xs uppercase tracking-widest text-accent">
              {songs.concat(songs).map((song, i) => (
                <span key={i} className="mx-4">
                  ♪ {song}
                </span>
              ))}
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
