import { useState } from "react";
import { Products } from "../data";

const categories = ["All", "Men", "Women", "Accessory"];
const filters = ["All", "Top Arrivals", "Regular"];

export default function ProductsSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = Products.filter((p) => {
    const catMatch = activeCategory === "All" || p.category === activeCategory;
    const filterMatch =
      activeFilter === "All" ||
      (activeFilter === "Top Arrivals" && p.arrival === "top") ||
      (activeFilter === "Regular" && p.arrival === "regular");
    return catMatch && filterMatch;
  });

  return (
    <section id="products" className="bg-[#f5ede4] py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <p className="text-[#8B4513] text-xs tracking-[0.4em] uppercase font-medium">Our Collection</p>
          <h2
            className="text-4xl md:text-5xl text-[#1a0f08] font-bold"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Crafted for Every Step
          </h2>
          <div className="w-16 h-px bg-[#8B4513] mx-auto" />
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-3 justify-center mb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 text-sm tracking-widest uppercase transition-all duration-200 border ${
                activeCategory === cat
                  ? "bg-[#8B4513] text-[#f5e6d3] border-[#8B4513]"
                  : "border-[#8B4513]/40 text-[#8B4513] hover:border-[#8B4513]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sub-filter pills */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-1.5 text-xs tracking-widest uppercase rounded-full transition-all duration-200 ${
                activeFilter === f
                  ? "bg-[#1a0f08] text-[#f5e6d3]"
                  : "bg-[#1a0f08]/10 text-[#1a0f08] hover:bg-[#1a0f08]/20"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-[#a87858] py-16 text-sm tracking-widest uppercase">No products found.</p>
        )}

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-[#7a5c45] mb-4 text-sm" style={{ fontFamily: "'Lora', serif" }}>
            Don't see your style? We do fully custom orders.
          </p>
          <a
            href="https://wa.me/2348141233056"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 bg-[#1a0f08] text-[#f5e6d3] px-10 py-4 text-sm tracking-widest uppercase hover:bg-[#8B4513] transition-all duration-300"
          >
            Request Custom Order
          </a>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product }) {
  const isTop = product.arrival === "top";

  // Placeholder gradient based on category for demo (real project uses image imports)
  const gradients = {
    Men: "from-[#3d1f0a] to-[#5c2d0e]",
    Women: "from-[#3d1a1a] to-[#6b2d2d]",
    Accessory: "from-[#1a2d1a] to-[#2d4a1a]",
  };

  return (
    <div className="group relative bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-400">
      {/* Badge */}
      {isTop && (
        <div className="absolute top-3 left-3 z-10 bg-[#8B4513] text-[#f5e6d3] text-[9px] tracking-widest uppercase px-2 py-1">
          Top Arrival
        </div>
      )}

      {/* Image placeholder (replace with <img src={product.image}> in real app) */}
      <div className={`aspect-square bg-gradient-to-br ${gradients[product.category] || gradients.Men} relative overflow-hidden`}>
        <img src={product.image} alt="" />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-[#8B4513]/0 group-hover:bg-[#8B4513]/20 transition-all duration-300 flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100">
          <a
            href="https://wa.me/2348141233056"
            target="_blank"
            rel="noreferrer"
            className="bg-[#f5e6d3] text-[#1a0f08] px-6 py-2 text-xs tracking-widest uppercase translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
          >
            Order Now
          </a>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-[#a87858] text-[10px] tracking-widest uppercase mb-1">{product.category}</p>
        <h3 className="text-[#1a0f08] font-semibold text-sm mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
          {product.name}
        </h3>
        <p className="text-[#7a5c45] text-xs mb-3">{product.desc}</p>
        <div className="flex items-center justify-between">
          <span className="text-[#8B4513] font-bold text-base" style={{ fontFamily: "'Playfair Display', serif" }}>
            {product.price}
          </span>
          <a
            href="https://wa.me/2348141233056"
            target="_blank"
            rel="noreferrer"
            className="text-[8px] tracking-widest uppercase text-[#8B4513] border border-[#8B4513]/40 px-3 py-1 hover:bg-[#8B4513] hover:text-white transition-all duration-200"
          >
            Order
          </a>
        </div>
      </div>
    </div>
  );
}
