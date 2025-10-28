"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Navbar from "@/components/navbar/Navbar";
import HeroDesign from "@/components/market/HeroDesign";
import Card from "@/components/market/Card";
import TopSelection from "@/components/market/TopSelection";
import CardGrid from "@/components/market/CardGrid";

// NOTE: `revalidate` removed — this file is a Client Component (contains "use client").
// Route segment config `revalidate` conflicts with `nextConfig.cacheComponents` when exported from a client file.
// If you want ISR, export `revalidate` from a Server Component (e.g. app/page.server.tsx) or configure caching in next.config.js.

type Option = { label: string; pct: number };
type IframeProp = { src: string; title?: string };
type Card = {
  id: number;
  title: string;
  options?: Option[];
  volume?: string;
  iframe?: IframeProp;
  live?: boolean;
};

const sampleCards: Card[] = [
  {
    id: 1,
    title: "When will the Government shutdown end?",
    options: [
      { label: "October 31-November 3", pct: 9 },
      { label: "November 4-7", pct: 17 },
    ],
    volume: "$3m",
  },
  {
    id: 2,
    title: "New York City Mayoral Election",
    options: [
      { label: "Zohran Mamdani", pct: 95 },
      { label: "Andrew Cuomo", pct: 4 },
    ],
    volume: "$292m",
  },
  {
    id: 3,
    title: "US x Venezuela military engagement by...?",
    options: [
      { label: "October 27", pct: 1 },
      { label: "October 31", pct: 8 },
    ],
    volume: "$7m",
  },
  {
    id: 99,
    title: "Market explainer video preview",
    iframe: {
      src: "https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0",
      title: "Explainer video",
    },
    options: [
      { label: "Useful", pct: 74 },
      { label: "Not Useful", pct: 26 },
    ],
    volume: "$120k",
  },
];

function useDebouncedValue<T>(value: T, delay = 150): T {
  const [v, setV] = useState<T>(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return v;
}

interface LazyIframeProps {
  src: string;
  title?: string;
  className?: string;
  placeholder?: React.ReactNode | null;
}

/** LazyIframe - only creates iframe src when visible. */
function LazyIframe({
  src,
  title = "iframe",
  className = "w-full aspect-video rounded-md",
  placeholder = null,
}: LazyIframeProps): any {
  const ref = useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    if (!ref.current) return;
    if (typeof window !== "undefined" && "IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setMounted(true);
              obs.disconnect();
            }
          });
        },
        { rootMargin: "200px" }
      );
      obs.observe(ref.current);
      return () => obs.disconnect();
    } else {
      // fallback: mount immediately
      setMounted(true);
    }
  }, []);

  return (
    <div ref={ref} className={className}>
      {mounted ? (
        <iframe
          src={src}
          title={title}
          loading="lazy"
          className="w-full h-full rounded-md border border-transparent"
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        placeholder || (
          <div className="w-full h-full bg-slate-800/40 flex items-center justify-center rounded-md">
            <span className="text-sm text-slate-300">
              Video preview — loading when visible
            </span>
          </div>
        )
      )}
    </div>
  );
}

export default function Home(): any {
  const [q, setQ] = useState<string>("");
  const [filter, setFilter] = useState<string>("All");

  // small debounce for search (reduces re-renders while typing)
  const debouncedQ = useDebouncedValue<string>(q, 120);

  const filtered = sampleCards.filter((c) => {
    if (filter !== "All") {
      if (filter === "Live" && !c.live) return false;
      if (
        filter === "Politics" &&
        !/Election|Government|Deputies/i.test(c.title)
      )
        return false;
      if (
        filter === "Sports" &&
        /vs|LIVE|World Series|Champion/i.test(c.title) === false
      )
        return false;
    }
    if (!debouncedQ) return true;
    return c.title.toLowerCase().includes(debouncedQ.toLowerCase());
  });

  return (
    <div className="  text-black overflow-hidden">
      <Navbar />
      <HeroDesign />

      <TopSelection />

      <CardGrid />
    </div>
  );
}
