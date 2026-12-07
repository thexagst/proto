"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const navItems = [
  { index: "01", label: "About", href: "/#about" },
  { index: "02", label: "Experience", href: "/#experience" },
  { index: "03", label: "Projects", href: "/#projects" },
  { index: "04", label: "Stack", href: "/#stack" },
  { index: "05", label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }

    function handleClickOutside(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  return (
    <>
      {/* Subtle ambient backdrop when mobile menu is open */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-[#06050a]/60 backdrop-blur-[3px] transition-opacity duration-300 ease-out sm:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <header
        ref={headerRef}
        className="sticky top-3 z-50 mx-auto w-full max-w-4xl px-5 sm:px-8"
      >
        <div className="relative">
          <div className="relative z-20 flex h-12 items-center justify-between gap-4 rounded-2xl border border-white/[0.1] bg-[#0e0b18]/50 px-4 shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl backdrop-saturate-150 sm:px-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-teal-300/35 to-transparent"
            />

            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="inline-flex min-w-0 items-center gap-2 font-mono text-xs leading-none font-medium tracking-tight text-zinc-100 transition-colors hover:text-teal-200"
            >
              <span className="h-1.5 w-1.5 shrink-0 -translate-y-[0.5px] rounded-full bg-linear-to-tr from-fuchsia-400 to-teal-300 shadow-[0_0_8px_rgba(45,212,191,0.8)]" />
              <span className="truncate leading-none">{portfolioData.profile.handle}</span>
            </Link>

            {/* Desktop navigation */}
            <nav aria-label="Primary Navigation" className="hidden items-center gap-5 sm:flex">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="shrink-0 text-xs text-zinc-300/90 transition-colors hover:text-fuchsia-300"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Morphing mobile menu button */}
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-nav-menu"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setOpen((prev) => !prev)}
              className="relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-zinc-200 transition-all duration-200 hover:border-fuchsia-400/40 hover:bg-white/[0.08] hover:text-white active:scale-95 sm:hidden cursor-pointer"
            >
              <Menu
                className={`absolute h-4 w-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  open
                    ? "rotate-90 scale-50 opacity-0"
                    : "rotate-0 scale-100 opacity-100"
                }`}
              />
              <X
                className={`absolute h-4 w-4 text-teal-200 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  open
                    ? "rotate-0 scale-100 opacity-100"
                    : "-rotate-90 scale-50 opacity-0"
                }`}
              />
            </button>
          </div>

          {/* Animated floating mobile dropdown (no layout shift) */}
          <nav
            id="mobile-nav-menu"
            aria-label="Mobile Navigation"
            aria-hidden={!open}
            className={`absolute inset-x-0 top-full z-20 mt-2.5 origin-top overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0e0b18]/92 p-2 shadow-[0_24px_48px_rgba(0,0,0,0.65)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:hidden ${
              open
                ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
                : "pointer-events-none -translate-y-2 scale-[0.97] opacity-0"
            }`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-fuchsia-400/35 to-transparent"
            />

            <div className="flex flex-col gap-0.5">
              {navItems.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  tabIndex={open ? 0 : -1}
                  onClick={() => setOpen(false)}
                  style={{ transitionDelay: open ? `${idx * 35}ms` : "0ms" }}
                  className={`group flex items-center justify-between rounded-xl px-3.5 py-2.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/[0.06] ${
                    open
                      ? "translate-y-0 opacity-100"
                      : "-translate-y-1 opacity-0"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-[10px] text-teal-300/75">
                      {item.index}
                    </span>
                    <span className="text-xs font-medium text-zinc-200 transition-colors group-hover:text-white">
                      {item.label}
                    </span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal-300" />
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
