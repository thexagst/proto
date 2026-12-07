import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import { portfolioData } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: `${portfolioData.profile.name} — ${portfolioData.profile.role}`,
  description: portfolioData.profile.bio,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} dark h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="relative flex min-h-full flex-col overflow-x-clip bg-[#09080f] text-zinc-100"
      >
        <SmoothScroll />
        {/* Ambient violet-fuchsia spotlight & subtle dot grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[440px] overflow-hidden"
        >
          <div className="bg-ambient-grid absolute inset-0 opacity-45" />
          <div className="absolute -top-36 left-1/2 h-[340px] w-[660px] -translate-x-1/2 rounded-full bg-linear-to-r from-violet-600/22 via-fuchsia-500/16 to-teal-400/14 blur-3xl" />
        </div>

        <Navbar />
        <div className="flex-1">{children}</div>
      </body>
    </html>
  );
}
