"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function HeroTitle() {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const letters = titleRef.current?.querySelectorAll(".char");
    if (letters) {
      gsap.fromTo(
        letters,
        { y: 150,},
        {
          y: 0,
          duration: 0.3,
          ease: "power4.out",
          stagger: 0.09, // delay between each letter
        }
      );
    }
  }, []);

  // Split "POLYMARKET25" into animated spans
  const text = "POLYMARKET";
  const year = "25";

  return (
    <h1
      ref={titleRef}
      style={{ fontFamily: "MonaSansBoldNarrow" }}
      className="text-[clamp(2rem,17vw,17rem)] font-bold leading-56 text-center uppercase overflow-hidden"
    >
      {text.split("").map((char, i) => (
        <span key={i} className="char inline-block">
          {char}
        </span>
      ))}
      <span className="relative inline-flex items-center ml-20">
        {year.split("").map((char, i) => (
          <span key={`year-${i}`} className="char inline-block text-black">
            {char}
          </span>
        ))}
      </span>
    </h1>
  );
}
