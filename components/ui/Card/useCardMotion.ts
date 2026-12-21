"use client";

import type { RefObject } from "react";
import { GSAP_EASE, GSAP_MEDIA, gsap, useGSAP } from "@/lib/gsap";

export type LuxuryCardVariant =
  | "default"
  | "featured"
  | "compact"
  | "horizontal"
  | "editorial";

/**
 * Reusable GSAP hover, focus, subtle 3D tilt (featured desktop), and
 * touch press-feedback hook for the Cinematic Luxury Card system.
 * - Pointer hover runs ONLY on `(hover: hover) and (pointer: fine)`
 * - Keyboard focus triggers the exact same visual refinement
 * - Touch devices receive crisp `0.98` press feedback with zero sticky hover
 * - Respects `prefers-reduced-motion` via `gsap.matchMedia`
 */
export function useCardHover(
  cardRef: RefObject<HTMLElement | null>,
  variant: LuxuryCardVariant
) {
  useGSAP(
    () => {
      const card = cardRef.current;
      if (!card) return;

      const img = card.querySelector<HTMLElement>("[data-card-img]");
      const scrim = card.querySelector<HTMLElement>("[data-card-scrim]");
      const border = card.querySelector<HTMLElement>("[data-card-border]");
      const accentLine = card.querySelector<HTMLElement>("[data-card-line]");
      const title = card.querySelector<HTMLElement>("[data-card-title]");
      const desc = card.querySelector<HTMLElement>("[data-card-desc]");
      const arrowBtn = card.querySelector<HTMLElement>("[data-card-arrow-btn]");
      const arrowIcon = card.querySelector<HTMLElement>("[data-card-arrow]");

      const mm = gsap.matchMedia();

      // Desktop pointer hover + keyboard focus
      mm.add(GSAP_MEDIA.pointerMotion, () => {
        const liftY = variant === "compact" ? -4 : -8;
        const imgScale = variant === "compact" ? 1.05 : 1.06;

        const activate = () => {
          gsap.to(card, {
            y: liftY,
            duration: 0.55,
            ease: GSAP_EASE.editorial,
            overwrite: "auto",
          });
          if (img) {
            gsap.to(img, {
              scale: imgScale,
              duration: 1.2,
              ease: GSAP_EASE.expo,
              overwrite: "auto",
            });
          }
          if (scrim) {
            gsap.to(scrim, {
              opacity: 1,
              duration: 0.5,
              ease: GSAP_EASE.editorial,
              overwrite: "auto",
            });
          }
          if (border) {
            gsap.to(border, {
              opacity: 1,
              duration: 0.45,
              ease: GSAP_EASE.editorial,
              overwrite: "auto",
            });
          }
          if (accentLine) {
            gsap.to(accentLine, {
              scaleX: 1,
              opacity: 1,
              duration: 0.5,
              ease: GSAP_EASE.expo,
              overwrite: "auto",
            });
          }
          if (title) {
            gsap.to(title, {
              y: -3,
              duration: 0.45,
              ease: GSAP_EASE.editorial,
              overwrite: "auto",
            });
          }
          if (desc) {
            gsap.to(desc, {
              opacity: 0.96,
              duration: 0.4,
              ease: GSAP_EASE.editorial,
              overwrite: "auto",
            });
          }
          if (arrowBtn) {
            gsap.to(arrowBtn, {
              scale: 1.05,
              duration: 0.4,
              ease: GSAP_EASE.editorial,
              overwrite: "auto",
            });
          }
          if (arrowIcon) {
            gsap.to(arrowIcon, {
              x: 4,
              duration: 0.35,
              ease: GSAP_EASE.editorial,
              overwrite: "auto",
            });
          }
        };

        const deactivate = () => {
          gsap.to(card, {
            y: 0,
            rotateX: 0,
            rotateY: 0,
            duration: 0.6,
            ease: GSAP_EASE.editorial,
            overwrite: "auto",
          });
          if (img) {
            gsap.to(img, {
              scale: 1,
              duration: 1.0,
              ease: GSAP_EASE.editorial,
              overwrite: "auto",
            });
          }
          if (scrim) {
            gsap.to(scrim, {
              opacity: 0.88,
              duration: 0.45,
              ease: GSAP_EASE.editorial,
              overwrite: "auto",
            });
          }
          if (border) {
            gsap.to(border, {
              opacity: 0,
              duration: 0.4,
              ease: GSAP_EASE.editorial,
              overwrite: "auto",
            });
          }
          if (accentLine) {
            gsap.to(accentLine, {
              scaleX: 0,
              opacity: 0,
              duration: 0.4,
              ease: GSAP_EASE.smooth,
              overwrite: "auto",
            });
          }
          if (title) {
            gsap.to(title, {
              y: 0,
              duration: 0.45,
              ease: GSAP_EASE.editorial,
              overwrite: "auto",
            });
          }
          if (desc) {
            gsap.to(desc, {
              opacity: 0.78,
              duration: 0.4,
              ease: GSAP_EASE.editorial,
              overwrite: "auto",
            });
          }
          if (arrowBtn) {
            gsap.to(arrowBtn, {
              scale: 1,
              duration: 0.35,
              ease: GSAP_EASE.editorial,
              overwrite: "auto",
            });
          }
          if (arrowIcon) {
            gsap.to(arrowIcon, {
              x: 0,
              duration: 0.35,
              ease: GSAP_EASE.editorial,
              overwrite: "auto",
            });
          }
        };

        // Tasteful max-4deg 3D tilt on featured desktop cards only
        const onMove = (e: PointerEvent) => {
          if (variant !== "featured") return;
          const rect = card.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          gsap.to(card, {
            rotateY: nx * 4,
            rotateX: ny * -4,
            transformPerspective: 1000,
            duration: 0.45,
            ease: GSAP_EASE.smooth,
            overwrite: "auto",
          });
        };

        card.addEventListener("pointerenter", activate);
        card.addEventListener("pointerleave", deactivate);
        card.addEventListener("focusin", activate);
        card.addEventListener("focusout", deactivate);
        if (variant === "featured") {
          card.addEventListener("pointermove", onMove);
        }

        return () => {
          card.removeEventListener("pointerenter", activate);
          card.removeEventListener("pointerleave", deactivate);
          card.removeEventListener("focusin", activate);
          card.removeEventListener("focusout", deactivate);
          if (variant === "featured") {
            card.removeEventListener("pointermove", onMove);
          }
        };
      });

      // Touch press feedback (no sticky hover on touch screens)
      mm.add(
        "(hover: none) and (prefers-reduced-motion: no-preference)",
        () => {
          const onDown = () => {
            gsap.to(card, {
              scale: 0.98,
              duration: 0.16,
              ease: GSAP_EASE.smooth,
              overwrite: "auto",
            });
          };
          const onUp = () => {
            gsap.to(card, {
              scale: 1,
              duration: 0.28,
              ease: GSAP_EASE.editorial,
              overwrite: "auto",
            });
          };
          card.addEventListener("pointerdown", onDown);
          card.addEventListener("pointerup", onUp);
          card.addEventListener("pointercancel", onUp);
          card.addEventListener("pointerleave", onUp);
          return () => {
            card.removeEventListener("pointerdown", onDown);
            card.removeEventListener("pointerup", onUp);
            card.removeEventListener("pointercancel", onUp);
            card.removeEventListener("pointerleave", onUp);
          };
        }
      );
    },
    { scope: cardRef, dependencies: [variant] }
  );
}
