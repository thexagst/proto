"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface FadeUpProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

interface PendingReveal {
  el: HTMLDivElement;
  delay: number;
  reveal: () => void;
}

let pendingQueue: PendingReveal[] = [];
let rafScheduled = false;

function scheduleReveal(item: PendingReveal) {
  pendingQueue.push(item);

  if (rafScheduled) return;
  rafScheduled = true;

  requestAnimationFrame(() => {
    const batch = pendingQueue.slice();
    pendingQueue = [];
    rafScheduled = false;

    batch.sort((a, b) => {
      const rectA = a.el.getBoundingClientRect();
      const rectB = b.el.getBoundingClientRect();
      if (Math.abs(rectA.top - rectB.top) > 12) {
        return rectA.top - rectB.top;
      }
      return rectA.left - rectB.left;
    });

    batch.forEach((entry, index) => {
      const totalDelay = entry.delay + index * 110;
      if (totalDelay === 0) {
        entry.reveal();
      } else {
        window.setTimeout(entry.reveal, totalDelay);
      }
    });
  });
}

export function FadeUp({ children, delay = 0, className = "" }: FadeUpProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let cancelled = false;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      const frame = requestAnimationFrame(() => {
        if (!cancelled) setVisible(true);
      });
      return () => {
        cancelled = true;
        cancelAnimationFrame(frame);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observer.unobserve(entry.target);
            scheduleReveal({
              el,
              delay,
              reveal: () => {
                if (!cancelled) setVisible(true);
              },
            });
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -48px 0px" }
    );

    observer.observe(el);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [delay]);

  return (
    <div
      ref={ref}
      suppressHydrationWarning
      className={`transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}
