import { BrandInfo } from "../data";

export default function Hero() {
  const { hero, contact } = BrandInfo;

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#1a0f08]"
    >
      {/* Ambient texture layers */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,#8B4513_0%,transparent_60%)] opacity-30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,#5c2d0e_0%,transparent_55%)] opacity-25" />

      {/* Large decorative letter */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 text-[30vw] font-black leading-none select-none pointer-events-none"
        style={{ fontFamily: "'Playfair Display', serif", color: "rgba(139,69,19,0.08)" }}
      >
        MJ
      </div>

      {/* Grain overlay */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Diagonal rule line */}
      <div className="absolute left-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-[#8B4513]/40 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20 grid md:grid-cols-2 gap-16 items-center">
        {/* Left: Text */}
        <div className="space-y-8">
          <div className="inline-flex items-center gap-3 border border-[#8B4513]/50 px-4 py-2 rounded-sm">
            <span className="w-2 h-2 rounded-full bg-[#8B4513] animate-pulse" />
            <span className="text-[#c8956b] text-xs tracking-[0.3em] uppercase">Handcrafted in Ibadan</span>
          </div>

          <h1
            className="text-5xl md:text-6xl lg:text-7xl text-[#f5e6d3] leading-[1.05] font-bold"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {hero.heading.split("with")[0]}
            <span className="text-[#8B4513] italic">with</span>
            {hero.heading.split("with")[1]}
          </h1>

          <p className="text-[#a87858] text-lg leading-relaxed max-w-md" style={{ fontFamily: "'Lora', serif" }}>
            {hero.description}
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="https://wa.me/2348141233056"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 bg-[#8B4513] text-[#f5e6d3] px-8 py-4 text-sm tracking-widest uppercase hover:bg-[#a0522d] transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Order on WhatsApp
            </a>
            <button
              onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
              className="border border-[#8B4513]/60 text-[#d4a574] px-8 py-4 text-sm tracking-widest uppercase hover:border-[#8B4513] hover:text-[#f5e6d3] transition-all duration-300"
            >
              View Collection
            </button>
          </div>

          {/* Stats row */}
          <div className="flex gap-10 pt-4 border-t border-[#8B4513]/20">
            {[["500+", "Orders Done"], ["4+", "Years Crafting"], ["100%", "Genuine Leather"]].map(([num, label]) => (
              <div key={label}>
                <p className="text-2xl font-bold text-[#8B4513]" style={{ fontFamily: "'Playfair Display', serif" }}>{num}</p>
                <p className="text-[#7a5c45] text-xs tracking-widest uppercase">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Visual card */}
        <div className="relative hidden md:block">
          <div className="relative w-full aspect-[4/5] bg-gradient-to-br from-[#2a1508] to-[#1a0f08] border border-[#8B4513]/25 overflow-hidden rounded-sm">
            {/* Abstract leather texture pattern */}
            <div className="absolute inset-0 flex items-center justify-center">
              <svg viewBox="0 0 400 500" className="w-full h-full opacity-30" fill="none" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="200" cy="250" rx="160" ry="200" stroke="#8B4513" strokeWidth="1" />
                <ellipse cx="200" cy="250" rx="120" ry="155" stroke="#a0522d" strokeWidth="0.8" />
                <ellipse cx="200" cy="250" rx="80" ry="108" stroke="#8B4513" strokeWidth="1.2" />
                <line x1="40" y1="250" x2="360" y2="250" stroke="#8B4513" strokeWidth="0.6" />
                <line x1="200" y1="50" x2="200" y2="450" stroke="#8B4513" strokeWidth="0.6" />
                {[...Array(8)].map((_, i) => (
                  <circle key={i} cx={200 + Math.cos(i * Math.PI / 4) * 130} cy={250 + Math.sin(i * Math.PI / 4) * 130} r="4" fill="#8B4513" />
                ))}
              </svg>
            </div>
            {/* Center emblem */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 rounded-full border-2 border-[#8B4513]/60 flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl font-black text-[#8B4513]" style={{ fontFamily: "'Playfair Display', serif" }}>MJ</span>
                </div>
                <p className="text-[#c8956b] tracking-[0.4em] text-xs uppercase">Est. 2020</p>
                <p className="text-[#8B4513]/60 tracking-[0.2em] text-[10px] uppercase mt-1">Ibadan, Nigeria</p>
              </div>
            </div>
            {/* Corner accents */}
            {["top-4 left-4", "top-4 right-4", "bottom-4 left-4", "bottom-4 right-4"].map((pos) => (
              <div key={pos} className={`absolute ${pos} w-6 h-6 border-[#8B4513]/40`}
                style={{ borderTop: pos.includes("top") ? "1px solid" : "none", borderBottom: pos.includes("bottom") ? "1px solid" : "none", borderLeft: pos.includes("left") ? "1px solid" : "none", borderRight: pos.includes("right") ? "1px solid" : "none" }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-[#7a5c45] text-[10px] tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-[#8B4513]/60 to-transparent" />
      </div>
    </section>
  );
}
