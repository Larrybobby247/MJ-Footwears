import { useState, useEffect, useRef } from "react";

// ─── Data ─────────────────────────────────────────────────────────────────────
const BrandInfo = {
  name: "MJ Foot Wears",
  hero: {
    heading: "Step Into Excellence with Handcrafted Perfection",
    description: "Premium, custom-made leather footwear and accessories designed for comfort and style. Handcrafted with love in Ibadan.",
  },
  contact: {
    phone: "+2348141233056",
    whatsapp: "https://wa.me/2348141233056",
    instagram: "https://instagram.com/mj_footwears",
    address: "Ibadan, Oyo State, Nigeria",
    workingDays: "Monday – Saturday (9am – 6pm)",
    footerDesc: "Bespoke leather craftsmanship since 2020. Quality you can walk on.",
  },
};

const WhyChooseUs = [
  { id: 1, title: "Handcrafted", desc: "Meticulously made by skilled artisans.", emoji: "🔨" },
  { id: 2, title: "Premium Leather", desc: "Top-tier materials for long-lasting wear.", emoji: "💎" },
  { id: 3, title: "Bespoke Fit", desc: "Custom sizes, including 43 and above.", emoji: "📏" },
  { id: 4, title: "Local Pride", desc: "Authentically made in Ibadan, Nigeria.", emoji: "📍" },
  { id: 5, title: "7–10 Day Turnaround", desc: "Reliable production for custom orders.", emoji: "⏱" },
];

const Testimonials = [
  { id: 1, name: "Happy Jachi", location: "Lagos", message: "Top notch quality! The shoes fit perfectly. Legit vendor.", rating: 5 },
  { id: 2, name: "Tofunmi", location: "Ibadan", message: "Phenomenal slides. My legs love them! 🔥😍", rating: 5 },
  { id: 3, name: "Bisi O.", location: "Abuja", message: "Got my size 44 right. No stress. Bought over 10 pairs!", rating: 5 },
  { id: 4, name: "Client", location: "PH City", message: "What I ordered is exactly what I got. Trust them fully.", rating: 5 },
];

const Products = [
  { id: 1, name: "Criss-cross Slides", arrival: "top", category: "Men", price: "₦15,000", desc: "Classic casual leather slides." },
  { id: 2, name: "Pearl Women Slides", arrival: "top", category: "Women", price: "₦9,500", desc: "Elegant embellished flats." },
  { id: 3, name: "Corporate Oxfords", arrival: "regular", category: "Men", price: "₦35,000", desc: "Formal bespoke leather shoes." },
  { id: 4, name: "Handstitched Belt", arrival: "regular", category: "Accessory", price: "₦10,000", desc: "Genuine leather waist belt." },
  { id: 5, name: "Leather Mules", arrival: "top", category: "Men", price: "₦25,000", desc: "Stylish half-shoes for ease." },
  { id: 6, name: "Braided Sandals", arrival: "regular", category: "Women", price: "₦12,000", desc: "Intricate strap designs." },
  { id: 7, name: "Single Strap Palm", arrival: "regular", category: "Men", price: "₦14,000", desc: "Minimalist leather palms." },
  { id: 8, name: "Suede Loafers", arrival: "top", category: "Men", price: "₦30,000", desc: "Premium suede formal loafers." },
  { id: 9, name: "Buckle Slides", arrival: "regular", category: "Women", price: "₦11,000", desc: "Chic slides with gold buckles." },
  { id: 10, name: "Two-Tone Palms", arrival: "top", category: "Men", price: "₦16,500", desc: "Contrast leather craftsmanship." },
  { id: 11, name: "Ankle Strap Heels", arrival: "regular", category: "Women", price: "₦22,000", desc: "Handmade comfort block heels." },
  { id: 12, name: "Leather Wallet", arrival: "regular", category: "Accessory", price: "₦8,000", desc: "Slim-fit genuine leather wallet." },
];

// ─── Color palette per category ───────────────────────────────────────────────
const catColors = {
  Men: { bg: "#2a1508", accent: "#8B4513", text: "#d4a574" },
  Women: { bg: "#2a0f1a", accent: "#a03060", text: "#e8a0c0" },
  Accessory: { bg: "#0f2010", accent: "#2d7a3a", text: "#80c880" },
};

// ─── Shoe icon SVG ─────────────────────────────────────────────────────────────
const ShoeIcon = ({ color = "#8B4513" }) => (
  <svg viewBox="0 0 100 60" fill="none" style={{ width: 60, height: 36, opacity: 0.4 }}>
    <path d="M5 45 Q20 20 45 18 Q65 16 88 28 L92 45 Z" stroke={color} strokeWidth="2" fill="none" />
    <path d="M20 35 Q35 22 55 22" stroke={color} strokeWidth="1.5" fill="none" />
    <ellipse cx="15" cy="44" rx="8" ry="4" stroke={color} strokeWidth="1.5" fill="none" />
  </svg>
);

// ─── Stars ────────────────────────────────────────────────────────────────────
const Stars = ({ count }) => (
  <div style={{ display: "flex", gap: 2 }}>
    {[...Array(count)].map((_, i) => (
      <span key={i} style={{ color: "#d4a017", fontSize: 12 }}>★</span>
    ))}
  </div>
);

// ═══════════════════════════════════════════════════════════════════════════════
// NAVBAR
// ═══════════════════════════════════════════════════════════════════════════════
function Navbar({ scrollTo, scrolled }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = ["Home", "Products", "Why Us", "Testimonials", "Contact"];

  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 100,
      background: scrolled ? "rgba(26,15,8,0.97)" : "rgba(26,15,8,0.85)",
      backdropFilter: "blur(12px)",
      borderBottom: "1px solid rgba(139,69,19,0.25)",
      transition: "all 0.3s",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }} onClick={() => scrollTo("home")}>
          <div style={{ width: 38, height: 38, borderRadius: "50%", background: "#8B4513", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#f5e6d3", fontWeight: 900, fontSize: 13, fontFamily: "Georgia, serif" }}>MJ</span>
          </div>
          <div>
            <div style={{ color: "#f5e6d3", fontWeight: 700, fontSize: 16, fontFamily: "Georgia, serif", letterSpacing: "0.02em" }}>MJ Foot Wears</div>
            <div style={{ color: "#c8956b", fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase" }}>Ibadan · Est. 2020</div>
          </div>
        </div>

        {/* Desktop Links */}
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          {links.map(l => (
            <button key={l} onClick={() => scrollTo(l)}
              style={{ background: "none", border: "none", color: "#d4a574", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", cursor: "pointer", padding: "4px 0", fontFamily: "inherit" }}>
              {l}
            </button>
          ))}
          <a href="https://wa.me/2348141233056" target="_blank" rel="noreferrer"
            style={{ background: "#8B4513", color: "#f5e6d3", padding: "8px 18px", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none" }}>
            Order Now
          </a>
        </div>
      </div>
    </nav>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// HERO
// ═══════════════════════════════════════════════════════════════════════════════
function Hero({ scrollTo }) {
  return (
    <section id="home" style={{ background: "#1a0f08", minHeight: "92vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden" }}>
      {/* Radial glow */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 15% 55%, rgba(139,69,19,0.35) 0%, transparent 60%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 85% 20%, rgba(92,45,14,0.2) 0%, transparent 55%)", pointerEvents: "none" }} />

      {/* Giant bg letters */}
      <div style={{ position: "absolute", right: -20, top: "50%", transform: "translateY(-50%)", fontSize: "28vw", fontFamily: "Georgia, serif", fontWeight: 900, color: "rgba(139,69,19,0.06)", lineHeight: 1, userSelect: "none", pointerEvents: "none" }}>MJ</div>

      {/* Left accent line */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1, height: "100%", background: "linear-gradient(to bottom, transparent, rgba(139,69,19,0.4), transparent)" }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 24px 60px", display: "flex", alignItems: "center", gap: 60, width: "100%", position: "relative", zIndex: 1 }}>
        {/* Left */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, border: "1px solid rgba(139,69,19,0.5)", padding: "7px 16px", marginBottom: 28 }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#8B4513", display: "inline-block", animation: "pulse 2s infinite" }} />
            <span style={{ color: "#c8956b", fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase" }}>Handcrafted in Ibadan</span>
          </div>

          <h1 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(36px, 5vw, 64px)", color: "#f5e6d3", lineHeight: 1.08, fontWeight: 700, marginBottom: 24 }}>
            Step Into Excellence<br />
            <span style={{ color: "#8B4513", fontStyle: "italic" }}>with</span>{" "}
            Handcrafted<br />Perfection
          </h1>

          <p style={{ color: "#a87858", fontSize: 16, lineHeight: 1.7, maxWidth: 440, marginBottom: 36, fontFamily: "Georgia, serif" }}>
            {BrandInfo.hero.description}
          </p>

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 48 }}>
            <a href="https://wa.me/2348141233056" target="_blank" rel="noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "#8B4513", color: "#f5e6d3", padding: "14px 28px", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none" }}>
              <WhatsAppIcon /> Order on WhatsApp
            </a>
            <button onClick={() => scrollTo("Products")}
              style={{ background: "none", border: "1px solid rgba(139,69,19,0.55)", color: "#d4a574", padding: "14px 28px", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", fontFamily: "inherit" }}>
              View Collection
            </button>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: 36, borderTop: "1px solid rgba(139,69,19,0.2)", paddingTop: 24 }}>
            {[["500+", "Orders Done"], ["4+", "Years Crafting"], ["100%", "Genuine Leather"]].map(([n, l]) => (
              <div key={l}>
                <div style={{ color: "#8B4513", fontSize: 24, fontWeight: 700, fontFamily: "Georgia, serif" }}>{n}</div>
                <div style={{ color: "#7a5c45", fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right visual card */}
        <div style={{ flex: "0 0 380px", maxWidth: 380, display: "flex" }}>
          <div style={{ width: "100%", aspectRatio: "4/5", background: "linear-gradient(135deg, #2a1508, #1a0f08)", border: "1px solid rgba(139,69,19,0.25)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
            {/* Concentric circles */}
            {[160, 120, 80, 40].map((r, i) => (
              <div key={i} style={{ position: "absolute", width: r * 2, height: r * 2.5, borderRadius: "50%", border: "1px solid rgba(139,69,19,0.15)", top: "50%", left: "50%", transform: "translate(-50%,-50%)" }} />
            ))}
            {/* Cross lines */}
            <div style={{ position: "absolute", width: "70%", height: 1, background: "rgba(139,69,19,0.15)", top: "50%", left: "50%", transform: "translate(-50%,-50%)" }} />
            <div style={{ position: "absolute", height: "70%", width: 1, background: "rgba(139,69,19,0.15)", top: "50%", left: "50%", transform: "translate(-50%,-50%)" }} />
            {/* Center emblem */}
            <div style={{ position: "relative", zIndex: 2, textAlign: "center" }}>
              <div style={{ width: 96, height: 96, borderRadius: "50%", border: "2px solid rgba(139,69,19,0.6)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}>
                <span style={{ fontSize: 36, fontWeight: 900, color: "#8B4513", fontFamily: "Georgia, serif" }}>MJ</span>
              </div>
              <div style={{ color: "#c8956b", fontSize: 10, letterSpacing: "0.35em", textTransform: "uppercase" }}>Est. 2020</div>
              <div style={{ color: "rgba(139,69,19,0.5)", fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", marginTop: 4 }}>Ibadan, Nigeria</div>
            </div>
            {/* Corner accents */}
            {[
              { top: 12, left: 12, borderTop: "1px solid rgba(139,69,19,0.45)", borderLeft: "1px solid rgba(139,69,19,0.45)" },
              { top: 12, right: 12, borderTop: "1px solid rgba(139,69,19,0.45)", borderRight: "1px solid rgba(139,69,19,0.45)" },
              { bottom: 12, left: 12, borderBottom: "1px solid rgba(139,69,19,0.45)", borderLeft: "1px solid rgba(139,69,19,0.45)" },
              { bottom: 12, right: 12, borderBottom: "1px solid rgba(139,69,19,0.45)", borderRight: "1px solid rgba(139,69,19,0.45)" },
            ].map((s, i) => (
              <div key={i} style={{ position: "absolute", width: 24, height: 24, ...s }} />
            ))}
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div style={{ position: "absolute", bottom: 24, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
        <span style={{ color: "#7a5c45", fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase" }}>Scroll</span>
        <div style={{ width: 1, height: 28, background: "linear-gradient(to bottom, rgba(139,69,19,0.6), transparent)" }} />
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// PRODUCTS
// ═══════════════════════════════════════════════════════════════════════════════
function ProductsSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeFilter, setActiveFilter] = useState("All");
  const categories = ["All", "Men", "Women", "Accessory"];
  const filters = ["All", "Top Arrivals", "Regular"];

  const filtered = Products.filter(p => {
    const catOk = activeCategory === "All" || p.category === activeCategory;
    const filterOk = activeFilter === "All" || (activeFilter === "Top Arrivals" && p.arrival === "top") || (activeFilter === "Regular" && p.arrival === "regular");
    return catOk && filterOk;
  });

  return (
    <section id="products" style={{ background: "#f5ede4", padding: "80px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div style={{ color: "#8B4513", fontSize: 10, letterSpacing: "0.4em", textTransform: "uppercase", fontWeight: 500, marginBottom: 12 }}>Our Collection</div>
          <h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(28px, 4vw, 44px)", color: "#1a0f08", fontWeight: 700, marginBottom: 16 }}>Crafted for Every Step</h2>
          <div style={{ width: 56, height: 1, background: "#8B4513", margin: "0 auto" }} />
        </div>

        {/* Category Tabs */}
        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginBottom: 14 }}>
          {categories.map(c => (
            <button key={c} onClick={() => setActiveCategory(c)}
              style={{ padding: "8px 22px", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer", border: "1px solid", transition: "all 0.2s", fontFamily: "inherit",
                background: activeCategory === c ? "#8B4513" : "transparent",
                color: activeCategory === c ? "#f5e6d3" : "#8B4513",
                borderColor: activeCategory === c ? "#8B4513" : "rgba(139,69,19,0.4)" }}>
              {c}
            </button>
          ))}
        </div>

        {/* Sub-filter pills */}
        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginBottom: 40 }}>
          {filters.map(f => (
            <button key={f} onClick={() => setActiveFilter(f)}
              style={{ padding: "5px 16px", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", borderRadius: 999, border: "none", transition: "all 0.2s", fontFamily: "inherit",
                background: activeFilter === f ? "#1a0f08" : "rgba(26,15,8,0.1)",
                color: activeFilter === f ? "#f5e6d3" : "#1a0f08" }}>
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 20 }}>
          {filtered.map(p => <ProductCard key={p.id} product={p} />)}
        </div>

        {filtered.length === 0 && (
          <p style={{ textAlign: "center", color: "#a87858", padding: "64px 0", fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase" }}>No products found.</p>
        )}

        {/* CTA */}
        <div style={{ textAlign: "center", marginTop: 56 }}>
          <p style={{ color: "#7a5c45", marginBottom: 16, fontFamily: "Georgia, serif", fontSize: 15 }}>Don't see your style? We do fully custom orders.</p>
          <a href="https://wa.me/2348141233056" target="_blank" rel="noreferrer"
            style={{ display: "inline-block", background: "#1a0f08", color: "#f5e6d3", padding: "14px 36px", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none" }}>
            Request Custom Order
          </a>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product }) {
  const [hovered, setHovered] = useState(false);
  const c = catColors[product.category] || catColors.Men;

  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ background: "#fff", overflow: "hidden", boxShadow: hovered ? "0 12px 40px rgba(26,15,8,0.15)" : "0 2px 12px rgba(26,15,8,0.06)", transition: "all 0.3s", transform: hovered ? "translateY(-2px)" : "none" }}>
      {/* Image area */}
      <div style={{ aspectRatio: "1", background: `linear-gradient(135deg, ${c.bg}, ${c.accent}22)`, position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
        {product.arrival === "top" && (
          <div style={{ position: "absolute", top: 10, left: 10, background: "#8B4513", color: "#f5e6d3", fontSize: 8, letterSpacing: "0.15em", textTransform: "uppercase", padding: "4px 8px", zIndex: 2 }}>
            Top Arrival
          </div>
        )}
        <ShoeIcon color={c.accent} />
        <div style={{ position: "absolute", fontSize: 32, fontWeight: 900, color: "rgba(255,255,255,0.08)", fontFamily: "Georgia, serif" }}>
          {product.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
        </div>
        {hovered && (
          <div style={{ position: "absolute", inset: 0, background: "rgba(139,69,19,0.18)", display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 14 }}>
            <a href="https://wa.me/2348141233056" target="_blank" rel="noreferrer"
              style={{ background: "#f5e6d3", color: "#1a0f08", padding: "8px 22px", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none" }}>
              Order Now
            </a>
          </div>
        )}
      </div>
      {/* Info */}
      <div style={{ padding: 16 }}>
        <div style={{ color: "#a87858", fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 4 }}>{product.category}</div>
        <div style={{ color: "#1a0f08", fontWeight: 600, fontSize: 14, marginBottom: 4, fontFamily: "Georgia, serif" }}>{product.name}</div>
        <div style={{ color: "#7a5c45", fontSize: 12, marginBottom: 12 }}>{product.desc}</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ color: "#8B4513", fontWeight: 700, fontSize: 16, fontFamily: "Georgia, serif" }}>{product.price}</span>
          <a href="https://wa.me/2348141233056" target="_blank" rel="noreferrer"
            style={{ border: "1px solid rgba(139,69,19,0.4)", color: "#8B4513", padding: "4px 12px", fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none" }}>
            Order
          </a>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// WHY US
// ═══════════════════════════════════════════════════════════════════════════════
function WhyUs() {
  return (
    <section id="why-us" style={{ background: "#1a0f08", padding: "80px 0", position: "relative", overflow: "hidden" }}>
      {/* bg circles */}
      {[300, 500, 700].map((s, i) => (
        <div key={i} style={{ position: "absolute", width: s, height: s, borderRadius: "50%", border: "1px solid rgba(139,69,19,0.08)", top: "50%", left: "50%", transform: "translate(-50%,-50%)", pointerEvents: "none" }} />
      ))}

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{ color: "#8B4513", fontSize: 10, letterSpacing: "0.4em", textTransform: "uppercase", marginBottom: 12 }}>Why MJ?</div>
          <h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(28px, 4vw, 44px)", color: "#f5e6d3", fontWeight: 700, marginBottom: 16 }}>The MJ Difference</h2>
          <div style={{ width: 56, height: 1, background: "#8B4513", margin: "0 auto 16px" }} />
          <p style={{ color: "#a87858", maxWidth: 480, margin: "0 auto", fontSize: 15, lineHeight: 1.7, fontFamily: "Georgia, serif" }}>
            Every pair is a promise — of quality, fit, and craftsmanship you can feel with every step.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 16 }}>
          {WhyChooseUs.map((item, i) => (
            <WhyCard key={item.id} item={item} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div style={{ marginTop: 48, border: "1px solid rgba(139,69,19,0.3)", background: "rgba(139,69,19,0.08)", padding: 28, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, flexWrap: "wrap" }}>
          <div>
            <div style={{ color: "#f5e6d3", fontSize: 18, fontWeight: 600, fontFamily: "Georgia, serif", marginBottom: 6 }}>Ready to craft your perfect pair?</div>
            <div style={{ color: "#a87858", fontSize: 13 }}>Custom sizes available — including size 43 and above.</div>
          </div>
          <a href="https://wa.me/2348141233056" target="_blank" rel="noreferrer"
            style={{ background: "#8B4513", color: "#f5e6d3", padding: "12px 28px", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none", whiteSpace: "nowrap" }}>
            Start Custom Order
          </a>
        </div>
      </div>
    </section>
  );
}

function WhyCard({ item, index }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ border: `1px solid rgba(139,69,19,${hovered ? 0.8 : 0.25})`, background: `rgba(42,21,8,${hovered ? 0.8 : 0.4})`, padding: 28, textAlign: "center", position: "relative", transition: "all 0.3s", cursor: "default" }}>
      <div style={{ position: "absolute", top: 12, right: 14, color: "rgba(139,69,19,0.15)", fontSize: 28, fontWeight: 900, fontFamily: "Georgia, serif" }}>
        {String(index + 1).padStart(2, "0")}
      </div>
      <div style={{ width: 52, height: 52, borderRadius: "50%", border: `1px solid rgba(139,69,19,${hovered ? 1 : 0.4})`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", background: hovered ? "rgba(139,69,19,0.1)" : "transparent", transition: "all 0.3s", fontSize: 22 }}>
        {item.emoji}
      </div>
      <div style={{ color: "#f5e6d3", fontWeight: 600, fontSize: 15, marginBottom: 8, fontFamily: "Georgia, serif" }}>{item.title}</div>
      <div style={{ color: "#a87858", fontSize: 12, lineHeight: 1.6 }}>{item.desc}</div>
      <div style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", height: 1, background: "#8B4513", transition: "width 0.4s", width: hovered ? "60%" : 0 }} />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// TESTIMONIALS
// ═══════════════════════════════════════════════════════════════════════════════
function TestimonialsSection() {
  return (
    <section id="testimonials" style={{ background: "#f5ede4", padding: "80px 0", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: -40, left: -20, fontSize: "16rem", fontFamily: "Georgia, serif", color: "rgba(139,69,19,0.05)", lineHeight: 1, userSelect: "none", pointerEvents: "none" }}>"</div>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div style={{ color: "#8B4513", fontSize: 10, letterSpacing: "0.4em", textTransform: "uppercase", marginBottom: 12 }}>Client Stories</div>
          <h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(28px, 4vw, 44px)", color: "#1a0f08", fontWeight: 700, marginBottom: 16 }}>Worn & Loved Across Nigeria</h2>
          <div style={{ width: 56, height: 1, background: "#8B4513", margin: "0 auto" }} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 20 }}>
          {Testimonials.map(t => <TestimonialCard key={t.id} t={t} />)}
        </div>

        {/* Summary */}
        <div style={{ marginTop: 40, background: "#1a0f08", padding: "24px 32px", display: "flex", justifyContent: "center", gap: 48, flexWrap: "wrap" }}>
          {[["5.0", "Average Rating"], ["100%", "Real Customers"], ["All Nigeria", "We Ship Nationwide"]].map(([v, l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ color: "#8B4513", fontSize: 22, fontWeight: 700, fontFamily: "Georgia, serif" }}>{v}</div>
              <div style={{ color: "#a87858", fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ t }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ background: "#fff", border: `1px solid ${hovered ? "rgba(139,69,19,0.5)" : "#e8d5c0"}`, boxShadow: hovered ? "0 8px 32px rgba(26,15,8,0.1)" : "none", padding: 24, display: "flex", flexDirection: "column", justifyContent: "space-between", transition: "all 0.3s", minHeight: 180 }}>
      <div>
        <div style={{ width: 30, height: 30, borderRadius: "50%", background: "rgba(139,69,19,0.1)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
          <span style={{ color: "#8B4513", fontSize: 14 }}>❝</span>
        </div>
        <p style={{ color: "#4a2f1a", fontSize: 14, lineHeight: 1.7, fontStyle: "italic", fontFamily: "Georgia, serif", marginBottom: 16 }}>"{t.message}"</p>
      </div>
      <div style={{ borderTop: "1px solid #e8d5c0", paddingTop: 12, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ color: "#1a0f08", fontWeight: 600, fontSize: 14, fontFamily: "Georgia, serif" }}>{t.name}</div>
          <div style={{ color: "#a87858", fontSize: 11 }}>{t.location}</div>
        </div>
        <Stars count={t.rating} />
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// CONTACT
// ═══════════════════════════════════════════════════════════════════════════════
function Contact() {
  return (
    <section id="contact" style={{ background: "#1a0f08", padding: "80px 0", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 100%, rgba(139,69,19,0.15) 0%, transparent 60%)", pointerEvents: "none" }} />
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, position: "relative", zIndex: 1 }}>
        {/* Left */}
        <div>
          <div style={{ color: "#8B4513", fontSize: 10, letterSpacing: "0.4em", textTransform: "uppercase", marginBottom: 16 }}>Get In Touch</div>
          <h2 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(28px, 3vw, 40px)", color: "#f5e6d3", fontWeight: 700, lineHeight: 1.2, marginBottom: 20 }}>
            Order Your Perfect Pair Today
          </h2>
          <div style={{ width: 56, height: 1, background: "#8B4513", marginBottom: 20 }} />
          <p style={{ color: "#a87858", lineHeight: 1.7, fontFamily: "Georgia, serif", marginBottom: 32 }}>
            Reach out via WhatsApp or Instagram to place an order, request your size, or ask about custom leather work. We respond fast — usually within the hour.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <ContactRow icon={<WhatsAppIcon />} label="WhatsApp" value="+2348141233056" href="https://wa.me/2348141233056" borderColor="rgba(37,211,102,0.4)" iconColor="#25D366" />
            <ContactRow icon={<InstaIcon />} label="Instagram" value="@mj_footwears" href="https://instagram.com/mj_footwears" borderColor="rgba(225,48,108,0.4)" iconColor="#E1306C" />
            <ContactRow icon={<PinIcon />} label="Location" value="Ibadan, Oyo State, Nigeria" href={null} borderColor="rgba(212,165,116,0.3)" iconColor="#d4a574" />
            <ContactRow icon={<ClockIcon />} label="Working Hours" value="Monday – Saturday (9am – 6pm)" href={null} borderColor="rgba(212,165,116,0.3)" iconColor="#d4a574" />
          </div>
        </div>

        {/* Right */}
        <div>
          <div style={{ border: "1px solid rgba(139,69,19,0.3)", background: "rgba(42,21,8,0.5)", padding: 36, position: "relative" }}>
            {/* Corner accents */}
            {[{ top: 0, left: 0, borderTop: "1px solid rgba(139,69,19,0.5)", borderLeft: "1px solid rgba(139,69,19,0.5)" },
              { top: 0, right: 0, borderTop: "1px solid rgba(139,69,19,0.5)", borderRight: "1px solid rgba(139,69,19,0.5)" },
              { bottom: 0, left: 0, borderBottom: "1px solid rgba(139,69,19,0.5)", borderLeft: "1px solid rgba(139,69,19,0.5)" },
              { bottom: 0, right: 0, borderBottom: "1px solid rgba(139,69,19,0.5)", borderRight: "1px solid rgba(139,69,19,0.5)" }
            ].map((s, i) => (
              <div key={i} style={{ position: "absolute", width: 20, height: 20, ...s }} />
            ))}

            <div style={{ textAlign: "center", marginBottom: 28 }}>
              <div style={{ width: 64, height: 64, borderRadius: "50%", border: "2px solid rgba(139,69,19,0.6)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                <span style={{ fontSize: 22, fontWeight: 900, color: "#8B4513", fontFamily: "Georgia, serif" }}>MJ</span>
              </div>
              <div style={{ color: "#f5e6d3", fontSize: 20, fontWeight: 600, fontFamily: "Georgia, serif", marginBottom: 8 }}>Need a Custom Size?</div>
              <p style={{ color: "#a87858", fontSize: 13, lineHeight: 1.7, fontFamily: "Georgia, serif" }}>
                We specialise in bespoke sizes — especially 43, 44, 45 and above. Just send your measurements on WhatsApp.
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 28 }}>
              {["Share your shoe size", "Choose your preferred style", "Confirm and pay", "Receive in 7–10 days"].map((step, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: "rgba(139,69,19,0.2)", border: "1px solid rgba(139,69,19,0.5)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ color: "#8B4513", fontSize: 12, fontWeight: 700 }}>{i + 1}</span>
                  </div>
                  <span style={{ color: "#c8956b", fontSize: 13 }}>{step}</span>
                </div>
              ))}
            </div>

            <a href="https://wa.me/2348141233056" target="_blank" rel="noreferrer"
              style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, width: "100%", background: "#8B4513", color: "#f5e6d3", padding: "14px", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none", boxSizing: "border-box" }}>
              <WhatsAppIcon /> Chat with Us Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({ icon, label, value, href, borderColor, iconColor }) {
  const content = (
    <div style={{ display: "flex", alignItems: "center", gap: 14, border: `1px solid ${borderColor}`, background: `${borderColor.replace("0.4", "0.05").replace("0.3", "0.05")}`, padding: "12px 16px", transition: "all 0.2s" }}>
      <span style={{ color: iconColor, display: "flex", flexShrink: 0, width: 18, height: 18 }}>{icon}</span>
      <div style={{ flex: 1 }}>
        <div style={{ color: "#7a5c45", fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase" }}>{label}</div>
        <div style={{ color: "#f5e6d3", fontSize: 13 }}>{value}</div>
      </div>
      {href && <span style={{ color: "#7a5c45", fontSize: 12 }}>↗</span>}
    </div>
  );
  return href ? <a href={href} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>{content}</a> : content;
}

// ═══════════════════════════════════════════════════════════════════════════════
// FOOTER
// ═══════════════════════════════════════════════════════════════════════════════
function Footer({ scrollTo }) {
  const links = [["home", "Home"], ["products", "Products"], ["why-us", "Why Choose Us"], ["testimonials", "Testimonials"], ["contact", "Contact"]];
  return (
    <footer style={{ background: "#0d0603", color: "#7a5c45", padding: "56px 0 24px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1.2fr", gap: 40, paddingBottom: 40, borderBottom: "1px solid rgba(139,69,19,0.2)" }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#8B4513", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ color: "#f5e6d3", fontWeight: 900, fontSize: 12, fontFamily: "Georgia, serif" }}>MJ</span>
              </div>
              <span style={{ color: "#f5e6d3", fontWeight: 700, fontSize: 16, fontFamily: "Georgia, serif" }}>MJ Foot Wears</span>
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.7, fontFamily: "Georgia, serif", marginBottom: 16 }}>{BrandInfo.contact.footerDesc}</p>
            <div style={{ display: "flex", gap: 10 }}>
              {[["https://wa.me/2348141233056", <WhatsAppIcon />, "WhatsApp"], ["https://instagram.com/mj_footwears", <InstaIcon />, "Instagram"]].map(([href, icon, label]) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                  style={{ width: 34, height: 34, borderRadius: "50%", border: "1px solid rgba(139,69,19,0.4)", display: "flex", alignItems: "center", justifyContent: "center", color: "#7a5c45", textDecoration: "none" }}>
                  <span style={{ display: "flex", width: 14, height: 14 }}>{icon}</span>
                </a>
              ))}
            </div>
          </div>
          {/* Quick Links */}
          <div>
            <div style={{ color: "#f5e6d3", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 18 }}>Quick Links</div>
            {links.map(([id, label]) => (
              <button key={id} onClick={() => scrollTo(label)}
                style={{ display: "block", background: "none", border: "none", color: "#7a5c45", fontSize: 13, cursor: "pointer", textAlign: "left", padding: "5px 0", fontFamily: "inherit" }}>
                {label}
              </button>
            ))}
          </div>
          {/* Contact */}
          <div>
            <div style={{ color: "#f5e6d3", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 18 }}>Contact Us</div>
            <div style={{ fontSize: 13, display: "flex", flexDirection: "column", gap: 10 }}>
              <span>📍 {BrandInfo.contact.address}</span>
              <span>⏱ {BrandInfo.contact.workingDays}</span>
              <a href={`tel:${BrandInfo.contact.phone}`} style={{ color: "#7a5c45", textDecoration: "none" }}>📞 {BrandInfo.contact.phone}</a>
            </div>
          </div>
        </div>
        <div style={{ paddingTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, fontSize: 12 }}>
          <span>© {new Date().getFullYear()} MJ Foot Wears. All rights reserved.</span>
          <span style={{ color: "rgba(139,69,19,0.5)", fontStyle: "italic", fontFamily: "Georgia, serif" }}>"Quality you can walk on."</span>
        </div>
      </div>
    </footer>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ICONS (inline SVG to avoid FA dependency in preview)
// ═══════════════════════════════════════════════════════════════════════════════
const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "100%", height: "100%" }}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);
const InstaIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "100%", height: "100%" }}>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);
const PinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} style={{ width: "100%", height: "100%" }}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
  </svg>
);
const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} style={{ width: "100%", height: "100%" }}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
  </svg>
);

// ═══════════════════════════════════════════════════════════════════════════════
// APP ROOT
// ═══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onScroll = () => setScrolled(el.scrollTop > 50);
    el.addEventListener("scroll", onScroll);
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (name) => {
    const idMap = { "Home": "home", "Products": "products", "Why Us": "why-us", "Testimonials": "testimonials", "Contact": "contact" };
    const id = idMap[name] || name.toLowerCase().replace(/\s+/g, "-");
    const el = containerRef.current?.querySelector(`#${id}`);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div ref={containerRef}
      style={{ height: "100vh", overflowY: "auto", fontFamily: "system-ui, sans-serif", scrollBehavior: "smooth" }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        a { cursor: pointer; }
        button { cursor: pointer; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #1a0f08; }
        ::-webkit-scrollbar-thumb { background: #8B4513; border-radius: 3px; }
      `}</style>
      <Navbar scrollTo={scrollTo} scrolled={scrolled} />
      <Hero scrollTo={scrollTo} />
      <ProductsSection />
      <WhyUs />
      <TestimonialsSection />
      <Contact />
      <Footer scrollTo={scrollTo} />
    </div>
  );
}
