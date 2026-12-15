"use client";

import { useEffect, useState } from "react";

export default function SitePreloader() {
  const [state, setState] = useState<"show" | "hide" | "gone">("show");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setState("gone");
      return;
    }

    let finishTimer: ReturnType<typeof setTimeout> | undefined;
    let removeTimer: ReturnType<typeof setTimeout> | undefined;
    const finish = () => {
      if (finishTimer) return;
      finishTimer = setTimeout(() => {
        setState("hide");
        removeTimer = setTimeout(() => setState("gone"), 700);
      }, 250);
    };

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    const safetyTimer = setTimeout(finish, 4500);

    return () => {
      window.removeEventListener("load", finish);
      clearTimeout(finishTimer);
      clearTimeout(removeTimer);
      clearTimeout(safetyTimer);
    };
  }, []);

  if (state === "gone") return null;

  return (
    <div className={`site-preloader-ui ${state === "hide" ? "is-hidden" : ""}`} role="status" aria-label="Loading Smart Point Tourism" aria-live="polite">
      <div className="site-preloader-mark" aria-hidden="true"><span /></div>
      <div className="site-preloader-name">SMART POINT <b>TOURISM</b></div>
      <div className="site-preloader-caption">DISCOVER THE UAE</div>
      <div className="site-preloader-track" aria-hidden="true"><span /></div>
    </div>
  );
}
