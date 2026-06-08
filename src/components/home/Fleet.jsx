"use client";

import { useRef, useState } from "react";

const FLEET = [
  {
    id: 1,
    model: "AS 350 B2",
    name: "Alouette",
    image: "/mountain-helicopter.jpg",
    desc: "The gold standard for high-altitude Himalayan operations. Preferred for Everest region missions where performance at extreme altitude is non-negotiable.",
    pax: "5 pax",
    range: "591 km",
    ceiling: "7,000+ m",
  },
  {
    id: 2,
    model: "AS 350 B2",
    name: "Alouette",
    image: "/mountain-helicopter.jpg",
    desc: "The gold standard for high-altitude Himalayan operations. Preferred for Everest region missions where performance at extreme altitude is non-negotiable.",
    pax: "5 pax",
    range: "591 km",
    ceiling: "7,000+ m",
  },
];

function FleetCard({ item }) {
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [fromBottom, setFromBottom] = useState(false);

  const handleEnter = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const enteredFromBottom = e.clientY > rect.top + rect.height * 0.72;
    setFromBottom(enteredFromBottom);
    setHovered(true);
  };

  const handleLeave = () => setHovered(false);

  return (
    <article
      ref={cardRef}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className="group relative h-[320px] overflow-hidden sm:h-[380px] lg:h-[420px]"
    >
      <img
        src={item.image}
        alt={item.name}
        loading="lazy"
        className="h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-[#031a36]/55" />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#031a36]/95 to-transparent sm:h-44" />

      <div className="absolute left-4 top-4 bg-[#f5a623] px-3 py-1.5 text-[12px] font-semibold text-[#0b1b35] sm:left-6 sm:top-6 sm:px-4 sm:py-2 sm:text-sm">
        {item.model}
      </div>

      <div
        className={`absolute inset-x-0 bottom-0 p-4 text-white transition-all duration-[1800ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-6 ${
          hovered
            ? "translate-y-0 opacity-100"
            : fromBottom
              ? "translate-y-8 opacity-0"
              : "translate-y-0 opacity-100"
        }`}
      >
        <p className="text-[11px] font-semibold tracking-[0.08em] text-[#f5a623] sm:text-[12px]">
          {item.model}
        </p>

        <h3 className="mt-1 font-serif text-4xl font-semibold leading-none sm:text-5xl">
          {item.name}
        </h3>

        <div
          className={`overflow-hidden transition-all duration-[1800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            hovered ? "mt-3 max-h-[420px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <p className="text-[14px] leading-6 text-white/90 sm:text-[16px] sm:leading-8">
            {item.desc}
          </p>

          <div className="mt-3 grid grid-cols-2 gap-y-1.5 text-[13px] sm:mt-4 sm:gap-y-2 sm:text-[14px]">
            <span className="font-semibold text-[#f5a623]">PASSENGERS</span>
            <span className="text-right font-semibold text-[#f5a623]">
              {item.pax}
            </span>
            <span className="font-semibold text-[#f5a623]">RANGE</span>
            <span className="text-right font-semibold text-[#f5a623]">
              {item.range}
            </span>
            <span className="font-semibold text-[#f5a623]">CEILING</span>
            <span className="text-right font-semibold text-[#f5a623]">
              {item.ceiling}
            </span>
          </div>

          <button className="mt-3 text-xs tracking-wide text-white transition hover:text-[#f5a623] sm:mt-4 sm:text-sm">
            GET DETAILS →
          </button>
        </div>
      </div>
    </article>
  );
}

export default function FleetSection() {
  return (
    <section className="w-full bg-[#eef1f4] py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="mb-8 grid grid-cols-1 gap-4 sm:mb-10 md:grid-cols-[1fr_auto] md:items-end md:gap-8">
          <div>
            <div className="mb-3 flex items-center gap-4">
              <span className="h-px w-8 bg-[#d9a320]" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#d9a320] sm:text-[11px]">
                Our Aircraft
              </p>
            </div>

            <h2 className="font-serif text-[58px] font-semibold leading-[0.92] text-[#071f3f] sm:text-[74px] lg:text-6xl">
              A fleet built
              <br />
              <span className="text-[#0b3b78]">for the extreme.</span>
            </h2>
          </div>
          <p className="max-w-[240px] text-[16px] leading-8 text-[#6f8297] sm:text-[16px]">
            CAAN certified · EASA compliant · HTAWS equipped · No exceptions.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {FLEET.map((item) => (
            <FleetCard key={item.id} item={item} />
          ))}
        </div>

        <div className="mt-8 flex items-start gap-3 border border-[#d9dee5] bg-white px-4 py-4 text-[13px] leading-6 text-[#6f8297] sm:mt-10 sm:px-6 sm:py-5 sm:text-[15px]">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#f5a623"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mt-0.5 shrink-0"
          >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>

          <p>
            All aircraft maintain full service logbooks and undergo bi-annual
            independent safety audits. Every flight uses HTAWS terrain-avoidance
            technology and real-time satellite weather telemetry.
          </p>
        </div>
      </div>
    </section>
  );
}
