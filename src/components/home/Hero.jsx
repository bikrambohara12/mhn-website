import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#071825]">
      <Navbar />

      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full scale-105 object-cover"
      >
        <source src="/video/hero-video.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/55" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center justify-center px-5 text-center text-white md:px-10">
        <div className="max-w-6xl pt-24">
          <h1 className="font-serif text-[40px] font-bold leading-[0.95] sm:text-6xl md:text-7xl lg:text-[68px]">
            Above Everest,{" "}
            <span className="text-[#f5b82e]">Beyond Ordinary</span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-[13px] leading-6 text-white/90 sm:text-sm md:text-base">
            Seventeen years of exclusive Himalayan helicopter charters. Bespoke
            aerial expeditions across <br className="hidden md:block" />
            the world&apos;s highest peaks — designed entirely around you.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-9 sm:flex-row">
            <Link
              href="/contact"
              className="group relative isolate flex min-w-37.5 items-center justify-center overflow-hidden bg-[#f5b82e] px-8 py-4 text-[15px] font-bold uppercase text-[#071825]"
            >
              <span className="absolute inset-0 translate-x-[-101%] bg-white transition-transform duration-500 group-hover:translate-x-0" />

              <span className="relative z-10 flex items-center gap-2">
                Enquire Now
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </span>
            </Link>

            <Link
              href="/experiences"
              className="group relative isolate flex min-w-42.5 items-center justify-center overflow-hidden border border-white bg-transparent px-5 py-4 text-[15px] font-bold uppercase text-white"
            >
              <span className="absolute inset-0 translate-x-[-101%] bg-white transition-transform duration-500 group-hover:translate-x-0" />

              <span className="relative z-10 transition-colors duration-300 group-hover:text-[#071825]">
                Find Your Experience
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}