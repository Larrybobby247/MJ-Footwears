import { useState, useEffect } from "react";
import { BrandInfo } from "../data";

const navLinks = ["Home", "Products", "Why Us", "Testimonials", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id.toLowerCase().replace(" ", "-"));
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#1a0f08]/95 backdrop-blur-md shadow-2xl py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollTo("home")}>
          <div className="w-10 h-10 rounded-full bg-[#8B4513] flex items-center justify-center">
            <span className="text-[#f5e6d3] font-black text-sm tracking-tight">MJ</span>
          </div>
          <div>
            <p className="text-[#f5e6d3] font-bold text-lg leading-none tracking-wide" style={{ fontFamily: "'Playfair Display', serif" }}>
              MJ Foot Wears
            </p>
            <p className="text-[#c8956b] text-[10px] tracking-[0.2em] uppercase">Ibadan · Est. 2020</p>
          </div>
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link}>
              <button
                onClick={() => scrollTo(link)}
                className="text-[#d4a574] text-sm tracking-widest uppercase hover:text-[#f5e6d3] transition-colors duration-200 relative group"
              >
                {link}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#8B4513] group-hover:w-full transition-all duration-300" />
              </button>
            </li>
          ))}
          <li>
            <a
              href={`https://wa.me/2348141233056`}
              target="_blank"
              rel="noreferrer"
              className="bg-[#8B4513] text-[#f5e6d3] px-5 py-2 text-xs tracking-widest uppercase rounded hover:bg-[#a0522d] transition-colors duration-200"
            >
              Order Now
            </a>
          </li>
        </ul>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-[#d4a574] transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-[#d4a574] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-[#d4a574] transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-400 ${menuOpen ? "max-h-80" : "max-h-0"}`}>
        <div className="bg-[#1a0f08]/98 px-6 py-4 flex flex-col gap-4 border-t border-[#8B4513]/30">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="text-[#d4a574] text-sm tracking-widest uppercase text-left hover:text-[#f5e6d3] transition-colors"
            >
              {link}
            </button>
          ))}
          <a
            href="https://wa.me/2348141233056"
            target="_blank"
            rel="noreferrer"
            className="bg-[#8B4513] text-[#f5e6d3] px-5 py-2 text-xs tracking-widest uppercase rounded text-center"
          >
            Order Now
          </a>
        </div>
      </div>
    </nav>
  );
}
