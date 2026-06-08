"use client";

import { useState } from "react";

// ── Social Icons ──────────────────────────────────────────────
function FacebookIcon() {
  return (
    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
function TiktokIcon() {
  return (
    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.2 8.2 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z" />
    </svg>
  );
}
function InstagramIcon() {
  return (
    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}
  
function YoutubeIcon() {
  return (
    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon fill="#0d1423" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
    </svg>
  );
}
function PinIcon() {
  return (
    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

// ── Data ──────────────────────────────────────────────────────
const TOURS = [
  "Everest Base Camp",
  "Annapurna Base Camp",
  "Langtang Valley",
  "Muktinath Pilgrimage",
  "Mera Peak",
  "Cultural Kathmandu",
  "Heli Picnic",
  "Rara Lake",
];

const SERVICES = ["Charter", "Rescue", "Fleet", "About", "Gallery", "Blog", "FAQs"];

// ── Main Component ────────────────────────────────────────────
export default function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer className="bg-[#0d1423] text-white">
      <div className="px-8 pt-14 text-center">
        <h1 className="font-serif text-[clamp(2.4rem,6vw,5rem)] font-light leading-[1.1] tracking-[-0.01em] text-white/15">
          Above Everest. Beyond ordinary.
        </h1>
      </div>

      <div className="mx-auto my-10 h-px max-w-[1200px] bg-[linear-gradient(90deg,transparent,#f5a623,transparent)] opacity-35" />

      <div className="mx-auto mb-14 flex max-w-[1100px] flex-wrap items-center justify-between gap-8 rounded-[1.25rem] border border-white/10 bg-white/5 px-8 py-10">
        <div className="flex-[1_1_260px]">
          <p className="mb-2 text-[0.72rem] font-semibold lowwercase tracking-[0.12em] text-[#f5a623]">Newsletter</p>
          <h3 className="mb-1 font-serif text-[1.55rem] font-normal leading-[1.3] text-white">Flight news, route updates, seasonal pricing.</h3>
          <p className="text-[0.82rem] text-white/40">No spam. Unsubscribe at any time.</p>
        </div>

        <div className="flex flex-[1_1_360px] items-center gap-3 max-[580px]:flex-col">
          <input
            className="h-[52px] w-full rounded-full border-[1.5px] border-white/15 bg-white/5 px-6 text-[0.9rem] text-white outline-none transition placeholder:text-white/30 hover:border-[#f5a623] focus:border-[#f5a623] focus:shadow-[0_0_0_3px_rgba(245,166,35,0.15)]"
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
         <button
            type="button"
            className="group relative isolate h-[40px] min-w-[150px] overflow-hidden rounded-full bg-[#e0ac2b] px-7 text-[1.1rem] font-semibold leading-none text-white transition-colors duration-300 max-[580px]:w-full"
            style={{ fontFamily: "Jost, sans-serif" }}
          >
            <span className="absolute inset-0 z-0 -translate-x-[101%] rounded-full bg-white transition-transform duration-500 [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] group-hover:translate-x-0" />
            <span className="relative z-10 font-manrope group-hover:text-[#e0ac2b]">Subscribe</span>
          </button>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1100px] grid-cols-4 gap-10 px-8 pb-14 max-[900px]:grid-cols-2 max-[580px]:grid-cols-1">
        <div>
          <div className="mb-5 flex items-center gap-2.5">
            <img src="/mh-logo.png" alt="Mountain Helicopters Logo" className="h-16 w-[200px] object-contain" />
          </div>
          <p className="mb-5 text-[0.82rem] leading-[1.65] text-white/70">
            Nepal&apos;s most experienced helicopter operator.
            Tours, charter, and rescue since 2009.
          </p>
          <div className="flex gap-3">
            <a href="https://www.facebook.com/profile.php?id=100051782577201" target="_blank" rel="noopener noreferrer"className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white/10 text-white/70 transition hover:bg-[#f5a623] hover:text-white" aria-label="Facebook"><FacebookIcon /></a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white/10 text-white/70 transition hover:bg-[#f5a623] hover:text-white" aria-label="TikTok"><TiktokIcon /></a>
            <a href="https://www.instagram.com/mountainhelicoptersnepal/" target="_blank" rel="noopener noreferrer" className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white/10 text-white/70 transition hover:bg-[#f5a623] hover:text-white" aria-label="Instagram"><InstagramIcon /></a>
            <a href="#" target="_blank" rel="noopener noreferrer"className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white/10 text-white/70 transition hover:bg-[#f5a623] hover:text-white" aria-label="YouTube"><YoutubeIcon /></a>
          </div>
        </div>
        
        <div>
          <p className="mb-5 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[#f5a623]">Tours</p>
          <ul className="flex flex-col gap-2.5">
            {TOURS.map((t) => (
              <li key={t}><a href="#" className="text-[0.88rem] text-white/70 transition hover:text-[#f5a623]">{t}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-5 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[#f5a623]">Services</p>
          <ul className="flex flex-col gap-2.5">
            {SERVICES.map((s) => (
              <li key={s}><a href="#" className="text-[0.88rem] text-white/70 transition hover:text-[#f5a623]">{s}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-5 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[#f5a623]">Contact Us</p>
          <div className="mb-6 flex flex-col gap-2">
            <span className="text-[0.88rem] text-white/70">+977-9802022870</span>
            <span className="text-[0.88rem] text-white/70">+977-9802022870</span>
            <span className="text-[0.88rem] text-white/70">+977-9802022870</span>
            <span className="text-[0.88rem] text-white/70">marketing@mtnhelicopters.com</span>
          </div>
          <p className="mb-3 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[#f5a623]">Visit Us</p>
          <div className="text-[0.88rem] leading-[1.75] text-white/70">
            Old Sinamangal · Pepsicola
            <br />
            Kathmandu, Bagmati
            <br />
            P.O. Box 20320, Nepal
          </div>
          <a href="https://maps.app.goo.gl/tUSRcRCpKZbjaM1B9" target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-[0.85rem] text-[#4db8cc] transition hover:text-[#f5a623]">
            <PinIcon /> Get Direction ›
          </a>
        </div>
      </div>

      <div className="mx-auto h-px max-w-[1100px] bg-white/10" />
      <div className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-4 px-8 py-6 max-[580px]:flex-col max-[580px]:items-start">
        <span className="text-[0.75rem] tracking-[0.04em] text-white/40">
          © 2026 MOUNTAIN HELICOPTERS PVT. LTD. ALL RIGHTS RESERVED.
        </span>
        <nav className="flex gap-8">
          <a href="#" className="text-[0.75rem] uppercase tracking-[0.06em] text-white/40 transition hover:text-[#f5a623]">Privacy</a>
          <a href="#" className="text-[0.75rem] uppercase tracking-[0.06em] text-white/40 transition hover:text-[#f5a623]">Terms</a>
          <a href="#" className="text-[0.75rem] uppercase tracking-[0.06em] text-white/40 transition hover:text-[#f5a623]">Cancellation</a>
          <a href="#" className="text-[0.75rem] uppercase tracking-[0.06em] text-white/40 transition hover:text-[#f5a623]">Refund</a>
        </nav>
      </div>
    </footer>
  );
}