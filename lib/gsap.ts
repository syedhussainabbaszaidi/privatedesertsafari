"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

let registered = false;

export function ensureGsapRegistered() {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger, useGSAP);
    registered = true;
  }
}

ensureGsapRegistered();

/** Shared premium motion tokens across all GSAP timelines & tweens. */
export const GSAP_EASE = {
  editorial: "power3.out",
  expo: "expo.out",
  smooth: "power2.out",
  inOut: "power2.inOut",
} as const;

export const GSAP_DURATION = {
  fast: 0.4,
  base: 0.75,
  slow: 1.05,
} as const;

export const GSAP_MEDIA = {
  motion: "(prefers-reduced-motion: no-preference)",
  pointerMotion:
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
} as const;

export { gsap, ScrollTrigger, useGSAP };
