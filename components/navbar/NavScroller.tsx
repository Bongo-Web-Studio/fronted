"use client";

import { useEffect, useRef, useState } from "react";

/**
 * NavScroller (Client Component)
 * -------------------------------
 * Handles smooth horizontal scroll, drag-scroll,
 * and arrow fade indicators.
 */
export default function NavScroller() {
  const navItems = [
    "Trending",
    "Breaking",
    "New",
    "Politics",
    "Sports",
    "Finance",
    "Crypto",
    "Geopolitics",
    "Earnings",
    "Tech",
    "Culture",
    "World",
    "Economy",
    "Elections",
    "Mentions",
    "More",
  ];

  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [scrollingDirection, setScrollingDirection] = useState<"left" | "right" | null>(null);
  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const scrollStartX = useRef(0);
  const scrollingTimer = useRef<number | null>(null);

  const updateScrollArrows = () => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(el.scrollWidth - el.clientWidth - el.scrollLeft > 2);
  };

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (!e.shiftKey) {
        e.preventDefault();
        const delta = e.deltaY || e.deltaX;
        el.scrollLeft += delta;
        setScrollingDirection(delta > 0 ? "right" : "left");
        updateScrollArrows();

        if (scrollingTimer.current) clearTimeout(scrollingTimer.current);
        scrollingTimer.current = window.setTimeout(() => setScrollingDirection(null), 200);
      }
    };

    const onScroll = () => updateScrollArrows();

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("scroll", onScroll, { passive: true });
    updateScrollArrows();

    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("scroll", onScroll);
      if (scrollingTimer.current) clearTimeout(scrollingTimer.current);
    };
  }, []);

  // Drag behavior
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const onPointerDown = (e: PointerEvent) => {
      isDragging.current = true;
      el.setPointerCapture(e.pointerId);
      dragStartX.current = e.clientX;
      scrollStartX.current = el.scrollLeft;
      el.classList.add("cursor-grabbing");
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging.current) return;
      const dx = e.clientX - dragStartX.current;
      el.scrollLeft = scrollStartX.current - dx;
      setScrollingDirection(dx > 0 ? "left" : "right");
      updateScrollArrows();

      if (scrollingTimer.current) clearTimeout(scrollingTimer.current);
      scrollingTimer.current = window.setTimeout(() => setScrollingDirection(null), 200);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging.current) return;
      isDragging.current = false;
      try {
        el.releasePointerCapture(e.pointerId);
      } catch {}
      el.classList.remove("cursor-grabbing");
    };

    el.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    return () => {
      el.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  return (
    <div className="relative flex items-end justify-start h-full w-[75%]">
      {/* Left Indicator */}
      <div
        aria-hidden
        className={`absolute left-0 top-[-18] bottom-0 w-10 flex items-center justify-center pointer-events-none transition-opacity duration-200 ${
          canScrollLeft ? "opacity-100" : "opacity-0"
        }`}
      >
        <div
          className={`bg-white/80 px-1 py-0.5 flex items-center justify-center transform transition-transform ${
            scrollingDirection === "left" ? "-translate-x-1" : ""
          }`}
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" />
          </svg>
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </div>
      </div>

      {/* Right Indicator */}
      <div
        aria-hidden
        className={`absolute right-0 top-[-18] bottom-0 w-10 flex items-center justify-center pointer-events-none transition-opacity duration-200 ${
          canScrollRight ? "opacity-100" : "opacity-0"
        }`}
      >
        <div
          className={`bg-white/80 px-1 py-0.5 flex items-center justify-center transform transition-transform ${
            scrollingDirection === "right" ? "translate-x-1" : ""
          }`}
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 6l6 6-6 6" />
          </svg>
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </div>
      </div>

      {/* Scrollable Nav Items */}
      <div
        ref={scrollerRef}
        className="overflow-x-auto h-full w-full scrollbar-hide"
        style={{
          cursor: "grab",
          WebkitOverflowScrolling: "touch",
          msOverflowStyle: "none",
          scrollbarWidth: "none",
        }}
      >
        <ul className="flex h-full items-stretch whitespace-nowrap">
          {navItems.map((text) => (
            <li key={text} className="flex items-stretch border-r-[2px] last:border-r-0 border-gray-300">
              <button
                className="w-full h-full flex items-end px-4 uppercase tracking-widest text-sm font-medium font-sans transition-all duration-200 hover:bg-[#389051]/10 hover:border-b-[2px] hover:border-[#389051]"
                aria-label={text.toLowerCase()}
                style={{ letterSpacing: "0.18em" }}
              >
                <span className="mb-2">{text}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
