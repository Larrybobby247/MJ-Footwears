import { Testimonials } from "../data";

function StarRating({ count }) {
  return (
    <div className="flex gap-1">
      {[...Array(count)].map((_, i) => (
        <svg key={i} className="w-3.5 h-3.5 text-[#d4a017]" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-[#f5ede4] py-24 relative overflow-hidden">
      {/* Decorative quote mark */}
      <div
        className="absolute top-0 left-0 text-[20rem] leading-none text-[#8B4513]/5 font-serif select-none pointer-events-none"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        "
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <p className="text-[#8B4513] text-xs tracking-[0.4em] uppercase font-medium">Client Stories</p>
          <h2
            className="text-4xl md:text-5xl text-[#1a0f08] font-bold"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Worn & Loved Across Nigeria
          </h2>
          <div className="w-16 h-px bg-[#8B4513] mx-auto" />
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Testimonials.map((t, i) => (
            <div
              key={t.id}
              className="bg-white border border-[#e8d5c0] hover:border-[#8B4513]/50 hover:shadow-lg transition-all duration-400 p-7 flex flex-col justify-between group"
            >
              <div>
                {/* Opening quote icon */}
                <div className="w-8 h-8 rounded-full bg-[#8B4513]/10 flex items-center justify-center mb-4">
                  <svg className="w-4 h-4 text-[#8B4513]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                  </svg>
                </div>

                <p
                  className="text-[#4a2f1a] text-sm leading-relaxed mb-5 italic"
                  style={{ fontFamily: "'Lora', serif" }}
                >
                  "{t.message}"
                </p>
              </div>

              <div className="border-t border-[#e8d5c0] pt-4 flex items-center justify-between">
                <div>
                  <p className="text-[#1a0f08] font-semibold text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {t.name}
                  </p>
                  <p className="text-[#a87858] text-xs">{t.location}</p>
                </div>
                <StarRating count={t.rating} />
              </div>
            </div>
          ))}
        </div>

        {/* Summary strip */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-8 bg-[#1a0f08] px-10 py-6">
          {[["5.0", "Average Rating"], ["100%", "Real Customers"], ["All Nigeria", "We Ship Nationwide"]].map(([val, label]) => (
            <div key={label} className="text-center">
              <p className="text-2xl font-bold text-[#8B4513]" style={{ fontFamily: "'Playfair Display', serif" }}>{val}</p>
              <p className="text-[#a87858] text-xs tracking-widest uppercase">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
