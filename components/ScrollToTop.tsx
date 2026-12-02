"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import type { MouseEvent } from "react";
import { ChevronUpIcon } from "@/lib/icons";

type ScrollToTopProps = {
  href?: string;
  label?: string;
};

export function ScrollToTop({ href = "#home", label = "Scroll to top" }: ScrollToTopProps) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const pathLength = useSpring(scrollYProgress, { stiffness: 160, damping: 26, mass: 0.3 });

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      aria-label={label}
      title={label}
      className="group relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-full bg-[#6b1b35] text-[#f3d4aa] shadow-[0_8px_22px_-8px_rgba(0,0,0,0.55)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#c0925f] hover:text-[#561529] hover:shadow-[0_12px_26px_-8px_rgba(192,146,95,0.5)] active:scale-95"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.28),transparent)] transition-transform duration-700 ease-out group-hover:translate-x-full"
      />

      <svg className="pointer-events-none absolute inset-0 size-full -rotate-90" viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r="20" fill="none" stroke="rgba(192,146,95,0.35)" strokeWidth="1.75" />
        <motion.circle
          cx="22"
          cy="22"
          r="20"
          fill="none"
          stroke="#e6be8a"
          strokeWidth="2.2"
          strokeLinecap="round"
          style={reduce ? undefined : { pathLength }}
        />
      </svg>

      <span className="relative z-10 flex size-5 items-center justify-center overflow-hidden">
        <ChevronUpIcon
          size={18}
          strokeWidth={2.4}
          className="transition-transform duration-300 ease-out group-hover:-translate-y-6"
        />
        <ChevronUpIcon
          size={18}
          strokeWidth={2.4}
          className="absolute translate-y-6 transition-transform duration-300 ease-out group-hover:translate-y-0"
        />
      </span>
    </a>
  );
}
