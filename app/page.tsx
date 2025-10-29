"use client";
import React from "react";
import Navbar from "@/components/navbar/Navbar";
import HeroDesign from "@/components/market/HeroDesign";
import TopSelection from "@/components/market/TopSelection";
import CardGrid from "@/components/market/CardGrid";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F8F9FB] text-[#111827]">
      {/* NAVBAR */}
      <Navbar />

      {/* HERO + TOP SELECTION */}
      <div className=" mx-auto px-4 mt-4">
        <HeroDesign />
        <div className="mt-8">
          <TopSelection />
        </div>
      </div>

      {/* MAIN 3-COLUMN LAYOUT */}
      <main className="  mt-10 flex gap-6 px-4">
        {/* LEFT SIDEBAR */}
        <aside className="w-[20%] hidden lg:block sticky top-24 h-fit self-start">
          <div className="bg-white rounded-2xl shadow-sm p-4 border border-gray-100">
            <h4 className="text-xs font-semibold text-gray-500 mb-3">
              MAIN MENU
            </h4>
            <ul className="space-y-2">
              {[
                { icon: "🏠", label: "Home", active: true },
                { icon: "👍", label: "For You" },
                { icon: "🔍", label: "Explore" },
                { icon: "💼", label: "Wallet" },
                { icon: "💸", label: "Earn" },
              ].map((item) => (
                <li
                  key={item.label}
                  className={`flex items-center gap-3 p-2 rounded-xl cursor-pointer transition-all duration-150 ${
                    item.active
                      ? "bg-indigo-50 text-indigo-600"
                      : "hover:bg-gray-50"
                  }`}
                >
                  <span className="w-8 h-8 rounded-lg bg-white grid place-items-center">
                    {item.icon}
                  </span>
                  <span className="text-sm font-medium">{item.label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* PROFILE SECTION */}
          <div className="bg-white rounded-2xl shadow-sm p-4 border border-gray-100 mt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full grid place-items-center text-white font-bold">
                A
              </div>
              <div>
                <div className="text-sm font-medium">Ajinkya Shinde</div>
                <div className="text-xs text-gray-400">@ajinkya</div>
              </div>
            </div>
            <div className="mt-3 text-xs text-gray-500">
              <p>🔥 12-day streak</p>
              <p>💰 $2,310 total volume</p>
            </div>
          </div>
        </aside>

        {/* CENTER FEED (scrollable) */}
        <section className="flex-1 min-w-0 h-[calc(100vh-6rem)] overflow-y-auto scrollbar-hide pb-10">
          {/* Feed Tabs */}
          <div className="flex items-center justify-around bg-white rounded-2xl shadow-sm border border-gray-100 py-3 mb-5 sticky top-0 z-10">
            {["For You", "Following", "Markets"].map((tab, i) => (
              <button
                key={tab}
                className={`text-sm font-medium transition ${
                  i === 0
                    ? "text-indigo-600 border-b-2 border-indigo-600 pb-1"
                    : "text-gray-500 hover:text-indigo-600"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* FEED CARDS */}
          <div className="space-y-6">
            <CardGrid />
          </div>
        </section>

        {/* RIGHT SIDEBAR */}
        <aside className="w-[28%] hidden lg:block sticky top-24 h-fit self-start">
          {/* Suggested Follows */}
          <div className="bg-white rounded-2xl shadow-sm p-4 border border-gray-100 mb-6">
            <h4 className="text-sm font-semibold mb-3 text-gray-700">
              Suggested Follows
            </h4>
            <div className="space-y-3">
              {[
                { name: "Evan", handle: "@evankeast" },
                { name: "Cygaar", handle: "@0xCygaar" },
                { name: "Beacon", handle: "@Beacon_Early" },
              ].map((s) => (
                <div
                  key={s.handle}
                  className="flex items-center justify-between hover:bg-gray-50 p-2 rounded-xl transition"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-300 to-pink-300 grid place-items-center text-white font-bold">
                      👤
                    </div>
                    <div>
                      <div className="text-sm font-medium">{s.name}</div>
                      <div className="text-xs text-gray-400">{s.handle}</div>
                    </div>
                  </div>
                  <button className="text-xs bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1 rounded-md">
                    Follow
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Trending / Friends Trading */}
          <div className="bg-white rounded-2xl shadow-sm p-4 border border-gray-100">
            <h4 className="text-sm font-semibold mb-3 text-gray-700">
              Trending Markets
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                🗳️ NYC Mayoral Election —{" "}
                <span className="text-green-600">+4%</span>
              </li>
              <li>
                🤖 AI Takeover 2030 — <span className="text-red-500">−2%</span>
              </li>
              <li>
                📈 BTC $100k — <span className="text-green-600">+8%</span>
              </li>
            </ul>
          </div>
        </aside>
      </main>
    </div>
  );
}
