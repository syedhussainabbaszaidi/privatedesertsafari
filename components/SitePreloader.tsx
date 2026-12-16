"use client";

import { useEffect, useState } from "react";

export default function SitePreloader() {
  const [state, setState] = useState<"show" | "hide" | "gone">("show");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setState("gone");
      return;
    }

    let finishTimer: ReturnType<typeof setTimeout> | undefined;
    let removeTimer: ReturnType<typeof setTimeout> | undefined;
    const finish = () => {
      if (finishTimer) return;
      finishTimer = setTimeout(() => {
        setState("hide");
        removeTimer = setTimeout(() => setState("gone"), 550);
      }, 550);
    };

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    const safetyTimer = setTimeout(finish, 3500);

    return () => {
      window.removeEventListener("load", finish);
      clearTimeout(finishTimer);
      clearTimeout(removeTimer);
      clearTimeout(safetyTimer);
    };
  }, []);

  if (state === "gone") return null;

  return (
    <div className={`site-preloader-ui ${state === "hide" ? "is-hidden" : ""}`} role="status" aria-label="Loading Private Desert Safari" aria-live="polite">
      <div className="sp-loader-sun" aria-hidden="true"><span /></div>
      <div className="pds-loader-wordmark"><strong>PRIVATE</strong><span>DESERT SAFARI</span><small>privatedesertsafari.ae</small></div>
      <div className="site-preloader-caption">DUBAI DESERT SAFARI EXPERIENCES</div>
      <div className="site-preloader-track" aria-hidden="true"><span /></div>
    </div>
  );
}
