"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

let activeLenis: Lenis | null = null;

function fallbackSmoothScroll(targetY: number, duration = 650) {
  const startY = window.scrollY;
  const diff = targetY - startY;
  const startTime = performance.now();

  function easeOutCubic(t: number) {
    return 1 - Math.pow(1 - t, 3);
  }

  function step(now: number) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    window.scrollTo(0, startY + diff * easeOutCubic(progress));
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

export function smoothScrollTo(target: string | number) {
  if (typeof target === "number") {
    if (activeLenis) {
      activeLenis.scrollTo(target, { duration: 1.0 });
    } else {
      fallbackSmoothScroll(target);
    }
    return;
  }

  const element = document.querySelector(target) as HTMLElement | null;
  if (!element) return;

  if (activeLenis) {
    activeLenis.scrollTo(element, {
      offset: -28,
      duration: 1.0,
    });
  } else {
    const top = element.getBoundingClientRect().top + window.scrollY - 28;
    fallbackSmoothScroll(Math.max(0, top));
  }
}

export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      autoRaf: true,
    });

    activeLenis = lenis;

    function handleAnchorClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref) return;

      if (rawHref === "/" && window.location.pathname === "/") {
        event.preventDefault();
        window.history.pushState(null, "", "/");
        smoothScrollTo(0);
        return;
      }

      const hashIndex = rawHref.indexOf("#");
      if (hashIndex === -1) return;

      const basePath = rawHref.slice(0, hashIndex);
      const hash = rawHref.slice(hashIndex);
      if (!hash || hash === "#") return;

      const isSamePage =
        basePath === "" || basePath === window.location.pathname;
      if (!isSamePage) return;

      const section = document.querySelector(hash);
      if (!section) return;

      event.preventDefault();
      window.history.pushState(null, "", hash);
      smoothScrollTo(hash);
    }

    document.addEventListener("click", handleAnchorClick, true);

    return () => {
      document.removeEventListener("click", handleAnchorClick, true);
      if (activeLenis === lenis) {
        activeLenis = null;
      }
      lenis.destroy();
    };
  }, [pathname]);

  return null;
}
