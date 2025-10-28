
"use client";

import React from "react";
import Card from "./Card"; // adjust path if needed

export default function CardGrid() {
  const dummy = [
    {
      title: "Will AI replace coders by 2030?",
      imageSrc:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
      candidates: [
        { name: "Yes", percent: 31 },
        { name: "No", percent: 69 },
      ],
      volume: "$450k Vol.",
      frequency: "monthly",
      logoSrc: "./7630510.png",
    },
    {
      title: "Best Streaming Service — 2025",
      imageSrc:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80",
      candidates: [
        { name: "StreamX", percent: 47 },
        { name: "MegaFlix", percent: 53 },
      ],
      volume: "$980k Vol.",
      frequency: "weekly",
      logoSrc: "./7630510.png",
    },
    {
      title: "Will Electric Vehicles dominate new car sales by 2028?",
      imageSrc:
        "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80",
      candidates: [
        { name: "Yes", percent: 76 },
        { name: "No", percent: 24 },
      ],
      volume: "$2.4m Vol.",
      frequency: "daily",
      logoSrc: "./7630510.png",
    },
    {
      title: "Which team wins the Championship?",
      imageSrc:
        "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1200&q=80",
      candidates: [
        { name: "The Hawks", percent: 55 },
        { name: "The Tigers", percent: 45 },
      ],
      volume: "$320k Vol.",
      frequency: "weekly",
      logoSrc: "./7630510.png",
    },
     {
      title: "Which team wins the Championship?",
      imageSrc:
        "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1200&q=80",
      candidates: [
        { name: "The Hawks", percent: 55 },
        { name: "The Tigers", percent: 45 },
      ],
      volume: "$320k Vol.",
      frequency: "weekly",
      logoSrc: "./7630510.png",
    },
     {
      title: "Which team wins the Championship?",
      imageSrc:
        "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1200&q=80",
      candidates: [
        { name: "The Hawks", percent: 55 },
        { name: "The Tigers", percent: 45 },
      ],
      volume: "$320k Vol.",
      frequency: "weekly",
      logoSrc: "./7630510.png",
    },
  ];

  return (
    <div className="flex flex-wrap  mt-4">
      {dummy.map((item, index) => (
        <Card
          key={index}
          title={item.title}
          imageSrc={item.imageSrc}
          candidates={item.candidates}
          volume={item.volume}
          frequency={item.frequency}
          logoSrc={item.logoSrc}
          className=""
        />
      ))}
    </div>
  );
}
