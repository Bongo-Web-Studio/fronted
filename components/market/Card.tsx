import React from "react";
import { FiBookmark } from "react-icons/fi";


interface Candidate {
  name: string;
  percent: number | string;
}

interface CardProps {
  title?: string;
  imageSrc?: string;
  candidates?: Candidate[];
  volume?: string;
  frequency?: string;
  logoSrc?: string;
  onSave?: () => void;
  className?: string;
}

export default function Card({
  title = "New York City Mayoral Election",
  imageSrc =
    "https://polymarket.com/_next/image?url=https%3A%2F%2Fpolymarket-upload.s3.us-east-2.amazonaws.com%2Fnew-york-city-mayoral-election-al8KR4km2AQB.png&w=256&q=100",
  candidates = [
    { name: "Zohran Mamdani", percent: 88 },
    { name: "Andrew Cuomo", percent: 12 },
  ],
  volume = "$6m Vol.",
  frequency = "weekly",
  logoSrc = "./7630510.png",
  onSave,
  className = "",
}: CardProps) {
  return (
    <article
      className={`flex flex-col border border-[#E4EBE6] w-[33%] bg-white ${className}`}
      aria-labelledby="card-title"
    >
      <header className="pt-7 pl-7 pr-7 flex flex-col">
        <div className="flex items-start gap-3 w-full">
          <figure
            className="w-[22%] h-[11vh] rounded-md bg-green-500 flex items-center justify-center overflow-hidden"
            aria-hidden={false}
          >
            <img
              className="w-full h-full object-cover"
              src={imageSrc}
              alt={`${title} thumbnail`}
              loading="lazy"
            />
          </figure>

          <h3
            id="card-title"
            className="w-[90%] text-xl text-black font-semibold line-clamp-3 text-start mt-1"
          >
            {title}
          </h3>
        </div>

        <section aria-labelledby="candidates-heading" className="mt-5">
          <h4 id="candidates-heading" className="sr-only">
            Candidates and support percentages
          </h4>

          <div className="flex flex-col justify-center items-center gap-4  mt-5 mb-5">
            {Array.isArray(candidates) &&
              candidates.map((c, i) => (
                <div key={`${c.name}-${i}`} className="w-full flex justify-center items-center">
                  <div className="text-lg w-[50%] overflow-hidden h-[6vh] line-clamp-1 flex justify-start items-center text-start">
                    {c.name}
                  </div>

                  <div className="w-[50%] flex justify-center items-center h-[6vh] gap-1">
                    <div
                      className="text-xl font-semibold w-[5vw] h-full flex justify-center items-center overflow-hidden"
                      aria-hidden={false}
                    >
                      {typeof c.percent === 'number' ? `${c.percent}%` : c.percent}
                    </div>

                    <div className="w-full flex text-white h-full gap-1" role="group" aria-label={`${c.name} votes`}>
                      <div className="w-1/2 bg-green-500 flex justify-center items-center text-xl uppercase h-full" aria-hidden>
                        yes
                      </div>
                      <div className="w-1/2 bg-red-500 flex justify-center items-center text-xl uppercase h-full" aria-hidden>
                        no
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </section>
      </header>

      <footer className="w-full border-t-2 border-[#E4EBE6] p-6">
        <div className="bg-[#F2F5F3] rounded-lg w-full p-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img className="w-10 h-10" src={logoSrc} alt="source logo" />
            <div className="text-sm leading-tight">
              <div className=" font-semibold">{volume}</div>
              <time className="text-xs text-gray-600">{frequency}</time>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              title="Save"
              aria-label="save this market"
              className="flex items-center gap-2"
              onClick={onSave}
            >
              <FiBookmark aria-hidden />
              <span className="sr-only">Save</span>
            </button>
          </div>
        </div>
      </footer>
    </article>
  );
}
