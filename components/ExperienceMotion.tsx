"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window { THREE?: any; }
}

const THREE_CDN = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";

function loadThree(): Promise<any> {
  if (window.THREE) return Promise.resolve(window.THREE);
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>('script[data-pds-three="true"]');
    if (existing) {
      existing.addEventListener("load", () => window.THREE ? resolve(window.THREE) : reject(new Error("Three.js unavailable")), { once: true });
      existing.addEventListener("error", () => reject(new Error("Three.js failed to load")), { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = THREE_CDN;
    script.async = true;
    script.dataset.pdsThree = "true";
    script.onload = () => window.THREE ? resolve(window.THREE) : reject(new Error("Three.js unavailable"));
    script.onerror = () => reject(new Error("Three.js failed to load"));
    document.head.appendChild(script);
  });
}

export default function ExperienceMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".pds-page-root");
    const activityPage = !!root?.classList.contains("pds-activity-redesign");
    if (activityPage) {
      document.documentElement.classList.remove("pds-motion-ready");
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    let disposed = false;
    let renderer: any;
    let frame = 0;
    let observer: IntersectionObserver | undefined;
    let resizeHandler: (() => void) | undefined;
    let visibilityHandler: (() => void) | undefined;
    let sceneObjects: any[] = [];
    let canvas: HTMLCanvasElement | undefined;

    document.documentElement.classList.add("pds-motion-ready");

    if (root && !reduced && "IntersectionObserver" in window) {
      const targets = root.querySelectorAll<HTMLElement>(
        ".pds-journey-dark,.pds-journey-gallery,.pds-journey-plan,.pds-journey-related,.lux-home > section,.experience-page > section,.ex-content > section,.sec,.cta-band,.pds-journey-card,.pds-journey-photos figure,.tc,.why,.faq-item,.ex-detail,.ex-related-card,.lux-feature,.redesign-event-card,.dtour-card"
      );
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("pds-motion-in");
            observer?.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -36px 0px" });
      targets.forEach((el) => {
        el.classList.add("pds-motion-item");
        observer?.observe(el);
      });
    }

    const cardTargets = root?.querySelectorAll<HTMLElement>(
      ".pds-journey-card,.tc,.why,.faq-item,.ex-detail,.ex-related-card,.lux-feature,.redesign-event-card,.dtour-card"
    );
    const tiltHandlers: Array<[HTMLElement, (event: PointerEvent) => void, () => void]> = [];
    if (!coarse && !reduced && cardTargets) {
      cardTargets.forEach((card) => {
        const move = (event: PointerEvent) => {
          const rect = card.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          card.style.setProperty("--pds-tilt-x", (y * -3).toFixed(2) + "deg");
          card.style.setProperty("--pds-tilt-y", (x * 3).toFixed(2) + "deg");
          card.classList.add("pds-card-tilting");
        };
        const leave = () => {
          card.style.setProperty("--pds-tilt-x", "0deg");
          card.style.setProperty("--pds-tilt-y", "0deg");
          card.classList.remove("pds-card-tilting");
        };
        card.addEventListener("pointermove", move);
        card.addEventListener("pointerleave", leave);
        tiltHandlers.push([card, move, leave]);
      });
    }

    const startThree = async () => {
      try {
        const THREE = await loadThree();
        if (disposed) return;
        const host = document.createElement("div");
        host.className = "pds-three-stage";
        host.setAttribute("aria-hidden", "true");
        document.body.prepend(host);
        canvas = document.createElement("canvas");
        canvas.className = "pds-three-canvas";
        host.appendChild(canvas);

        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !coarse, powerPreference: "low-power" });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, coarse ? 1 : 1.5));
        renderer.setSize(window.innerWidth, window.innerHeight, false);
        renderer.setClearColor(0x000000, 0);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 120);
        camera.position.set(0, 1.4, 13);
        const ambient = new THREE.AmbientLight(0xf7dfb8, 1.25);
        scene.add(ambient);
        const key = new THREE.PointLight(0xd9ad6d, 1.4, 40);
        key.position.set(3, 5, 7);
        scene.add(key);

        const count = coarse ? 260 : 620;
        const positions = new Float32Array(count * 3);
        const sizes = new Float32Array(count);
        for (let i = 0; i < count; i++) {
          positions[i * 3] = (Math.random() - 0.5) * 30;
          positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
          positions[i * 3 + 2] = (Math.random() - 0.5) * 18 - 2;
          sizes[i] = 0.45 + Math.random() * 1.5;
        }
        const particleGeometry = new THREE.BufferGeometry();
        particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        particleGeometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
        const particleMaterial = new THREE.PointsMaterial({ color: 0xd6b47b, size: 0.045, transparent: true, opacity: 0.48, depthWrite: false, sizeAttenuation: true });
        const particles = new THREE.Points(particleGeometry, particleMaterial);
        scene.add(particles);
        sceneObjects.push(particles, particleGeometry, particleMaterial);

        const duneGeometry = new THREE.PlaneGeometry(42, 12, 48, 18);
        const vertices = duneGeometry.attributes.position;
        for (let i = 0; i < vertices.count; i++) {
          const x = vertices.getX(i);
          const y = vertices.getY(i);
          vertices.setZ(i, Math.sin(x * 0.22) * 0.45 + Math.cos(y * 0.5 + x * 0.08) * 0.16);
        }
        duneGeometry.computeVertexNormals();
        const duneMaterial = new THREE.MeshStandardMaterial({ color: 0x8b6038, roughness: 1, metalness: 0, transparent: true, opacity: 0.12, side: THREE.DoubleSide });
        const dune = new THREE.Mesh(duneGeometry, duneMaterial);
        dune.position.set(0, -6.8, -5);
        dune.rotation.x = -0.14;
        scene.add(dune);
        sceneObjects.push(dune, duneGeometry, duneMaterial);

        let active = !document.hidden;
        visibilityHandler = () => { active = !document.hidden; };
        document.addEventListener("visibilitychange", visibilityHandler);
        resizeHandler = () => {
          if (!renderer) return;
          camera.aspect = window.innerWidth / window.innerHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(window.innerWidth, window.innerHeight, false);
        };
        window.addEventListener("resize", resizeHandler, { passive: true });

        const clock = new THREE.Clock();
        const animate = () => {
          if (disposed) return;
          frame = window.requestAnimationFrame(animate);
          if (!active) return;
          const t = clock.getElapsedTime();
          particles.rotation.y = t * 0.008;
          particles.rotation.x = Math.sin(t * 0.12) * 0.025;
          dune.position.x = Math.sin(t * 0.08) * 0.22;
          renderer.render(scene, camera);
        };
        animate();
      } catch {
        // Content and CSS motion remain fully usable when WebGL/CDN is unavailable.
      }
    };

    if (!reduced) void startThree();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
      tiltHandlers.forEach(([card, move, leave]) => {
        card.removeEventListener("pointermove", move);
        card.removeEventListener("pointerleave", leave);
        card.style.removeProperty("--pds-tilt-x");
        card.style.removeProperty("--pds-tilt-y");
      });
      if (resizeHandler) window.removeEventListener("resize", resizeHandler);
      if (visibilityHandler) document.removeEventListener("visibilitychange", visibilityHandler);
      sceneObjects.forEach((item) => item?.dispose?.());
      renderer?.dispose?.();
      canvas?.parentElement?.remove();
      document.documentElement.classList.remove("pds-motion-ready");
    };
  }, [pathname]);

  return null;
}
