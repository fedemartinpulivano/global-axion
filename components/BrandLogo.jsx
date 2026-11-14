"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

const WORDMARK_START = "polygon(0 0, 13% 0, 0 82%, 0 82%)";
const WORDMARK_END = "polygon(0 0, 114% 0, 100% 82%, 0 82%)";
const TAGLINE = "inset(81% 0 0)";
const EASE_OUT = [0.22, 1, 0.36, 1];
const LOOP_DURATION = 4.8;
const LOOP_DELAY = 0.68;

function LogoImage({ src }) {
  return (
    <img
      src={src}
      alt=""
      width={650}
      height={203}
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

export default function BrandLogo({ className = "", animated = false, tone = "dark" }) {
  const reducedMotion = usePrefersReducedMotion();
  const shouldAnimate = animated && !reducedMotion;
  const src = tone === "light" ? "/global-axion-claro.webp" : "/global-axion-oscuro.webp";

  return (
    <Link
      href="/"
      aria-label="Global Axion, inicio"
      className={`relative block aspect-[3.2] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange ${className}`}
    >
      <motion.span
        className="brand-logo-loop absolute inset-0 isolate overflow-hidden rounded-[inherit]"
        initial={{ y: 0 }}
        animate={{ y: shouldAnimate ? [0, -3, 0, 3, 0] : 0 }}
        transition={shouldAnimate ? {
          delay: LOOP_DELAY,
          duration: LOOP_DURATION,
          ease: "easeInOut",
          repeat: Infinity,
        } : { duration: 0 }}
      >
        <motion.span
          className="brand-logo-wordmark absolute inset-0"
          initial={shouldAnimate ? { clipPath: WORDMARK_START } : false}
          animate={{ clipPath: WORDMARK_END }}
          transition={{ duration: shouldAnimate ? LOOP_DELAY : 0, ease: EASE_OUT }}
        >
          <LogoImage src={src} />
        </motion.span>
        <motion.span
          className="brand-logo-tagline absolute inset-0"
          style={{ clipPath: TAGLINE }}
          initial={shouldAnimate ? { opacity: 0, y: 3 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldAnimate ? 0.32 : 0, delay: shouldAnimate ? 0.31 : 0, ease: EASE_OUT }}
        >
          <LogoImage src={src} />
        </motion.span>
        {shouldAnimate && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ maskImage: `url(${src})`, maskSize: "100% 100%" }}
          >
            <motion.span
              className="brand-logo-shine absolute inset-y-0 left-0 w-[32%]"
              style={{
                backgroundImage: "linear-gradient(112deg, transparent 24%, rgba(255,255,255,.45) 50%, transparent 76%)",
              }}
              initial={{ x: "-145%" }}
              animate={{ x: ["-145%", "-145%", "380%", "380%"] }}
              transition={{
                delay: LOOP_DELAY,
                duration: LOOP_DURATION,
                ease: "linear",
                times: [0, 0.14, 0.66, 1],
                repeat: Infinity,
              }}
            />
          </span>
        )}
      </motion.span>
    </Link>
  );
}
