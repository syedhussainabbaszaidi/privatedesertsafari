"use client";

import { MouseEvent, useEffect, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";

type ScriptItem = { src?: string; code?: string };
const BASE = "/privatedesertsafari";

export default function LegacyPage({ html, scripts }: { html: string; scripts: ScriptItem[] }) {
  const root = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  // Legacy HTML uses ordinary anchor tags. Route eligible same-site links
  // through the Next.js router so navigation does not reload the document.
  function handleInternalNavigation(event: MouseEvent<HTMLDivElement>) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
    ) return;

    const target = event.target;
    if (!(target instanceof Element)) return;
    const anchor = target.closest("a");
    if (!anchor || !root.current?.contains(anchor)) return;
    if (anchor.target && anchor.target.toLowerCase() !== "_self") return;
    if (anchor.hasAttribute("download")) return;

    const rawHref = anchor.getAttribute("href");
    if (!rawHref || rawHref.startsWith("#") || /^(mailto:|tel:|sms:|javascript:)/i.test(rawHref)) return;

    const destination = new URL(anchor.href, window.location.href);
    if (destination.origin !== window.location.origin) return;
    if (destination.pathname !== BASE && !destination.pathname.startsWith(BASE + "/")) return;

    event.preventDefault();
    const routePath = destination.pathname.slice(BASE.length) || "/";
    router.push(routePath + destination.search + destination.hash);
  }

  useEffect(() => {
    if (!root.current) return;
    const clean = (value: string) => value.replace(/\/$/, "") || "/";
    const current = clean(pathname);
    const anchors = Array.from(root.current.querySelectorAll<HTMLAnchorElement>(".site-h .dnav a, .drawer a.mlink, .drawer a.dtour-card, .site-h .mega a"));
    let nestedActive = false;
    anchors.forEach(anchor => {
      anchor.classList.remove("active");
      anchor.removeAttribute("aria-current");
      const href = anchor.getAttribute("href");
      if (!href || /^(mailto:|tel:|https?:|#|javascript:)/i.test(href)) return;
      try {
        const target = clean(new URL(href, window.location.href).pathname);
        if (target === current) {
          anchor.classList.add("active");
          anchor.setAttribute("aria-current", "page");
          if (anchor.closest(".mega")) nestedActive = true;
        }
      } catch {}
    });
    root.current.querySelectorAll(".site-h .hasmega").forEach(item => item.classList.toggle("is-active", nestedActive));
  }, [pathname, html]);

  useEffect(() => {
    let cancelled = false;
    const injected: HTMLScriptElement[] = [];
    async function run() {
      for (const item of scripts) {
        if (cancelled) return;
        const script = document.createElement("script");
        script.async = false;
        if (item.src) {
          script.src = item.src.startsWith("http") || item.src.startsWith("/") ? item.src : BASE + "/" + item.src.replace(/^\.\//, "");
          await new Promise<void>(resolve => {
            script.onload = () => resolve();
            script.onerror = () => resolve();
            document.body.appendChild(script);
          });
        } else {
          script.text = item.code || "";
          document.body.appendChild(script);
        }
        injected.push(script);
      }
      // Re-run legacy theme initializers after the page's scripts are ready.
      if (!cancelled) {
        document.dispatchEvent(new Event("DOMContentLoaded", { bubbles: true }));
      }
    }
    void run();
    return () => {
      cancelled = true;
      injected.forEach(script => script.remove());
    };
  }, [scripts]);

  return <div ref={root} className={`pds-page-root ${/^\/(evening-desert-safari|buggy-ride|quad-bike-ride|marina-cruise-dinner|tickets)\/?$/.test(pathname) ? "pds-activity-redesign pds-activity-" + pathname.split("/").filter(Boolean)[0] : ""}` } onClick={handleInternalNavigation} dangerouslySetInnerHTML={{ __html: html }} />;
}
