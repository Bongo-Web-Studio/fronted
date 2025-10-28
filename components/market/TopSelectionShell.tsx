import Link from "next/link";
import { ReactNode } from "react";
import { FiSearch, FiBookmark, FiSettings } from "react-icons/fi";

/**
 * TopSelectionShell (Server Component)
 * -------------------------------------
 * Provides static layout for the top navbar.
 * - Left side: dynamic content (e.g. NavScroller)
 * - Right side: AI Search bar with Save & Settings icons
 */
export default function TopSelectionShell({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <nav className="w-full mt-1 bg-white text-black relative">
      <div className="w-full flex justify-between items-center h-[43px] ">


        {/* Right Section: AI Search Bar + Icons */}
        <div className="flex items-center gap-3   px-3 py-1.5 bg-white  w-[28%]  transition-all">
          {/* Search Icon */}
          <FiSearch className="text-[#1A7F37] text-lg shrink-0" />

          {/* AI Search Input */}
          <input
            type="text"
            placeholder="Ask anything..."
            className="flex-1 bg-transparent outline-none placeholder:text-gray-500 text-sm"
          />

          {/* Divider */}
          <div className="h-5 w-px bg-gray-300 mx-1" />

          {/* Save Icon */}
          <button
            aria-label="Save"
            className="p-1.5 rounded-lg hover:bg-gray-100 transition"
          >
            <FiBookmark className="text-gray-700 text-lg" />
          </button>

          {/* Settings Icon */}
          <button
            aria-label="Settings"
            className="p-1.5 rounded-lg hover:bg-gray-100 transition"
          >
            <FiSettings className="text-gray-700 text-lg" />
          </button>
        </div>

                {/* Left (Client Scroller injected here) */}
      {children}
      </div>
    </nav>
  );
}
