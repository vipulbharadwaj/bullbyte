import React, { useState, useEffect, useRef } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonialsData = [
  { name: "Priya Sharma", country: "India", content: "BullByte has transformed my investment strategy. The returns are impressive and the platform is so easy to use!", image: "https://i.pravatar.cc/120?img=10", rating: 5 },
  { name: "Kenji Tanaka", country: "Japan", content: "I was skeptical at first, but BullByte's transparent approach won me over. Excellent service and results.", image: "https://i.pravatar.cc/120?img=20", rating: 5 },
  { name: "Aisha Muhammad", country: "Nigeria", content: "BullByte has opened up new investment opportunities for me. I'm excited about the future!", image: "https://i.pravatar.cc/120?img=30", rating: 4 },
  { name: "Ricardo Silva", country: "Brazil", content: "The platform is intuitive, and the support team is always ready to help. BullByte is a game-changer!", image: "https://i.pravatar.cc/120?img=40", rating: 5 },
  { name: "Emily Johnson", country: "USA", content: "I've seen consistent growth with BullByte. It's a reliable platform for anyone looking to invest.", image: "https://i.pravatar.cc/120?img=50", rating: 4 },
  { name: "Jean-Pierre Dubois", country: "France", content: "BullByte's innovative approach to investment is impressive. I highly recommend it!", image: "https://i.pravatar.cc/120?img=60", rating: 5 },
];

function Rating({ value = 5 }) {
  return (
    <div className="flex items-center gap-1" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < value ? "text-emerald-400 drop-shadow-[0_1px_2px_rgba(16,185,129,0.25)]" : "text-gray-700"}`}
          aria-hidden
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const containerRef = useRef(null);
  const autoRef = useRef(true);

  useEffect(() => {
    const t = setInterval(() => {
      if (!autoRef.current) return;
      setIndex((s) => (s + 1) % testimonialsData.length);
    }, 6000);
    return () => clearInterval(t);
  }, []);

  function prev() {
    setIndex((s) => (s - 1 + testimonialsData.length) % testimonialsData.length);
    autoRef.current = false;
  }
  function next() {
    setIndex((s) => (s + 1) % testimonialsData.length);
    autoRef.current = false;
  }

  // Desktop shows three focused cards around `index`
  const len = testimonialsData.length;
  const visible = [index, (index + 1) % len, (index + 2) % len];

  // quick stats
  const avgRating = (testimonialsData.reduce((a, b) => a + b.rating, 0) / testimonialsData.length).toFixed(1);

  return (
    <section className="py-16 w-full" aria-labelledby="testimonials-title">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-6 gap-4">
          <div>
            <h2 id="testimonials-title" className="text-3xl font-extrabold text-white">What our users say</h2>
            <p className="text-gray-400 mt-1">Real users. Real results. Honest feedback from our community.</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-3 px-3 py-1 rounded-full bg-gray-800/50 text-sm text-gray-300">
              <span className="inline-flex items-center justify-center w-7 h-7 bg-emerald-500/10 text-emerald-300 rounded-full font-medium">{avgRating}</span>
              Avg rating
            </div>

            <div className="hidden md:flex items-center gap-2">
              <button onClick={prev} aria-label="Previous testimonial" className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-gray-800/60 hover:bg-gray-800 transition">
                <ChevronLeft className="w-5 h-5 text-gray-200" />
              </button>
              <button onClick={next} aria-label="Next testimonial" className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-emerald-500 hover:bg-emerald-600 transition">
                <ChevronRight className="w-5 h-5 text-black" />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop: 3-card spotlight */}
        <div className="hidden md:flex items-stretch gap-6">
          {visible.map((vIdx, slot) => {
            const t = testimonialsData[vIdx];
            const isCenter = slot === 1;
            return (
              <article
                key={vIdx}
                onClick={() => { setIndex(vIdx); autoRef.current = false; }}
                className={`relative group cursor-pointer overflow-hidden rounded-3xl p-6 transition-all duration-400 transform
                  ${isCenter ? "scale-105 shadow-[0_30px_60px_rgba(16,185,129,0.08)] ring-1 ring-emerald-500/8 bg-gradient-to-b from-gray-800/60 to-gray-800/40" : "hover:-translate-y-2 hover:scale-[1.02] bg-gradient-to-br from-gray-800/50 to-gray-800/30"}`}
                aria-label={`Testimonial from ${t.name}`}
              >
                <div className="absolute -left-6 -top-6 w-36 h-36 rounded-full bg-emerald-500/6 blur-2xl pointer-events-none" aria-hidden />
                <Quote className="absolute -right-6 -top-6 w-24 h-24 text-emerald-600/6 pointer-events-none" aria-hidden />

                <div className="flex items-start gap-4 mb-4">
                  <div className="relative">
                    <img src={t.image} alt={t.name} loading="lazy" className="w-14 h-14 rounded-full object-cover ring-4 ring-gray-900 shadow-md" />
                    {t.rating === 5 && <span className="absolute -right-1 -bottom-1 bg-emerald-400 text-black text-xs font-semibold px-2 py-0.5 rounded-full shadow">Top</span>}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <h4 className="text-lg font-semibold text-white">{t.name}</h4>
                        <p className="text-xs text-gray-400">{t.country}</p>
                      </div>
                      <Rating value={t.rating} />
                    </div>
                  </div>
                </div>

                <p className={`text-gray-300 text-sm leading-relaxed mb-4 ${isCenter ? "" : "line-clamp-3"}`}>{t.content}</p>

                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-gray-800/50">Verified user</span>
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-gray-800/50">Joined 2023</span>
                </div>

                {/* subtle shine */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/0 via-white/2 to-white/0 opacity-0 group-hover:opacity-30 transition-opacity duration-500 mix-blend-overlay" />
              </article>
            );
          })}
        </div>

        {/* Mobile carousel */}
        <div ref={containerRef} className="md:hidden relative mt-6" onMouseEnter={() => (autoRef.current = false)} onMouseLeave={() => (autoRef.current = true)}>
          <div className="overflow-hidden">
            <div className="flex gap-4 transition-transform duration-500" style={{ transform: `translateX(-${index * 100}%)`, width: `${testimonialsData.length * 100}%` }}>
              {testimonialsData.map((t, i) => {
                const active = i === index;
                return (
                  <article key={i} className={`min-w-full p-4 rounded-3xl ring-1 ring-white/5 shadow-lg bg-gradient-to-br from-gray-800/60 to-gray-800/30 transform transition-all duration-400 ${active ? "scale-105" : "scale-95 opacity-80"}`}>
                    <div className="flex items-start gap-4 mb-3">
                      <div className="relative">
                        <img src={t.image} alt={t.name} loading="lazy" className="w-14 h-14 rounded-full object-cover ring-4 ring-gray-900 shadow-md" />
                        {t.rating === 5 && <span className="absolute -right-1 -bottom-1 bg-emerald-400 text-black text-xs font-semibold px-2 py-0.5 rounded-full shadow">Top</span>}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-lg font-semibold text-white">{t.name}</h4>
                            <p className="text-xs text-gray-400">{t.country}</p>
                          </div>
                          <Rating value={t.rating} />
                        </div>
                        <p className="mt-3 text-gray-300 text-sm leading-relaxed">{t.content}</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="absolute left-3 top-1/2 -translate-y-1/2">
            <button onClick={prev} aria-label="Previous testimonial" className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-gray-800/60 hover:bg-gray-800 transition">
              <ChevronLeft className="w-5 h-5 text-gray-200" />
            </button>
          </div>

          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            <button onClick={next} aria-label="Next testimonial" className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-emerald-500 hover:bg-emerald-600 transition">
              <ChevronRight className="w-5 h-5 text-black" />
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 mt-4">
            {testimonialsData.map((_, i) => (
              <button key={i} onClick={() => setIndex(i)} aria-label={`Show testimonial ${i + 1}`} className={`w-2.5 h-2.5 rounded-full ${i === index ? "bg-emerald-400 scale-110" : "bg-gray-700/40"} transition-transform duration-200`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
