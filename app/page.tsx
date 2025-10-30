"use client";
import React from "react";
import Navbar from "@/components/navbar/Navbar";
import HeroDesign from "@/components/market/HeroDesign";
import TopSelection from "@/components/market/TopSelection";
import CardGrid from "@/components/market/CardGrid";
import LeaderBoardLeftSideBar from "@/components/market/LeaderBoardLeftSideBar";

export default function Home() {
  return (
    <div className=" bg-white text-[#111827]">
      {/* NAVBAR */}
      <Navbar />

      {/* HERO + TOP SELECTION */}
      <div className="">
        <HeroDesign />
        <div className="mt-2">
          <TopSelection />
        </div>
      </div>

      {/* MAIN 3-COLUMN LAYOUT */}
      <main className=" mt-1  flex gap-6 px-4 h-[93vh]">
      
        <aside className="w-[20%] hidden lg:block sticky top-0 border-r   border-gray-200 ">
    <LeaderBoardLeftSideBar/>

 
       
        </aside>


        <section className="flex-1 min-w-0 h-[calc(100vh-6rem)] overflow-y-auto scrollbar-hide ">
       
          <div className="flex items-center justify-around bg-white   border border-gray-300  py-1 mb-5 sticky top-0 z-10">
            {["For You", "Following", "Markets"].map((tab, i) => (
              <button
                key={tab}
                className={`text-lg font-medium transition ${
                  i === 0
                    ? "text-[#1A7F37] border-b-2 border-[#1A7F37] pb-1"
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
        <aside className="w-[28%] hidden lg:block sticky top-0 h-fit self-start">

          <div className="bg-white   p-2 border border-gray-300 mb-6">
            <h4 className="text-sm  mb-3 text-gray-700">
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
                    <div className="w-10 h-10 rounded-full bg-gray-200 grid place-items-center text-white font-bold">
                      
                    </div>
                    <div>
                      <div className="text-sm font-medium">{s.name}</div>
                      <div className="text-xs text-gray-400">{s.handle}</div>
                    </div>
                  </div>
                  <button className="text-xs bg-[#1A7F37] text-white px-5 py-2">
                    Follow
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-2 border border-gray-300">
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
