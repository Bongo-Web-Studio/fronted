import Image from "next/image";
import dynamic from "next/dynamic";
import { FiSearch } from "react-icons/fi";

// Dynamically import the client components
const HeroTitle = dynamic(() => import("./HeroTitle"), { ssr: false });
const HeroVideo = dynamic(() => import("./HeroVideo"), { ssr: false });

/**
 * HeroDesign (PPR-Compatible)
 * ---------------------------------------------
 * - HeroTitle → Client-side animated title (GSAP)
 * - HeroVideo → Client-side video player (Next.js 16 native video)
 * - Text + Search → Server-rendered content
 * - Banner Image → Optimized <Image> with preload
 */
export default function HeroDesign() {
  return (
    <section className="w-full bg-white text-black overflow-hidden ">
      {/* Hero Title (Client Animation) */}
      <div className="flex flex-col items-center justify-center py-10 border-b border-green-600">
        <HeroTitle />
      </div>

      {/* Main Content Grid */}
      <div className="flex flex-col lg:flex-row border-t border-green-600 h-auto lg:h-[109vh]">
        {/* Left Side — Client-side looping video */}
        <div className="border-b lg:border-b-0 lg:border-r border-green-600 w-full lg:w-[43.6%] flex justify-center items-center overflow-hidden">
          <HeroVideo />
        </div>

        {/* Right Side — Server-rendered Description + Search + Banner */}
        <div className="w-full lg:w-[58%] flex flex-col justify-start items-start">
          {/* Description Text (Server Side) */}
          <div className="p-6 space-y-5">
            <p className="text-lg md:text-2xl text-gray-900 leading-relaxed font-medium">
              Polymarket is the world’s largest decentralized prediction
              platform — where people trade on real-world events and discover
              what the world thinks will happen next. Built on blockchain
              technology, it provides a transparent and trustless way to
              predict outcomes across politics, sports, tech, finance, and more.
            </p>

            {/* Search Bar (Replaces Button) */}
            <div className="mt-4 flex items-center gap-2 border border-gray-400 rounded-lg w-full h-[2cm] bg-[#F2F5F3] px-4 hover:border-black transition-all duration-300">
              <FiSearch className="w-6 h-6 text-gray-700" />
              <input
                type="text"
                placeholder="Search events, markets, or topics..."
                className="w-full bg-transparent outline-none text-lg md:text-xl font-semibold text-gray-900 placeholder-gray-500"
              />
            </div>
          </div>

          {/* Banner Section (Server Side Image) */}
          <div className="w-full h-[40vh] md:h-[65vh] flex justify-center items-center">
            <Image
              src="/banner.png"
              alt="Polymarket promotional banner"
              width={1920}
              height={1080}
              priority
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
