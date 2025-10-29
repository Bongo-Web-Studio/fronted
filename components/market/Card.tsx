"use client";
import React, { useMemo } from "react";
import { FiMoreHorizontal, FiShare2, FiBookmark } from "react-icons/fi";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Filler,
  Legend,
  TimeScale,
  TooltipItem,
} from "chart.js";
import { Line } from "react-chartjs-2";

// register required chart.js modules
ChartJS.register(
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  TimeScale,
  Tooltip,
  Filler,
  Legend
);

interface Candidate {
  name: string;
  percent: number | string;
}

interface PolyMarketFeedCardProps {
  username?: string;
  handle?: string;
  timeAgo?: string;
  title?: string;
  subtitle?: string;
  graphImgPath?: string;
  candidates?: Candidate[];
  volume?: string;
  frequency?: string;
  logoSrc?: string;
  onVote?: (index: number, vote: "yes" | "no") => void;
  className?: string;
}

function generateSeries(
  length: number,
  baseline = 40,
  volatility = 6,
  spikes = 2
) {
  const arr: number[] = [];
  let current = baseline + (Math.random() - 0.5) * volatility;
  for (let i = 0; i < length; i++) {
    // small random walk
    current = current + (Math.random() - 0.5) * volatility * 0.6;
    // occasional spike
    if (Math.random() < spikes / length) {
      current += (Math.random() - 0.5) * volatility * 8;
    }
    // keep within 0..100
    current = Math.max(0, Math.min(100, current));
    arr.push(Number(current.toFixed(2)));
  }
  return arr;
}

export default function PolyMarketFeedCard({
  username = "Polymarket",
  handle = "@polymarket",
  timeAgo = "2h ago",
  title = "Will Zohran Mamdani become Mayor of New York?",
  subtitle = "Predict the outcome before Nov 4, 2026. Trade yes or no and earn rewards.",
  graphImgPath = "/graphs/kalshi-screenshot.png",
  candidates = [
    { name: "Zohran Mamdani", percent: 88 },
    { name: "Andrew Cuomo", percent: 12 },
  ],
  volume = "$6M Vol.",
  frequency = "Weekly",
  logoSrc = "/7630510.png",
  onVote,
  className = "",
}: PolyMarketFeedCardProps) {
  // Generate labels (times) and three random series
  const chart = useMemo(() => {
    const points = 40;
    const labels = Array.from({ length: points }).map((_, i) => {
      // simple relative time labels e.g. "4:46pm" not required to be real time
      return `${i - points + 1}`;
    });
    const green = generateSeries(points, 20, 5, 3).map(
      (v) => v + 60 * Math.random() * 0.01
    ); // slight lift
    const black = generateSeries(points, 40, 6, 3);
    const blue = generateSeries(points, 55, 7, 3);

    return {
      labels,
      datasets: [
        {
          label: "Green",
          data: green,
          borderColor: "#10b981", // emerald
          backgroundColor: "rgba(16,185,129,0.06)",
          tension: 0.28,
          borderWidth: 2,
          pointRadius: 0,
          fill: false,
        },
        {
          label: "Black",
          data: black,
          borderColor: "#111827", // near black
          backgroundColor: "rgba(17,24,39,0.06)",
          tension: 0.28,
          borderWidth: 2,
          pointRadius: 0,
          fill: false,
        },
        {
          label: "Blue",
          data: blue,
          borderColor: "#2563eb", // blue-600
          backgroundColor: "rgba(37,99,235,0.06)",
          tension: 0.28,
          borderWidth: 2,
          pointRadius: 0,
          fill: false,
        },
      ],
    };
  }, []);

  const options = useMemo(
    () => ({
      animation: false,
      maintainAspectRatio: false,
      elements: {
        line: {
          borderJoinStyle: "round",
        },
      },
      scales: {
        x: {
          display: false,
        },
        y: {
          display: false,
          min: 0,
          max: 100,
        },
      },
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          enabled: true,
          callbacks: {
            label: function (context: TooltipItem<"line">) {
              const label = context.dataset.label || "";
              const value = context.formattedValue;
              return `${label}: ${value}%`;
            },
          },
        },
      },
    }),
    []
  );

  return (
    <article
      className={`max-w-[46rem] w-full bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-all duration-300 ${className}`}
    >
      {/* Header: user info */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <img
            src="https://kalshi.com/_next/image?url=https%3A%2F%2Fd1lvyva3zy5u58.cloudfront.net%2Fseries-images-webp%2FKXTRUMPMENTION.webp%3Fsize%3Dsm&w=384&q=80&dpl=dpl_GFFSUTM1kpKMLupa8BRQMgx3q2Mr"
            alt="profile"
            className="w-14 h-14 rounded-lg object-cover"
          />
          <div>
            <h4 className="text-lg font-semibold text-gray-900">{title}</h4>
            <p className="text-xs text-gray-500">
              <span> {volume}</span>
              <span>•</span>
              <span>{frequency}</span>
            </p>
          </div>
        </div>
        <FiMoreHorizontal className="text-gray-500 text-lg cursor-pointer hover:text-gray-700" />
      </div>

      {/* Body content */}
      <div className="px-4 pb-2 flex ">
        <h3 className="text-base font-semibold text-gray-900 leading-tight">
          News{" "}
          <span className="text-sm text-gray-400 font-normal">
            President Donald Trump is traveling to South Korea for the final
            stop of his Asia trip, where trade talks and North Korean missile
            tests are expected to dominate discussions, Reuters reports.
          </span>
        </h3>
      </div>

      {/* Chart area: Chart.js (randomly generated series) */}
      <div className="w-full h-64 bg-gray-50 overflow-hidden relative">
        {/* chart canvas */}
        <div className="absolute inset-0 p-3">
          <div className="w-full h-full bg-white rounded-lg overflow-hidden shadow-inner">
            <div className="w-full h-full">
              <Line data={chart} options={options as any} />
            </div>
          </div>
        </div>

        {/* Top-left mini legend (styled like screenshot) */}
        <div className="absolute top-3 left-4 flex flex-col gap-2 text-sm">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
            <span className="text-gray-700">Putin</span>
            <span className="ml-2 font-semibold text-gray-900">99%</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-black inline-block" />
            <span className="text-gray-700">Nvidia</span>
            <span className="ml-2 font-semibold text-gray-900">98%</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500 inline-block" />
            <span className="text-gray-700">Hottest</span>
            <span className="ml-2 font-semibold text-gray-900">98%</span>
          </div>
        </div>

      </div>

      {/* Prediction section */}
      <div className="p-4">
        {candidates.map((c, i) => {
          const pct =
            typeof c.percent === "number"
              ? Math.max(0, Math.min(100, c.percent))
              : c.percent;
          const pctNumber = typeof pct === "number" ? pct : 0;

          return (
            <div key={i} className="mb-3">
              <div className="flex justify-between text-sm font-medium text-gray-800">
                <span>{c.name}</span>
                <span>{typeof pct === "number" ? `${pct}%` : pct}</span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden mt-1">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    i % 2 === 0 ? "bg-blue-500" : "bg-red-500"
                  }`}
                  style={{ width: `${pctNumber}%` }}
                />
              </div>
            </div>
          );
        })}

        {/* Vote buttons */}
        <div className="mt-3 flex gap-2">
          <button
            onClick={() => onVote?.(0, "yes")}
            className="flex-1 py-2 text-sm rounded-lg bg-blue-500 text-white font-medium hover:bg-blue-600 transition"
          >
             Yes
          </button>
          <button
            onClick={() => onVote?.(1, "no")}
            className="flex-1 py-2 text-sm rounded-lg bg-gray-100 border border-gray-300 text-gray-700 hover:bg-red-500 hover:text-white hover:border-red-500 transition"
          >
             No
          </button>
        </div>
      </div>

      {/* Footer (engagement bar) */}
      <div className="flex justify-between items-center px-4 py-3 border-t text-sm text-gray-500">
        <div className="flex items-center gap-2">
          <span>💰 {volume}</span>
          <span>•</span>
          <span>{frequency}</span>
        </div>

        <div className="flex items-center gap-4">
          <FiShare2 className="cursor-pointer hover:text-gray-700" />
          <FiBookmark className="cursor-pointer hover:text-gray-700" />
        </div>
      </div>
    </article>
  );
}
