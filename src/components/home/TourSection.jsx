"use client";
import { useState } from "react";
import Image from "next/image";

const tours = [
  {
    title: "Everest Base Camp",
    location: "4–5 HRS | 5,364M | KHUMBU, NEPAL",
    price: "From $1,200",
    image: "/images/Image_FilterSection.png",
    tag: "Signature",
    size: "large",
    details:
      "Experience a breathtaking helicopter journey to Everest Base Camp with panoramic views of the Himalayas, glaciers, and iconic peaks.",
  },
  {
    title: "Muktinath Temple",
    price: "From $900",
    image: "/images/Image_Muktinath.png",
    tag: "Spiritual",
    details:
      "A sacred helicopter tour to Muktinath Temple, perfect for pilgrims and travelers seeking a high-altitude spiritual journey.",
  },
  {
    title: "Annapurna Sanctuary",
    price: "From $850",
    image: "/images/Image_Annapurna.png",
    tag: "Exclusive",
    details:
      "Fly deep into the Annapurna region and witness dramatic mountain walls, valleys, and remote Himalayan landscapes.",
  },
  {
    title: "Langtang Valley",
    price: "From $650",
    image: "/images/Image_LangtangValley.png",
    tag: "Hidden Gem",
    details:
      "Explore the beautiful Langtang Valley from above with scenic mountain views and peaceful Himalayan terrain.",
  },
  {
    title: "Kailash Yatra",
    price: "From $1,500",
    image: "/images/Image_KailashYatra.png",
    tag: "Bucket Journey",
    details:
      "A premium helicopter-assisted journey designed for travelers heading toward the sacred Kailash region.",
  },
];

export default function TourSection() {
  const [selectedTour, setSelectedTour] = useState(null);

  return (
    <section className="bg-[#071825] px-4 py-14 text-white sm:px-6 md:px-10 lg:px-20 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="mb-3 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#d5a033]">
            <span className="h-px w-8 bg-[#d5a033]" />
            Signature Routes
          </p>

          <h2 className="max-w-md font-serif text-3xl font-bold leading-none sm:text-4xl md:text-5xl">
            Five Destinations. <br />
            <span className="text-[#d5a033]">Zero Compromises.</span>
          </h2>

          <p className="mt-4 max-w-xs text-sm leading-relaxed text-gray-400">
            Every route is a private charter. Flown only when conditions are
            perfect.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
          <button
            onClick={() => setSelectedTour(tours[0])}
            className="group relative min-h-90 overflow-hidden text-left sm:min-h-107.5">
            <TourImage tour={tours[0]} large/>
          </button>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {tours.slice(1, 3).map((tour) => (
              <button
                key={tour.title}
                onClick={() => setSelectedTour(tour)}
                className="group relative min-h-55 overflow-hidden text-left">
                <TourImage tour={tour}/>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:w-[58%]">
          {tours.slice(3).map((tour) => (
            <button
              key={tour.title}
              onClick={() => setSelectedTour(tour)}
              className="group relative min-h-55 overflow-hidden text-left">
              <TourImage tour={tour} />
            </button>
          ))}
        </div>
      </div>

      {selectedTour && (
        <div className="fixed  inset-0 z-50 flex items-center justify-center bg-black/20 px-4">
          <div className="relative max-w-lg bg-white p-6 text-[#071825] shadow-2xl">
            <button
              onClick={() => setSelectedTour(null)}
              className="absolute right-4 top-3 text-2xl">
              ×
            </button>

            <h3 className="mb-3 pr-8 font-serif text-3xl font-bold">
              {selectedTour.title}
            </h3>

            <p className="mb-2 text-sm font-bold uppercase text-[#d5a033]">
              {selectedTour.price}
            </p>
        
            <p className="text-sm leading-relaxed text-gray-600">
              {selectedTour.details}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

function TourImage({ tour, large = false }) {
  return (
    <>
      <Image
        src={tour.image}
        alt={tour.title}
        fill
        quality={100}
        sizes={large ? "(max-width: 1024px) 100vw, 65vw" : "33vw"}
        // className="object-cover opacity-80 transition duration-700  group-hover:opacity-100"/>
        className="object-cover brightness-95 contrast-105 transition duration-700"/>

      {/* <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/35 to-transparent"/>  */}
      <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/20 to-transparent" />

      <span className="absolute left-4 top-4 bg-[#d5a033] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#071825]">
        {tour.tag}
      </span>
      
      <div className="absolute bottom-0 left-0 right-0 p-4 text-white transition-all duration-700 group-hover:translate-y-0">
        {tour.location && (
          <p className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-gray-300">
            {tour.location}
          </p>
        )}

        <h3 className="font-serif text-2xl font-bold transition group-hover:text-[#d5a033]">
          {tour.title}
        </h3>

        <div className="mt-2 flex items-center justify-between text-[11px] font-bold uppercase tracking-widest">
          <span className="text-[#d5a033]">{tour.price}</span>
          <span>Enquire +</span>
        </div>

        <div className="max-h-0 overflow-hidden opacity-0 transition-all duration-700 group-hover:mt-4 group-hover:max-h-40 group-hover:opacity-100">
          <p className="text-sm leading-6 text-white/90">
            {tour.details}
          </p>
        </div>
      </div>
    </>
  );
}


