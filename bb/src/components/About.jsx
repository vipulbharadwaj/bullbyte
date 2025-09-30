// // ...existing code...
// import React, { useId, useState, useRef, useEffect } from "react";
// import { Users, ShieldCheck, TrendingUp, Globe } from "lucide-react";

// function CandlestickChart({ className = "" }) {
//   const uid = useId();
//   const containerRef = useRef(null);
//   const [data, setData] = useState([
//     { date: "Mon", o: 100, h: 108, l: 96, c: 104 },
//     { date: "Tue", o: 104, h: 110, l: 101, c: 107 },
//     { date: "Wed", o: 107, h: 113, l: 103, c: 101 },
//     { date: "Thu", o: 101, h: 106, l: 98, c: 105 },
//     { date: "Fri", o: 105, h: 112, l: 102, c: 110 },
//   ]);
//   const [hover, setHover] = useState(null); // {i, clientX, clientY}

//   // small "live" drift to make chart feel alive (non-blocking)
//   useEffect(() => {
//     const t = setInterval(() => {
//       setData(prev => {
//         const last = prev[prev.length - 1];
//         const r = (Math.random() - 0.5) * 0.02;
//         const o = last.c;
//         const c = +(o * (1 + r)).toFixed(2);
//         const high = +(Math.max(o, c) * (1 + Math.random() * 0.015)).toFixed(2);
//         const low = +(Math.min(o, c) * (1 - Math.random() * 0.015)).toFixed(2);
//         const next = { date: String(prev.length), o, h: high, l: low, c };
//         return [...prev.slice(1), next];
//       });
//     }, 1800);
//     return () => clearInterval(t);
//   }, []);

//   const padding = { top: 10, bottom: 18, left: 8, right: 8 };
//   const width = 520;
//   const height = 160;
//   const innerW = width - padding.left - padding.right;
//   const innerH = height - padding.top - padding.bottom;

//   const prices = data.flatMap(d => [d.h, d.l, d.o, d.c]);
//   const max = Math.max(...prices);
//   const min = Math.min(...prices);
//   const valueToY = v => {
//     const t = (v - min) / (max - min || 1);
//     return padding.top + (1 - t) * innerH;
//   };

//   const candleW = Math.max(6, Math.floor(innerW / (data.length * 2.6)));

//   const cgId = `cg-${uid}`;
//   const rgId = `rg-${uid}`;

//   function handleMove(e) {
//     const rect = containerRef.current.getBoundingClientRect();
//     const x = e.clientX - rect.left;
//     const step = innerW / data.length;
//     let idx = Math.floor((x - padding.left) / step);
//     idx = Math.max(0, Math.min(data.length - 1, idx));
//     setHover({ i: idx, clientX: e.clientX, clientY: e.clientY });
//   }
//   function handleLeave() {
//     setHover(null);
//   }

//   return (
//     <div ref={containerRef} className={`relative rounded-lg overflow-hidden bg-gray-900/30 p-3 ${className}`} role="img" aria-label="Candlestick chart example"
//       onMouseMove={handleMove} onMouseLeave={handleLeave} onTouchStart={handleMove} onTouchMove={handleMove} onTouchEnd={handleLeave}
//     >
//       <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height} preserveAspectRatio="xMidYMid meet" aria-hidden="false" focusable="false">
//         <defs>
//           <linearGradient id={cgId} x1="0" x2="0">
//             <stop offset="0" stopColor="#10B981" stopOpacity="0.16" />
//             <stop offset="1" stopColor="#10B981" stopOpacity="0.03" />
//           </linearGradient>
//           <linearGradient id={rgId} x1="0" x2="0">
//             <stop offset="0" stopColor="#EF4444" stopOpacity="0.16" />
//             <stop offset="1" stopColor="#EF4444" stopOpacity="0.03" />
//           </linearGradient>
//         </defs>

//         {/* subtle grid */}
//         {[0, 0.25, 0.5, 0.75, 1].map((g, i) => {
//           const y = padding.top + g * innerH;
//           return <line key={i} x1={padding.left} x2={width - padding.right} y1={y} y2={y} stroke="rgba(255,255,255,0.03)" strokeWidth="1" />;
//         })}

//         {/* candles (animated via CSS transitions on attributes) */}
//         {data.map((d, i) => {
//           const xCenter = padding.left + (i + 0.5) * (innerW / data.length);
//           const wickY1 = valueToY(d.h);
//           const wickY2 = valueToY(d.l);
//           const bodyTop = valueToY(Math.max(d.o, d.c));
//           const bodyBottom = valueToY(Math.min(d.o, d.c));
//           const bodyHeight = Math.max(1, bodyBottom - bodyTop);
//           const isUp = d.c >= d.o;
//           const bodyX = xCenter - candleW / 2;
//           const colorStroke = isUp ? "#10B981" : "#EF4444";
//           const isHover = hover && hover.i === i;

//           return (
//             <g key={d.date} tabIndex={0} transform={`translate(0,0)`}>
//               <title>{`${d.date} — O:${d.o} H:${d.h} L:${d.l} C:${d.c}`}</title>

//               {/* wick */}
//               <line
//                 x1={xCenter}
//                 x2={xCenter}
//                 y1={wickY1}
//                 y2={wickY2}
//                 stroke={colorStroke}
//                 strokeWidth={isHover ? 3 : 2}
//                 strokeLinecap="round"
//                 opacity="0.95"
//                 style={{ transition: "stroke-width 220ms, opacity 220ms" }}
//               />

//               {/* body */}
//               <rect
//                 x={bodyX}
//                 y={bodyTop}
//                 width={candleW}
//                 height={bodyHeight}
//                 fill={isUp ? `url(#${cgId})` : `url(#${rgId})`}
//                 stroke={colorStroke}
//                 rx="1"
//                 style={{ transition: "all 320ms cubic-bezier(.2,.9,.2,1)", transformOrigin: "center" }}
//                 opacity={isHover ? 1 : 0.98}
//               />

//               {/* subtle highlight when hovered */}
//               {isHover && (
//                 <rect x={bodyX - 6} y={bodyTop - 6} width={candleW + 12} height={bodyHeight + 12} fill="none" stroke="rgba(255,255,255,0.03)" rx="6" />
//               )}
//             </g>
//           );
//         })}

//         {/* x labels (minimal) */}
//         {data.map((d, i) => {
//           const x = padding.left + (i + 0.5) * (innerW / data.length);
//           return (
//             <text key={i} x={x} y={height - 4} fontSize="10" fill="#9CA3AF" textAnchor="middle">{d.date}</text>
//           );
//         })}

//         {/* right axis min/max */}
//         <text x={width - padding.right} y={padding.top + 10} fontSize="10" fill="#9CA3AF" textAnchor="end">{max.toFixed(0)}</text>
//         <text x={width - padding.right} y={height - padding.bottom - 2} fontSize="10" fill="#9CA3AF" textAnchor="end">{min.toFixed(0)}</text>
//       </svg>

//       {/* tooltip */}
//       {hover && (
//         <div
//           className="pointer-events-none absolute z-50 w-max py-1 px-3 rounded-md bg-gray-900/90 text-xs text-white shadow-lg"
//           style={{
//             left: Math.min(containerRef.current?.clientWidth - 12, Math.max(8, (hover.clientX - (containerRef.current?.getBoundingClientRect().left || 0)))) + 8,
//             top: (hover.clientY - (containerRef.current?.getBoundingClientRect().top || 0)) - 54,
//             transform: "translateX(-50%)",
//             transition: "left 140ms, top 140ms",
//             whiteSpace: "nowrap"
//           }}
//         >
//           <div className="font-medium text-sm">O {data[hover.i].o} • H {data[hover.i].h}</div>
//           <div className="text-gray-300 text-xs">L {data[hover.i].l} • C {data[hover.i].c}</div>
//         </div>
//       )}
//     </div>
//   );
// }
// // ...existing code...

// export default function About() {
//   return (
//     <section id="about" className="py-16 w-full" aria-labelledby="about-title">
//       <div className="container mx-auto px-6">
//         <header className="max-w-3xl mx-auto text-center mb-12">
//           <h2 id="about-title" className="text-3xl sm:text-4xl font-extrabold text-white">
//             About BullByte
//           </h2>
//           <p className="text-gray-300 mt-3 text-base sm:text-lg">
//             BullByte combines research-grade signals, transparent backtests and easy-to-follow strategies so you can grow capital with confidence — whether you’re starting out or scaling a portfolio.
//           </p>
//         </header>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
//           <div className="space-y-6">
//             <p className="text-gray-300">
//               We use a rules-based approach driven by data science and risk-aware tactics. Our models surface high-probability opportunities and package them into actionable signals, educational content and automation tools.
//             </p>

//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//               <div className="flex items-start gap-4 bg-gray-800/60 ring-1 ring-white/5 rounded-xl p-4">
//                 <div className="flex-none w-12 h-12 rounded-lg bg-emerald-500/8 flex items-center justify-center">
//                   <Users className="w-6 h-6 text-emerald-300" />
//                 </div>
//                 <div>
//                   <div className="text-sm text-gray-300 font-semibold">Trusted Team</div>
//                   <div className="text-xs text-gray-400">Experienced analysts & engineers</div>
//                 </div>
//               </div>

//               <div className="flex items-start gap-4 bg-gray-800/60 ring-1 ring-white/5 rounded-xl p-4">
//                 <div className="flex-none w-12 h-12 rounded-lg bg-emerald-500/8 flex items-center justify-center">
//                   <ShieldCheck className="w-6 h-6 text-emerald-300" />
//                 </div>
//                 <div>
//                   <div className="text-sm text-gray-300 font-semibold">Privacy-first</div>
//                   <div className="text-xs text-gray-400">No data selling, encryption by default</div>
//                 </div>
//               </div>

//               <div className="flex items-start gap-4 bg-gray-800/60 ring-1 ring-white/5 rounded-xl p-4">
//                 <div className="flex-none w-12 h-12 rounded-lg bg-emerald-500/8 flex items-center justify-center">
//                   <TrendingUp className="w-6 h-6 text-emerald-300" />
//                 </div>
//                 <div>
//                   <div className="text-sm text-gray-300 font-semibold">Proven Returns</div>
//                   <div className="text-xs text-gray-400">Plans target 10–20% estimated returns</div>
//                 </div>
//               </div>

//               <div className="flex items-start gap-4 bg-gray-800/60 ring-1 ring-white/5 rounded-xl p-4">
//                 <div className="flex-none w-12 h-12 rounded-lg bg-emerald-500/8 flex items-center justify-center">
//                   <Globe className="w-6 h-6 text-emerald-300" />
//                 </div>
//                 <div>
//                   <div className="text-sm text-gray-300 font-semibold">Global Markets</div>
//                   <div className="text-xs text-gray-400">Coverage across major exchanges</div>
//                 </div>
//               </div>
//             </div>

//             <div className="mt-4 flex flex-wrap gap-3">
//               <a
//                 href="#get-started"
//                 className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-black font-semibold shadow transition"
//               >
//                 Get started
//               </a>
//               <a
//                 href="#how-it-works"
//                 className="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-gray-800 text-gray-200 hover:bg-gray-800 transition"
//               >
//                 Learn how it works
//               </a>
//             </div>
//           </div>

//           <div className="relative">
//             <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-gray-800/70 to-gray-800/50 ring-1 ring-white/5 p-6 shadow-2xl">
//               <CandlestickChart className="mb-4" />

//               <div className="flex items-center justify-between gap-4">
//                 <div>
//                   <div className="text-xs text-gray-400">Average plan return</div>
//                   <div className="text-xl font-extrabold text-white">10% — 20%</div>
//                 </div>

//                 <div className="text-right">
//                   <div className="text-xs text-gray-400">Active strategies</div>
//                   <div className="text-lg font-semibold text-white">12</div>
//                 </div>
//               </div>

//               <div className="mt-4">
//                 <div className="w-full h-2 bg-gray-900/40 rounded-full overflow-hidden">
//                   <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-600" style={{ width: "56%" }} aria-hidden />
//                 </div>
//                 <div className="mt-2 text-xs text-gray-400">Model confidence: 56% (higher is more selective)</div>
//               </div>
//             </div>

//             <div className="absolute -right-8 -bottom-6 w-36 h-36 rounded-full bg-emerald-500/6 blur-2xl pointer-events-none" aria-hidden />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
// // ...existing code...

// ...existing code...
import React, { useId } from "react";
import { Users, ShieldCheck, TrendingUp, Globe } from "lucide-react";


function CandlestickChart({ className = "" }) {
  const uid = useId();
  const data = [
    { date: "Mon", o: 100, h: 108, l: 96, c: 104 },
    { date: "Tue", o: 104, h: 110, l: 101, c: 107 },
    { date: "Wed", o: 107, h: 113, l: 103, c: 101 },
    { date: "Thu", o: 101, h: 106, l: 98, c: 105 },
    { date: "Fri", o: 105, h: 112, l: 102, c: 110 },
  ];

  const padding = { top: 10, bottom: 18, left: 8, right: 8 };
  const width = 520;
  const height = 160;
  const innerW = width - padding.left - padding.right;
  const innerH = height - padding.top - padding.bottom;

  const prices = data.flatMap(d => [d.h, d.l, d.o, d.c]);
  const max = Math.max(...prices);
  const min = Math.min(...prices);
  const valueToY = v => {
    const t = (v - min) / (max - min || 1);
    return padding.top + (1 - t) * innerH;
  };

  const candleW = Math.max(6, Math.floor(innerW / (data.length * 3)));

  const cgId = `cg-${uid}`;
  const rgId = `rg-${uid}`;

  return (
    <div className={`rounded-lg overflow-hidden bg-gray-900/30 p-3 ${className}`} role="img" aria-label="Candlestick chart example">
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height} preserveAspectRatio="xMidYMid meet" aria-hidden="false" focusable="false">
        <defs>
          <linearGradient id={cgId} x1="0" x2="0">
            <stop offset="0" stopColor="#10B981" stopOpacity="0.12" />
            <stop offset="1" stopColor="#10B981" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id={rgId} x1="0" x2="0">
            <stop offset="0" stopColor="#EF4444" stopOpacity="0.12" />
            <stop offset="1" stopColor="#EF4444" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((g, i) => {
          const y = padding.top + g * innerH;
          return <line key={i} x1={padding.left} x2={width - padding.right} y1={y} y2={y} stroke="rgba(255,255,255,0.03)" strokeWidth="1" />;
        })}

        {/* candles */}
        {data.map((d, i) => {
          const xCenter = padding.left + (i + 0.5) * (innerW / data.length);
          const wickY1 = valueToY(d.h);
          const wickY2 = valueToY(d.l);
          const bodyTop = valueToY(Math.max(d.o, d.c));
          const bodyBottom = valueToY(Math.min(d.o, d.c));
          const bodyHeight = Math.max(1, bodyBottom - bodyTop);
          const isUp = d.c >= d.o;
          const bodyX = xCenter - candleW / 2;

          return (
            <g key={d.date} tabIndex={0}>
              <title>{`${d.date} — O:${d.o} H:${d.h} L:${d.l} C:${d.c}`}</title>

              {/* wick */}
              <line
                x1={xCenter}
                x2={xCenter}
                y1={wickY1}
                y2={wickY2}
                stroke={isUp ? "#34D399" : "#EF4444"}
                strokeWidth={2}
                strokeLinecap="round"
                opacity="0.95"
              />

              {/* body */}
              <rect
                x={bodyX}
                y={bodyTop}
                width={candleW}
                height={bodyHeight}
                fill={isUp ? `url(#${cgId})` : `url(#${rgId})`}
                stroke={isUp ? "#10B981" : "#EF4444"}
                rx="1"
              />
            </g>
          );
        })}

        {/* small x labels */}
        {data.map((d, i) => {
          const x = padding.left + (i + 0.5) * (innerW / data.length);
          return (
            <text key={i} x={x} y={height - 4} fontSize="10" fill="#9CA3AF" textAnchor="middle">
              {d.date}
            </text>
          );
        })}

        {/* mini right axis (min/max) */}
        <text x={width - padding.right} y={padding.top + 10} fontSize="10" fill="#9CA3AF" textAnchor="end">
          {max}
        </text>
        <text x={width - padding.right} y={height - padding.bottom - 2} fontSize="10" fill="#9CA3AF" textAnchor="end">
          {min}
        </text>
      </svg>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-16 w-full" aria-labelledby="about-title">
      <div className="container mx-auto px-6">
        <header className="max-w-3xl mx-auto text-center mb-12">
          <h2 id="about-title" className="text-3xl sm:text-4xl font-extrabold text-white">
            About BullByte
          </h2>
          <p className="text-gray-300 mt-3 text-base sm:text-lg">
            BullByte combines research-grade signals, transparent backtests and easy-to-follow strategies so you can grow capital with confidence — whether you’re starting out or scaling a portfolio.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <p className="text-gray-300">
              We use a rules-based approach driven by data science and risk-aware tactics. Our models surface high-probability opportunities and package them into actionable signals, educational content and automation tools.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-4 bg-gray-800/60 ring-1 ring-white/5 rounded-xl p-4">
                <div className="flex-none w-12 h-12 rounded-lg bg-emerald-500/8 flex items-center justify-center">
                  <Users className="w-6 h-6 text-emerald-300" />
                </div>
                <div>
                  <div className="text-sm text-gray-300 font-semibold">Trusted Team</div>
                  <div className="text-xs text-gray-400">Experienced analysts & engineers</div>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-gray-800/60 ring-1 ring-white/5 rounded-xl p-4">
                <div className="flex-none w-12 h-12 rounded-lg bg-emerald-500/8 flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-emerald-300" />
                </div>
                <div>
                  <div className="text-sm text-gray-300 font-semibold">Privacy-first</div>
                  <div className="text-xs text-gray-400">No data selling, encryption by default</div>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-gray-800/60 ring-1 ring-white/5 rounded-xl p-4">
                <div className="flex-none w-12 h-12 rounded-lg bg-emerald-500/8 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-emerald-300" />
                </div>
                <div>
                  <div className="text-sm text-gray-300 font-semibold">Proven Returns</div>
                  <div className="text-xs text-gray-400">Plans target 10–20% estimated returns</div>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-gray-800/60 ring-1 ring-white/5 rounded-xl p-4">
                <div className="flex-none w-12 h-12 rounded-lg bg-emerald-500/8 flex items-center justify-center">
                  <Globe className="w-6 h-6 text-emerald-300" />
                </div>
                <div>
                  <div className="text-sm text-gray-300 font-semibold">Global Markets</div>
                  <div className="text-xs text-gray-400">Coverage across major exchanges</div>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href="#get-started"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-black font-semibold shadow transition"
              >
                Get started
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-gray-800 text-gray-200 hover:bg-gray-800 transition"
              >
                Learn how it works
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-gray-800/70 to-gray-800/50 ring-1 ring-white/5 p-6 shadow-2xl">
              <CandlestickChart className="mb-4" />

              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-gray-400">Average plan return</div>
                  <div className="text-xl font-extrabold text-white">10% — 20%</div>
                </div>

                <div className="text-right">
                  <div className="text-xs text-gray-400">Active strategies</div>
                  <div className="text-lg font-semibold text-white">12</div>
                </div>
              </div>

              <div className="mt-4">
                <div className="w-full h-2 bg-gray-900/40 rounded-full overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-600" style={{ width: "56%" }} aria-hidden />
                </div>
                <div className="mt-2 text-xs text-gray-400">Model confidence: 56% (higher is more selective)</div>
              </div>
            </div>

            <div className="absolute -right-8 -bottom-6 w-36 h-36 rounded-full bg-emerald-500/6 blur-2xl pointer-events-none" aria-hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
// ...existing code...