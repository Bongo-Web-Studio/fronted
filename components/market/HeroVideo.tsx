"use client";

import React from "react";

/**
 * HeroVideo Component (Client-Side)
 * ---------------------------------------------
 * Uses native <video> tag optimized for Next.js 16.
 * Plays inline, loops, and preloads automatically.
 */
export default function HeroVideo() {
  return (
    <video
      className="w-full h-full object-cover object-center"
      loop
      muted
      autoPlay
      playsInline
      preload="auto"
      src="/Screen Recording 2025-10-28 091412.mp4"
    />
  );
}
