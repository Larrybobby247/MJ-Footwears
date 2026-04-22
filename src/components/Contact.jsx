import { BrandInfo } from "../data";

export default function Contact() {
  const { contact, name } = BrandInfo;

  return (
    <section id="contact" className="bg-[#1a0f08] py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,#8B4513_0%,transparent_60%)] opacity-15" />

      <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">
        {/* Left */}
        <div className="space-y-8">
          <div>
            <p className="text-[#8B4513] text-xs tracking-[0.4em] uppercase font-medium mb-3">Get In Touch</p>
            <h2
              className="text-4xl md:text-5xl text-[#f5e6d3] font-bold leading-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Order Your Perfect Pair Today
            </h2>
            <div className="w-16 h-px bg-[#8B4513] mt-5" />
          </div>

          <p className="text-[#a87858] leading-relaxed" style={{ fontFamily: "'Lora', serif" }}>
            Reach out via WhatsApp or Instagram to place an order, request your size, or ask about custom leather work.
            We respond fast — usually within the hour.
          </p>

          {/* Contact cards */}
          <div className="space-y-4">
            <ContactCard
              icon={
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              }
              label="WhatsApp"
              value={contact.phone}
              href={`https://wa.me/2348141233056`}
              accent="bg-[#25D366]/10 border-[#25D366]/30 hover:border-[#25D366]"
              iconColor="text-[#25D366]"
            />
            <ContactCard
              icon={
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              }
              label="Instagram"
              value="@mj_footwears"
              href={contact.instagram}
              accent="bg-[#E1306C]/10 border-[#E1306C]/30 hover:border-[#E1306C]"
              iconColor="text-[#E1306C]"
            />
            <ContactCard
              icon={
                <svg className="w-5 h-5 text-[#d4a574]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
              }
              label="Location"
              value={contact.address}
              href={null}
              accent="bg-[#d4a574]/10 border-[#d4a574]/30"
              iconColor="text-[#d4a574]"
            />
            <ContactCard
              icon={
                <svg className="w-5 h-5 text-[#d4a574]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              }
              label="Working Hours"
              value={contact.workingDays}
              href={null}
              accent="bg-[#d4a574]/10 border-[#d4a574]/30"
              iconColor="text-[#d4a574]"
            />
          </div>
        </div>

        {/* Right — decorative callout */}
        <div className="relative">
          <div className="border border-[#8B4513]/30 p-10 bg-[#2a1508]/50 space-y-8">
            {/* Corner accents */}
            {["top-0 left-0 border-t border-l", "top-0 right-0 border-t border-r", "bottom-0 left-0 border-b border-l", "bottom-0 right-0 border-b border-r"].map((c) => (
              <div key={c} className={`absolute ${c} border-[#8B4513] w-6 h-6`} />
            ))}

            <div className="text-center space-y-4">
              <div className="w-16 h-16 rounded-full border-2 border-[#8B4513]/60 flex items-center justify-center mx-auto">
                <span className="text-2xl font-black text-[#8B4513]" style={{ fontFamily: "'Playfair Display', serif" }}>MJ</span>
              </div>
              <p
                className="text-[#f5e6d3] text-2xl font-bold"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Need a Custom Size?
              </p>
              <p className="text-[#a87858] text-sm leading-relaxed" style={{ fontFamily: "'Lora', serif" }}>
                We specialise in bespoke sizes — especially sizes 43, 44, 45 and above. Just send us your measurements on WhatsApp.
              </p>
            </div>

            <div className="space-y-3">
              {["Share your shoe size", "Choose your preferred style", "Confirm and pay", "Receive in 7–10 days"].map((step, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-7 h-7 rounded-full bg-[#8B4513]/20 border border-[#8B4513]/50 flex items-center justify-center shrink-0">
                    <span className="text-[#8B4513] text-xs font-bold">{i + 1}</span>
                  </div>
                  <p className="text-[#c8956b] text-sm">{step}</p>
                </div>
              ))}
            </div>

            <a
              href="https://wa.me/2348141233056"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-3 w-full bg-[#8B4513] text-[#f5e6d3] py-4 text-sm tracking-widest uppercase hover:bg-[#a0522d] transition-colors duration-200"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Chat with Us Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCard({ icon, label, value, href, accent, iconColor }) {
  const inner = (
    <div className={`flex items-center gap-4 border ${accent} p-4 transition-all duration-200`}>
      <div className={`${iconColor} shrink-0`}>{icon}</div>
      <div>
        <p className="text-[#7a5c45] text-[10px] tracking-widest uppercase">{label}</p>
        <p className="text-[#f5e6d3] text-sm font-medium">{value}</p>
      </div>
      {href && (
        <svg className="w-4 h-4 text-[#7a5c45] ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
        </svg>
      )}
    </div>
  );

  return href ? (
    <a href={href} target="_blank" rel="noreferrer">{inner}</a>
  ) : (
    <div>{inner}</div>
  );
}
