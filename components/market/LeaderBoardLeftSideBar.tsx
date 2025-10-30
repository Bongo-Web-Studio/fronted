"use client";
import React from "react";
import { FaMedal } from "react-icons/fa";

export default function LeaderBoardLeftSideBar() {
  const leaderboard = [
    { rank: 1, name: "Mayuravarma", profit: "+$1,746,423", color: "text-yellow-400", medal: "bg-yellow-500/10" },
    { rank: 2, name: "cozyfnf", profit: "+$1,478,917", color: "text-gray-300", medal: "bg-gray-400/10" },
    { rank: 3, name: "setsukoworldchampion2027", profit: "+$1,295,025", color: "text-orange-400", medal: "bg-orange-400/10" },
    { rank: 4, name: "primm", profit: "+$1,152,027", color: "text-green-400", medal: "bg-green-400/10" },
    { rank: 5, name: "fengdubiying", profit: "+$1,056,856", color: "text-blue-400", medal: "bg-blue-400/10" },

    // extra entries to demonstrate scrolling
    { rank: 6, name: "alpha_user_long_name_example_very_long", profit: "+$980,201", color: "text-pink-400", medal: "bg-pink-400/10" },
    { rank: 7, name: "gamma", profit: "+$850,100", color: "text-indigo-400", medal: "bg-indigo-400/10" },
    { rank: 8, name: "delta", profit: "+$745,345", color: "text-emerald-400", medal: "bg-emerald-400/10" },
    { rank: 9, name: "epsilon_the_second_long_name_example", profit: "+$612,002", color: "text-rose-400", medal: "bg-rose-400/10" },
    { rank: 10, name: "zeta", profit: "+$501,900", color: "text-cyan-400", medal: "bg-cyan-400/10" },
    { rank: 11, name: "eta", profit: "+$400,000", color: "text-lime-400", medal: "bg-lime-400/10" },
    { rank: 12, name: "theta", profit: "+$300,000", color: "text-violet-400", medal: "bg-violet-400/10" },
  ];

  return (
    <aside
      className=" bg-white text-black "
      aria-label="Leaderboard"
    >
      {/* Header */}
      <div className="flex items-center justify-between border border-gray-300 p-2">
        <h2 className="text-md">Leaderboard</h2>

      </div>

      {/* Scrollable list */}
      <div className="mt-4 max-h-[520px] overflow-y-auto pr-2 space-y-3">
        {leaderboard.map((item) => (
          <div
            key={item.rank}
            className="flex items-center justify-between gap-3 p-3 bg-gray-50  hover:shadow-sm transition border border-dashed border-gray-300"
            role="listitem"
            aria-label={`Rank ${item.rank} ${item.name}`}
          >
            {/* Left: medal + name */}
            <div className="flex items-center gap-3 w-[50%] min-w-0">
              <div className={`w-10 h-10 flex items-center justify-center ${item.medal} shrink-0  border border-dashed border-white`}>
                <FaMedal className={`text-lg ${item.color}`} aria-hidden="true" />
              </div>

              {/* Name — limited to 50% width and truncated */}
              <div className="min-w-0">
                {/* rank above name (small) */}
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400">#{item.rank}</span>
                </div>

                <p className="text-sm font-medium truncate" title={item.name}>
                  {item.name}
                </p>
              </div>
            </div>

            {/* Right: profit (occupies 50% and aligns right) */}
            <div className="w-[50%] min-w-0 text-right">
              <p className="text-sm font-semibold truncate" title={item.profit}>
                {item.profit}
              </p>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
