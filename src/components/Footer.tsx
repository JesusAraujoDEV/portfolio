"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import { useT } from "@/components/LocaleProvider";
import { staggerContainer, staggerItem } from "@/lib/motion";

const navContainer = staggerContainer(0.06, 0.2);
const navItem = staggerItem;

const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jesusaraujodev/" },
  { label: "Letterboxd", href: "https://letterboxd.com/JesuCritico/" },
  {
    label: "Spotify",
    href: "https://open.spotify.com/user/gmcxo67nwrjpi5g9iecw55wiy",
  },
  { label: "GitHub", href: "https://github.com/JesusAraujoDEV" },
  { label: "Email", href: "mailto:jesusaraujodev@gmail.com" },
];

export default function Footer() {
  const t = useT();

  return (
    <footer id="contact" className="border-t-2 border-foreground px-6 py-16 md:px-12">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-muted">
              {t.footer.eyebrow}
            </span>
            <h2 className="mt-4 max-w-lg text-5xl font-bold uppercase leading-[0.9] tracking-[-0.03em] break-words md:text-6xl">
              {t.footer.heading}
            </h2>
            <a
              href="mailto:jesusaraujodev@gmail.com"
              data-cursor={t.cursor.write}
              className="mt-4 inline-block text-accent underline decoration-accent/40 underline-offset-4 transition hover:decoration-accent"
            >
              jesusaraujodev@gmail.com
            </a>
          </div>

          <motion.nav
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-40px" }}
            variants={navContainer}
            className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-widest text-muted"
          >
            {links.map((link) => (
              <motion.a
                key={link.label}
                variants={navItem}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-foreground"
              >
                {link.label}
              </motion.a>
            ))}
          </motion.nav>
        </Reveal>

        <p className="mt-16 font-mono text-[11px] text-muted">
          © {new Date().getFullYear()} Jesús Araujo — Valencia, Venezuela.
        </p>
      </div>
    </footer>
  );
}
