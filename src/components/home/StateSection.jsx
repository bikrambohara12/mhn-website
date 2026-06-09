const stats = [
  { value: "17 Yrs", label: "In Operation", text: "Est. 2007 Kathmandu" },
  { value: "CAAN", label: "Certified", text: "Nepal Civil Aviation Authority" },
  { value: "Zero", label: "Major Incidents", text: "Unwavering safety record" },
  { value: "5", label: "Rescue Regions", text: "Active mountain response" },
  { value: "Premium", label: "Fleet", text: "AS350 · Bell 407 · EC130" },
];

export default function StateSection() {
  return (
    <section className="bg-[#061827] text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 border-y border-white/5 sm:grid-cols-2 lg:grid-cols-5">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="border-b border-white/5 px-6 py-6 text-center last:border-b-0 sm:border-r sm:px-8 sm:py-8 sm:text-left sm:last:border-r-0 lg:border-b-0 lg:px-10">
            <h3 className="font-serif text-3xl font-bold leading-none text-[#d5a033] sm:text-4xl lg:text-[42px]">
              {stat.value}
            </h3>

            <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.25em] text-white sm:text-[11px] sm:tracking-[0.35em]">
              {stat.label}
            </p>

            <p className="mt-2 text-xs leading-5 text-gray-500 sm:text-[13px]">
              {stat.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}