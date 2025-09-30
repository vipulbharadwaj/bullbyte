// // ...existing code...
// import React from "react";

// const StepCard = ({ num, title, children, icon }) => (
//   <article
//     className="group bg-gradient-to-br from-gray-800/70 to-gray-800/60 ring-1 ring-white/5 rounded-2xl p-6 hover:translate-y-[-4px] transform transition-all duration-300 shadow-lg"
//     role="article"
//     aria-labelledby={`step-${num}-title`}
//   >
//     <div className="flex items-start gap-4">
//       <div className="flex-none w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-300 flex items-center justify-center font-semibold text-lg ring-1 ring-emerald-500/10">
//         {icon}
//       </div>

//       <div className="flex-1">
//         <div className="flex items-center justify-between">
//           <h3 id={`step-${num}-title`} className="text-lg font-semibold text-white">
//             {title}
//           </h3>
//           <div className="text-sm text-emerald-300 font-medium">Step {num}</div>
//         </div>

//         <p className="mt-2 text-gray-300 text-sm">{children}</p>

//         <div className="mt-4">
//           <a
//             href="#get-started"
//             className="inline-flex items-center gap-2 text-emerald-300 text-sm font-medium hover:underline"
//             aria-label={`Learn more about ${title}`}
//           >
//             Learn more
//             <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
//               <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//             </svg>
//           </a>
//         </div>
//       </div>
//     </div>
//   </article>
// );

// export default function HowItWorks() {
//   return (
//     <section id="how-it-works" className="py-20 w-full" aria-labelledby="how-it-works-title">
//       <div className="container mx-auto px-6">
//         <header className="max-w-3xl mx-auto text-center mb-12">
//           <h2 id="how-it-works-title" className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
//             How BullByte Works
//           </h2>
//           <p className="text-gray-300 text-base sm:text-lg">
//             Simple, transparent process to get you connected with smart market signals and practical strategies — built for traders who value clarity and performance.
//           </p>
//         </header>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
//           <StepCard
//             num={1}
//             title="Create an Account"
//             icon={
//               <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
//                 <path d="M12 12a4 4 0 100-8 4 4 0 000 8z" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
//                 <path d="M4 20a8 8 0 0116 0" stroke="#34D399" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
//               </svg>
//             }
//           >
//             Sign up quickly and verify your profile. We keep onboarding lightweight so you can start exploring signals immediately.
//           </StepCard>

//           <StepCard
//             num={2}
//             title="Choose a Plan"
//             icon={
//               <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
//                 <path d="M3 7h18M6 7v10a2 2 0 002 2h8a2 2 0 002-2V7" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
//                 <path d="M9 10h6" stroke="#34D399" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
//               </svg>
//             }
//           >
//             Compare curated plans for different risk profiles — from conservative to growth-focused. Transparent pricing, no surprises.
//           </StepCard>

//           <StepCard
//             num={3}
//             title="Start Investing"
//             icon={
//               <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
//                 <path d="M3 12h18M12 3v18" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
//                 <path d="M16 8l-4 8-4-4" stroke="#34D399" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
//               </svg>
//             }
//           >
//             Activate signals or connect your account. Follow clear trade ideas or automate with your preferred broker integrations.
//           </StepCard>
//         </div>

//         <div className="max-w-3xl mx-auto text-center">
//           <p className="text-gray-400 mb-6">
//             Everything is backed by transparent backtests and live performance dashboards — so you always know what you’re investing in.
//           </p>

//           <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
//             <a
//               href="#get-started"
//               className="inline-flex items-center gap-3 px-6 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-semibold shadow-lg transition"
//             >
//               Get started — it's free
//             </a>

//             <a
//               href="#pricing"
//               className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-gray-800 text-gray-200 hover:bg-gray-800 transition"
//             >
//               See pricing
//             </a>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
// // ...existing code...

// ...existing code...
import React from "react";
import { User, Layers, Rocket } from "lucide-react";

const StepCard = ({ num, title, children, icon: Icon }) => (
  <article
    className="group bg-gradient-to-br from-gray-800/70 to-gray-800/60 ring-1 ring-white/5 rounded-2xl p-6 hover:-translate-y-1 transform transition-all duration-300 shadow-lg"
    role="article"
    aria-labelledby={`step-${num}-title`}
  >
    <div className="flex items-start gap-4">
      <div className="flex-none w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-300 flex items-center justify-center font-semibold text-lg ring-1 ring-emerald-500/10">
        <Icon className="w-6 h-6 text-emerald-300" aria-hidden />
      </div>

      <div className="flex-1">
        <div className="flex items-center justify-between">
          <h3 id={`step-${num}-title`} className="text-lg font-semibold text-white">
            {title}
          </h3>
          <div className="text-sm text-emerald-300 font-medium">Step {num}</div>
        </div>

        <p className="mt-2 text-gray-300 text-sm">{children}</p>

        <div className="mt-4">
          <a
            href="#get-started"
            className="inline-flex items-center gap-2 text-emerald-300 text-sm font-medium hover:underline"
            aria-label={`Learn more about ${title}`}
          >
            Learn more
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </div>
  </article>
);

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 w-full" aria-labelledby="how-it-works-title">
      <div className="container mx-auto px-6">
        <header className="max-w-3xl mx-auto text-center mb-12">
          <h2 id="how-it-works-title" className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
            How BullByte Works
          </h2>
          <p className="text-gray-300 text-base sm:text-lg">
            Simple, transparent process to get you connected with smart market signals and practical strategies — built for traders who value clarity and performance.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <StepCard
            num={1}
            title="Create an Account"
            icon={User}
          >
            Sign up quickly and verify your profile. We keep onboarding lightweight so you can start exploring signals immediately.
          </StepCard>

          <StepCard
            num={2}
            title="Choose a Plan"
            icon={Layers}
          >
            Compare curated plans for different risk profiles — from conservative to growth-focused. Transparent pricing, no surprises.
          </StepCard>

          <StepCard
            num={3}
            title="Start Investing"
            icon={Rocket}
          >
            Activate signals or connect your account. Follow clear trade ideas or automate with your preferred broker integrations.
          </StepCard>
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <p className="text-gray-400 mb-6">
            Everything is backed by transparent backtests and live performance dashboards — so you always know what you’re investing in.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#get-started"
              className="inline-flex items-center gap-3 px-6 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-semibold shadow-lg transition"
            >
              Get started — it's free
            </a>

            <a
              href="#pricing"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-gray-800 text-gray-200 hover:bg-gray-800 transition"
            >
              See pricing
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
// ...existing code...