import Link from "next/link";
import { ReactNode } from "react";

/**
 * NavbarShell (Server Component)
 * -------------------------------
 * Provides static layout for Navbar.
 * - Left side: placeholder for client NavScroller
 * - Right side: Sign In + Get Passes buttons
 */
export default function NavbarShell({ children }: { children: ReactNode }) {
  return (
    <nav className="w-full border-t border-b border-gray-300 bg-white text-black relative">
      <div className="w-full flex justify-between items-center h-[65px]">
        {/* Left (Client Scroller injected here) */}
        {children}

        {/* Right Section */}
        <div className="flex items-center justify-between h-full border border-dashed border-gray-400 w-[25%] bg-[#F2F5F3] ">
          <Link
            href="/signin"
            className="uppercase tracking-widest text-sm font-medium font-sans flex h-full w-full justify-center items-center gap-2 hover:text-[#389051] transition-colors"
          >
            SIGN IN
          </Link>
          <Link
            href="/get-passes"
            className="px-14 h-full uppercase font-medium text-white inline-flex items-center gap-2 whitespace-nowrap transition-all duration-200"
            style={{
              backgroundColor: "#1A7F37",
              letterSpacing: "0.18em",
            }}
          >
            GET PASSES
          </Link>
        </div>
      </div>
    </nav>
  );
}
