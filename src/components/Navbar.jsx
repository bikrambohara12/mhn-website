// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { Menu, Search, UserRound } from "lucide-react";

// const navLinks = [
//   {
//     label: "Experiences",
//     href: "/experiences",
//   },
//   {
//     label: "Our Services",
//     href: "/services",
//   },
//   {
//     label: "Safety",
//     href: "/safety",
//   },
// ];

// export default function Navbar() {
//   const [showSearch, setShowSearch] = useState(false);
//   const pathname = usePathname();

//   return (
//     <header className="absolute left-20 top-0 z-50 w-350">
//       <nav className="mx-auto flex h-21.5 max-w-375 items-center justify-between px-15">
//         {/* Logo */}
//         <div className="flex items-center">
//           <Link href="/">
//             <Image
//               src="/images/logo.png"
//               alt="Mountain Helicopters Nepal"
//               width={150}
//               height={60}
//               className="h-auto w-36.25"
//               priority
//             />
//           </Link>
//         </div>

//         {/* Desktop Nav */}
//         <div className="hidden items-center gap-12 text-[15px] font-semibold uppercase text-white lg:flex">
//           {navLinks.map((link) => (
//             <Link
//               key={link.href}
//               href={link.href}
//               className="group relative transition "
//             >
//               {link.label}

//               {/* Underline */}
//               <span
//                 className={`absolute -bottom-2 left-0 h-0.5 bg-[#f5b82e] transition-all duration-300 ${
//                   pathname === link.href
//                     ? "w-full"
//                     : "w-0 group-hover:w-full"
//                 }`}
//               />
//             </Link>
//           ))}

//           <button aria-label="Menu" className="transition hover:text-[#f7b51e]">
//             <Menu size={31} strokeWidth={2.4} />
//           </button>

//           {/* Search Area */}
//           <div className="flex cursor-alias items-center gap-3">
//             <div
//               className={`overflow-hidden transition-all duration-700 ease-in-out ${
//                 showSearch ? "w-72.5 opacity-100" : "w-0 opacity-0"
//               }`}
//             >
//               <input
//                 type="text"
//                 placeholder="Search..."
//                 autoFocus={showSearch}
//                 className="h-9.5 w-72.5 rounded-full bg-white/85 px-5 text-[15px] font-normal normal-case text-[#333] outline-none placeholder:text-[#8c8c8c]"
//               />
//             </div>

//             <button
//               aria-label="Search"
//               onClick={() => setShowSearch((prev) => !prev)}
//               className="cursor-pointer transition "
//             >
//               <Search size={30} strokeWidth={2.4} />
//             </button>
//           </div>
//         </div>

//         {/* Right Side */}
//         <div className="hidden items-center gap-10 lg:flex">
//           <button
//             aria-label="Account"
//             className="text-white transition hover:text-[#f7b51e]"
//           >
//             <UserRound size={28} strokeWidth={2.2} />
//           </button>

//           <Link
//             href="/contact"
//             className="group relative isolate flex min-w-37.5 items-center justify-center overflow-hidden bg-[#f5b82e] px-4 py-3 text-[15px] font-bold uppercase text-[#071825]">
//             <span className="absolute inset-0 translate-x-[-101%] bg-white transition-transform duration-500 group-hover:translate-x-0" />

//              <span className="relative z-10 flex items-center gap-2">
//               Enquire Now
//              <span className="transition-transform duration-300 group-hover:translate-x-1">
//                 →
//              </span>
//            </span>
//          </Link>
//         </div>

//         {/* Mobile */}
//         <button aria-label="Mobile Menu" className="text-white lg:hidden">
//           <Menu size={34} />
//         </button>
//       </nav>
//     </header>
//   );
// }



"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, UserRound, X } from "lucide-react";

const navLinks = [
  {
    label: "Experiences",
    href: "/experiences",
  },
  {
    label: "Our Services",
    href: "/services",
  },
  {
    label: "Safety",
    href: "/safety",
  },
];

export default function Navbar() {
  const [showSearch, setShowSearch] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const pathname = usePathname();

  return (
    <header className="absolute left-0 top-0 z-50 w-full">
      <nav className="mx-auto flex h-20 w-full max-w-375 items-center justify-between px-5 sm:px-8 lg:h-21.5 lg:px-15">
        {/* Logo */}
        <div className="flex items-center">
          <Link href="/">
            <Image
              src="/images/logo.png"
              alt="Mountain Helicopters Nepal"
              width={150}
              height={60}
              className="h-auto w-28 sm:w-32 lg:w-36.25"
              priority
            />
          </Link>
        </div>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-8 text-[15px] font-semibold uppercase text-white xl:flex 2xl:gap-12">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative transition"
            >
              {link.label}

              <span
                className={`absolute -bottom-2 left-0 h-0.5 bg-[#f5b82e] transition-all duration-300 ${
                  pathname === link.href
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              />
            </Link>
          ))}

          <button aria-label="Menu" className="transition hover:text-[#f7b51e]">
            <Menu size={31} strokeWidth={2.4} />
          </button>

          {/* Desktop Search */}
          <div className="flex items-center gap-3">
            <div
              className={`overflow-hidden transition-all duration-700 ease-in-out ${
                showSearch ? "w-72.5 opacity-100" : "w-0 opacity-0"
              }`}
            >
              <input
                type="text"
                placeholder="Search..."
                autoFocus={showSearch}
                className="h-9.5 w-72.5 rounded-full bg-white/85 px-5 text-[15px] font-normal normal-case text-[#333] outline-none placeholder:text-[#8c8c8c]"
              />
            </div>

            <button
              aria-label="Search"
              onClick={() => setShowSearch((prev) => !prev)}
              className="cursor-pointer transition hover:text-[#f7b51e]"
            >
              <Search size={30} strokeWidth={2.4} />
            </button>
          </div>
        </div>

        {/* Desktop Right Side */}
        <div className="hidden items-center gap-6 lg:flex xl:gap-10">
          <button
            aria-label="Account"
            className="text-white transition hover:text-[#f7b51e]"
          >
            <UserRound size={28} strokeWidth={2.2} />
          </button>

          <Link
            href="/contact"
            className="group relative isolate flex min-w-37.5 items-center justify-center overflow-hidden bg-[#f5b82e] px-4 py-3 text-[15px] font-bold uppercase text-[#071825]"
          >
            <span className="absolute inset-0 translate-x-[-101%] bg-white transition-transform duration-500 group-hover:translate-x-0" />

            <span className="relative z-10 flex items-center gap-2">
              Enquire Now
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </span>
          </Link>
        </div>

        {/* Mobile Buttons */}
        <div className="flex items-center gap-4 xl:hidden">
          <button
            aria-label="Search"
            onClick={() => setShowSearch((prev) => !prev)}
            className="text-white"
          >
            <Search size={26} strokeWidth={2.4} />
          </button>

          <button
            aria-label="Mobile Menu"
            onClick={() => setShowMobileMenu((prev) => !prev)}
            className="text-white"
          >
            {showMobileMenu ? <X size={32} /> : <Menu size={34} />}
          </button>
        </div>
      </nav>

      {/* Mobile Search */}
      <div
        className={`mx-auto w-full max-w-375 overflow-hidden px-5 transition-all duration-500 ease-in-out sm:px-8 xl:hidden ${
          showSearch ? "max-h-16 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <input
          type="text"
          placeholder="Search..."
          className="h-11 w-full rounded-full bg-white/90 px-5 text-[15px] text-[#333] outline-none placeholder:text-[#8c8c8c]"
        />
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`mx-5 overflow-hidden bg-[#071825]/95 backdrop-blur-md transition-all duration-500 ease-in-out sm:mx-8 xl:hidden ${
          showMobileMenu ? "max-h-105 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col px-6 py-6 text-[15px] font-semibold uppercase text-white">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setShowMobileMenu(false)}
              className="group relative border-b border-white/10 py-4 transition hover:text-[#f7b51e]"
            >
              {link.label}

              <span
                className={`absolute bottom-2 left-0 h-0.5 bg-[#f5b82e] transition-all duration-300 ${
                  pathname === link.href
                    ? "w-20"
                    : "w-0 group-hover:w-20"
                }`}
              />
            </Link>
          ))}

          <Link
            href="/contact"
            onClick={() => setShowMobileMenu(false)}
            className="group relative isolate mt-5 flex w-full items-center justify-center overflow-hidden bg-[#f5b82e] px-4 py-4 text-[15px] font-bold uppercase text-[#071825]"
          >
            <span className="absolute inset-0 translate-x-[-101%] bg-white transition-transform duration-500 group-hover:translate-x-0" />

            <span className="relative z-10 flex items-center gap-2">
              Enquire Now
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </span>
          </Link>

          <button className="mt-5 flex items-center gap-3 text-white">
            <UserRound size={24} />
            Account
          </button>
        </div>
      </div>
    </header>
  );
}