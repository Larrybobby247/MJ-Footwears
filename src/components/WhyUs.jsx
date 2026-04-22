import { library } from "@fortawesome/fontawesome-svg-core";
import { faHammer, faGem, faRulerCombined, faMapMarkerAlt, faClock } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { WhyChooseUs } from "../data";

library.add(faHammer, faGem, faRulerCombined, faMapMarkerAlt, faClock);

const iconMap = {
  hammer:   faHammer,
  gem:      faGem,
  ruler:    faRulerCombined,
  "map-pin": faMapMarkerAlt,
  clock:    faClock,
};

export default function WhyUs() {
  return (
    <section id="why-us" className="bg-[#1a0f08] py-24 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        {[...Array(6)].map((_, i) => (
          <div key={i}
            className="absolute rounded-full border border-[#8B4513]"
            style={{ width: `${(i + 1) * 15}vw`, height: `${(i + 1) * 15}vw`, top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <p className="text-[#8B4513] text-xs tracking-[0.4em] uppercase font-medium">Why MJ?</p>
          <h2
            className="text-4xl md:text-5xl text-[#f5e6d3] font-bold"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            The MJ Difference
          </h2>
          <div className="w-16 h-px bg-[#8B4513] mx-auto" />
          <p className="text-[#a87858] max-w-xl mx-auto text-sm leading-relaxed" style={{ fontFamily: "'Lora', serif" }}>
            Every pair is a promise — of quality, fit, and craftsmanship you can feel with every step.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {WhyChooseUs.map((item, i) => (
            <div
              key={item.id}
              className="group relative border border-[#8B4513]/25 hover:border-[#8B4513]/80 bg-[#2a1508]/40 hover:bg-[#2a1508]/80 p-8 text-center transition-all duration-400 cursor-default"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {/* Number */}
              <div className="absolute top-4 right-4 text-[#8B4513]/20 text-4xl font-black leading-none" style={{ fontFamily: "'Playfair Display', serif" }}>
                {String(i + 1).padStart(2, "0")}
              </div>

              {/* Icon */}
              <div className="w-14 h-14 rounded-full border border-[#8B4513]/40 group-hover:border-[#8B4513] flex items-center justify-center mx-auto mb-5 transition-all duration-300 group-hover:bg-[#8B4513]/10">
                <FontAwesomeIcon icon={iconMap[item.icon]} className="text-[#8B4513] text-xl" />
              </div>

              <h3
                className="text-[#f5e6d3] font-semibold text-base mb-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {item.title}
              </h3>
              <p className="text-[#a87858] text-xs leading-relaxed">{item.desc}</p>

              {/* Bottom accent on hover */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-[#8B4513] group-hover:w-3/4 transition-all duration-400" />
            </div>
          ))}
        </div>

        {/* Bottom banner */}
        <div className="mt-16 border border-[#8B4513]/30 bg-[#8B4513]/10 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-[#f5e6d3] text-lg font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
              Ready to craft your perfect pair?
            </p>
            <p className="text-[#a87858] text-sm mt-1">Custom sizes available — including size 43 and above.</p>
          </div>
          <a
            href="https://wa.me/2348141233056"
            target="_blank"
            rel="noreferrer"
            className="shrink-0 bg-[#8B4513] text-[#f5e6d3] px-8 py-3 text-sm tracking-widest uppercase hover:bg-[#a0522d] transition-colors duration-200"
          >
            Start Custom Order
          </a>
        </div>
      </div>
    </section>
  );
}
