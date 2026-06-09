"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Zap,
  Compass,
  Plane,
  Calendar,
  Heart,
} from "lucide-react";

const tabs = [
  {
    icon: Zap,
    label: "By Experience",
    items: [
      {
        number: "01",
        title: "Scenic Flights",
        subtitle: "Aerial Sightseeing",
        image: "/images/Image_FilterSection.png",
        badge: "Scenic Flights",
        heading: "Above the World's Rooftop",
        description:
          "Drift silently over the Himalayan crown. Everest, Lhotse, Makalu — all impossibly close, narrated from first light to gold hour.",
        price: "From $650",
        duration: "3–5 hours",
      },
      {
        number: "02",
        title: "Glacier Landing",
        subtitle: "Touch the ice",
        image: "/images/mustang.jpg",
        badge: "Glacier Landing",
        heading: "Touch the Ice",
        description:
          "Land beside ancient glaciers and experience the Himalayas from a place few travelers ever reach.",
        price: "From $850",
        duration: "4–6 hours",
      },
      {
        number: "03",
        title: "Expedition Support",
        subtitle: "Reach the unreachable",
        image: "/images/mustang.jpg",
        badge: "Expedition",
        heading: "Reach the Unreachable",
        description:
          "Specialized helicopter support for mountain expeditions, rescue coordination, and remote logistics.",
        price: "Custom",
        duration: "Flexible",
      },
      {
        number: "04",
        title: "Private Charter",
        subtitle: "Complete freedom",
        image: "/images/mustang.jpg",
        badge: "Private Charter",
        heading: "Fly on Your Schedule",
        description:
          "Private helicopter charters designed around your timing, route, and destination.",
        price: "On Request",
        duration: "Flexible",
      },
      {
        number: "05",
        title: "Photo & Films",
        subtitle: "Cinematic Access",
        image: "/images/mustang.jpg",
        badge: "Photo & Films",
        heading: "Cinematic Himalayan Access",
        description:
          "Aerial filming and photography flights for productions, creators, and brand campaigns.",
        price: "On Request",
        duration: "Flexible",
      },
    ],
  },
  { icon: Compass, label: "By Destination", items: [] },
  { icon: Plane, label: "By Travel Style", items: [] },
  { icon: Calendar, label: "By Duration", items: [] },
  { icon: Heart, label: "By Feeling", items: [] },
];

export default function Destination() {
  const [activeTab, setActiveTab] = useState(0);
  const [activeItem, setActiveItem] = useState(0);

  const currentItems = tabs[activeTab].items.length
    ? tabs[activeTab].items
    : tabs[0].items;

  const selected = currentItems[activeItem] || currentItems[0];

  return (
    <section className="bg-white px-4 py-14 text-[#061827] sm:px-6 md:px-10 lg:px-20 lg:py-24 ">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#d5a033]">
            <span className="h-px w-8 bg-[#d5a033]" />
            Your Journey Starts Here
          </p>

          <h2 className="font-serif text-4xl font-bold leading-none text-[#071825] sm:text-5xl lg:text-6xl">
            Find Your Perfect <br />
            <span className="text-[#0b3b78] cursor-pointer">Himalayan Experience.</span>
          </h2>

          <p className="mt-5 max-w-md text-sm text-gray-500">
            Tell us what calls to you. We will show you what we can build.
          </p>
        </div>

        <div className="mb-4 flex flex-wrap gap-4 text-[11px] font-semibold uppercase text-gray-600">
          {tabs.map((tab, index) => {
            const Icon = tab.icon;

            return (
              <button
                key={tab.label}
                onClick={() => {
                  setActiveTab(index);
                  setActiveItem(0);
                }}
                className={`flex items-center gap-1 transition hover:text-[#d5a033] cursor-pointer ${
                  activeTab === index ? "text-[#071825]" : ""
                }`} >
                <Icon size={15} className="text-[#d5a033]" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 border border-gray-200 sm:grid-cols-2 lg:grid-cols-5">
          {currentItems.map((item, index) => (
            <button
              key={item.number}
              onClick={() => setActiveItem(index)}
              className={`border-b border-gray-200 px-4 py-4 text-left transition sm:border-r lg:border-b-0 ${
                activeItem === index
                  ? "bg-[#071825] text-white"
                  : "bg-white text-[#071825] hover:bg-gray-50 cursor-pointer"
              }`}
            >
              <p className="text-[10px] font-bold text-[#ce9c36] ">
                {item.number}
              </p>
              <h3 className="mt-1 font-serif text-lg font-bold leading-none cursor-pointer">
                {item.title}
              </h3>
              <p className="mt-1 text-[11px]">{item.subtitle}</p>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 cursor-pointer">
          <div className="relative min-h-75 overflow-hidden sm:min-h-105 cursor-pointer">
            <Image
              src={selected.image}
              alt={selected.title}
              fill
              quality={100}
              sizes="(max-width: 1024px) 100vw, 50vw"
              // className="object-cover" />
              className="object-cover brightness-105 contrast-105"/>

            <div className="absolute inset-0 bg-[#071825]/35" />
            {/* <div className="absolute inset-0 bg-[#071825]/15" /> */}

            <span className="absolute bottom-6 left-6 bg-[#d5a033] px-4 py-2 text-[12px] font-bold uppercase tracking-widest text-[#071825]">
              {selected.badge}
            </span>
          </div>

          <div className="bg-[#071825] p-6 text-white sm:p-10 lg:p-14 ">
            <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.4em] text-[#d5a033]">
              Selected Experience
            </p>

            <h3 className="font-serif text-3xl font-bold sm:text-4xl">
              {selected.heading}
            </h3>

            <p className="mt-6 max-w-md text-sm leading-7 text-gray-400">
              {selected.description}
            </p>

            <div className="mt-8 grid max-w-sm grid-cols-2 gap-8 border-b border-white/10 pb-8 ">
              <div>
                <p className="mb-2 text-[10px] uppercase tracking-widest text-gray-500">
                  Starting From
                </p>
                <p className="font-serif text-xl font-bold text-[#d5a033]">
                  {selected.price}
                </p>
              </div>

              <div>
                <p className="mb-2 text-[10px] uppercase tracking-widest text-gray-500">
                  Duration
                </p>
                <p className="font-serif text-xl font-bold">
                  {selected.duration}
                </p>
              </div>
            </div>

            <button className="mt-8 bg-[#d5a033] px-6 py-4 text-xs font-bold uppercase text-[#071825] transition hover:bg-white cursor-pointer">
              Plan This Journey →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}