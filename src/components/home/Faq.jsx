"use client";

import { useState } from "react";

const faqs = [
  {
    question: "How safe are helicopter flight in Nepal?",
    answer:
      "Safety is the foundation of every decision we make. Our fleet meets EASA and CAAN standards, all pilots hold high-altitude certifications, and every flight uses HTAWS terrain-avoidance technology. We have completed 8,800+ flights with zero major incidents since 2007.",
  },
  {
    question: "What if weather cancels my flight?",
    answer:
      "Safety is the foundation of every decision we make. Our fleet meets EASA and CAAN standards, all pilots hold high-altitude certifications, and every flight uses HTAWS terrain-avoidance technology. We have completed 8,800+ flights with zero major incidents since 2007.",
  },
  {
    question: "What is the best time to fly over the Himalayas?",
    answer:
      "The best seasons for Himalayan helicopter flights are pre-monsoon (March–May) and post-monsoon (October–November). Clear skies and stable winds during these periods offer the most spectacular views of Everest and the surrounding peaks.",
  },
  {
    question: "Can children fly on the helicopter tour?",
    answer:
      "Yes, children are welcome on our tours. We recommend ages 5 and above for comfort. All children must be accompanied by an adult, and safety harnesses and briefings are provided for every passenger.",
  },
  {
    question: "Can I fully customize my helicopter charter?",
    answer:
      "Absolutely. We offer bespoke charter itineraries tailored to your schedule, destinations, and group size. Contact our team to design a route that perfectly matches your vision.",
  },
  {
    question: "Do you operate rescue and emergency helicopter services?",
    answer:
      "Yes, we provide 24/7 high-altitude rescue and medical evacuation services across Nepal, including remote trekking regions and Everest Base Camp.",
  },
  {
    question: "Is Mountain Helicopters Nepal officially certified?",
    answer:
      "We are fully certified by the Civil Aviation Authority of Nepal (CAAN) and comply with international EASA safety standards. Our operations are regularly audited to maintain the highest safety benchmarks.",
  },
  {
    question: "Do you operate rescue and emergency helicopters services?",
    answer:
      "Our dedicated rescue fleet is on standby around the clock. We partner with leading insurance providers and expedition teams to ensure rapid response in any emergency.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(1);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="min-h-screen bg-[#f9f8f6] flex items-center justify-center px-6 py-20 font-serif ">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-16 lg:gap-20 items-start cursor-pointer">

        {/* LEFT PANEL */}
        <aside className="lg:sticky lg:top-20">
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C49A3C] mb-5">
            Questions
          </p>
          <h2 className="text-[2.6rem] leading-[1.12] font-extrabold text-[#0d1f3c] mb-6"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Everything you<br />need to know. 
          </h2>
          <p className="text-sm text-gray-500 leading-relaxed mb-9  max-w-65">
            Still have questions? Our team is available 7 days a week.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2.5 bg-[#0d1f3c] text-white text-[11px] font-semibold tracking-[0.15em] uppercase px-7 py-4 border-2 border-[#0d1f3c] transition-all duration-300 group hover:bg-[#fbfbfb] hover:border-[#C49A3C] hover:text-[#C49A3C]"
            style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}>
            ASK US DIRECTLY
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
        </aside>

        {/* RIGHT PANEL — FAQ ACCORDION */}
        <div className="border-t border-[#d1cfc9] ">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-[#d1cfc9] ">
              <button
                onClick={() => toggle(i)}
                aria-expanded={openIndex === i}
                className="w-full flex items-center justify-between gap-6 py-6 text-left group cursor-pointer"
              >
                <span
                  className={`text-[15.5px] font-semibold leading-snug transition-colors duration-200 cursor-pointer ${
                    openIndex === i ? "text-[#0d1f3c]" : "text-[#0d1f3c] group-hover:text-[#C49A3C]"
                  }`}
                  style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                >
                  {faq.question}
                </span>
                <span
                  className={`shrink-0 w-7 h-7 rounded-full border-[1.5px] flex items-center justify-center transition-all duration-200 ${
                    openIndex === i
                      ? "bg-[#0d1f3c] border-[#0d1f3c]"
                      : "border-[#c0bdb6] group-hover:bg-[#0d1f3c] group-hover:border-[#0d1f3c]"
                  }`}
                  aria-hidden="true"
                >
                  <svg
                    className={`transition-all duration-300 ${
                      openIndex === i ? "rotate-180 text-white" : "text-gray-400 group-hover:text-white"
                    }`}
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M2 4.5L6 8.5L10 4.5" />
                  </svg>
                </span>
              </button>

              {/* Animated answer panel */}
              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  openIndex === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <p
                    className="text-sm text-gray-500 leading-[1.85] pb-7 max-w-2xl"
                    style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
                  >
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
