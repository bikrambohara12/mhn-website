"use client";

import { useEffect, useRef, useState } from "react";

export default function CTA() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );

    const timer = setTimeout(() => observer.observe(el), 50);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`relative flex min-h-[620px] w-full items-center justify-center overflow-hidden bg-[#0d1a2d] ${
        visible ? "is-visible" : ""
      }`}
    >
      {/* Background image */}
      <div
        className={`absolute inset-0 bg-cover bg-[center_40%] transition-transform duration-[1800ms] [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
          visible ? "scale-100" : "scale-[1.06]"
        }`}
        style={{ backgroundImage: "url('/himalayan.jpg')" }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,20,40,0.50)_0%,rgba(8,16,32,0.70)_55%,rgba(6,12,26,0.88)_100%)]" />

      {/* Main content */}
      <div className="relative z-[2] max-w-[820px] px-6 pb-24 pt-20 text-center">
        <div
          className={`mb-8 flex items-center justify-center gap-4 transition-all duration-700 delay-100 ${
            visible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
          }`}
        >
          <span className="h-px w-9 bg-[#f5a623]/80" />
          <span className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-[#f5a623]">
            Begin Your Journey
          </span>
          <span className="h-px w-9 bg-[#f5a623]/80" />
        </div>

        <h2
          className={`mb-6 font-serif text-[clamp(2.4rem,6vw,5.2rem)] font-extrabold leading-[1.05] text-white transition-all duration-[850ms] delay-[280ms] [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] ${
          visible ? "translate-y-0 opacity-100" : "translate-y-9 opacity-0"
        }`}
      >
        The Himalayas
        <br />
        are <span className="text-[#f5a623]">waiting.</span>
      </h2>

        <p
          className={`mx-auto mb-11 max-w-[560px] text-[clamp(0.9rem,1.6vw,1.05rem)] font-light leading-[1.75] text-white/65 transition-all duration-800 delay-[480ms] ${
            visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          Every charter begins with a conversation. Tell us the peaks you want to
          see, the moments you want to hold - and we will build the flight around it.
        </p>
      </div>

      {/* Bottom fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[90px] bg-gradient-to-b from-transparent to-[#0d1a2d]" />
    </section>
  );
}