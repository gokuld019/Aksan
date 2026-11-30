"use client";

import { motion } from "framer-motion";
import { FilePenLine, Target, Gauge, Sprout } from "lucide-react";
import { DM_Serif_Display } from "next/font/google";

const serif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

/* ------------------------------------------------------------------ */
/* Custom "Implementation" icon: light bulb + gear with circular arrows */
/* Uses currentColor, so it follows the colour of each panel            */
/* ------------------------------------------------------------------ */
function ImplementationIcon({ className = "" }) {
  const teeth = Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4;
    return {
      x1: 46 + 8.5 * Math.cos(a),
      y1: 32 + 8.5 * Math.sin(a),
      x2: 46 + 12 * Math.cos(a),
      y2: 32 + 12 * Math.sin(a),
    };
  });

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Light bulb */}
      <path
        d="M13 33c-3-2-5-5-5-9a11 11 0 0 1 22 0c0 4-2 7-5 9v3H13z"
        strokeWidth="2.6"
      />
      <path d="M14 40h10M16 44h6" strokeWidth="2.6" />
      <path d="M15.5 27.5l3.5 3.5 3.5-3.5M19 31v5" strokeWidth="2.2" />

      {/* Gear */}
      <circle cx="46" cy="32" r="8" strokeWidth="2.6" />
      <circle cx="46" cy="32" r="3" strokeWidth="2.2" />
      {teeth.map((t, i) => (
        <line
          key={i}
          x1={t.x1}
          y1={t.y1}
          x2={t.x2}
          y2={t.y2}
          strokeWidth="4"
        />
      ))}

      {/* Top arrow (bulb → gear) */}
      <path d="M17 8C28 2 44 4 47 17" strokeWidth="2.2" />
      <path d="M42.5 12.5L47 17.5L51 12.5" strokeWidth="2.2" />

      {/* Bottom arrow (gear → bulb) */}
      <path d="M48 52C40 62 24 62 18 52" strokeWidth="2.2" />
      <path d="M17.6 57L18 52L22.6 54" strokeWidth="2.2" />
    </svg>
  );
}

const steps = [
  {
    icon: FilePenLine,
    number: "01",
    title: "Understand",
    desc: "We assess your business & IPO plans",
    bg: "#FFFFFF",
    dark: true,
  },
  {
    icon: Target,
    number: "02",
    title: "Strategize",
    desc: "We develop your tailored IPO strategy.",
    bg: "#E4EAFD",
    dark: true,
  },
  {
    icon: ImplementationIcon,
    number: "03",
    title: "Implement",
    desc: "We coordinate key steps toward IPO.",
    bg: "#1569FF",
    dark: false,
  },
  {
    icon: Gauge,
    number: "04",
    title: "Monitor",
    desc: "We continuously track and optimise.",
    bg: "#0A36A8",
    dark: false,
  },
  {
    icon: Sprout,
    number: "05",
    title: "Grow",
    desc: "We help you achieve sustainable growth.",
    bg: "#020418",
    dark: false,
  },
];

export default function OurProcess() {
  return (
    <section className="font-noto relative bg-[#D7E3FB] py-14 sm:py-20 lg:py-24 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-10 sm:mb-14 lg:mb-16">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-blue-600 font-medium text-xs sm:text-sm mb-3"
          >
            Our Process
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 leading-tight"
          >
            A Proven Approach to Lasting Success
          </motion.h2>
        </div>

        {/* Panels — stacked on mobile/tablet, side by side on lg+.
            Each panel has a rounded top-left corner; the previous panel
            extends underneath it through the `backer` span. */}
        <div className="flex flex-col lg:flex-row [--r:48px] lg:[--r:90px]">
          {steps.map((step, index) => {
            const isLast = index === steps.length - 1;
            const text = step.dark ? "text-slate-950" : "text-white";
            const sub = step.dark ? "text-slate-500" : "text-white/85";
            const line = step.dark ? "border-slate-900/10" : "border-white/20";

            return (
              <motion.article
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                  delay: index * 0.1,
                }}
                style={{ backgroundColor: step.bg, zIndex: index + 1 }}
                className={`relative flex flex-col flex-1 min-h-[280px] lg:min-h-[440px] rounded-tl-[var(--r)] px-7 pt-9 pb-8 sm:px-10 lg:px-9 lg:pt-14 lg:pb-10 ${text}`}
              >
                {/* Colour continuation shown under the next panel's curve */}
                {!isLast && (
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: step.bg }}
                    className="absolute inset-x-0 top-full h-[var(--r)] lg:inset-x-auto lg:top-0 lg:left-full lg:h-full lg:w-[var(--r)]"
                  />
                )}

                <span
                  className={`${serif.className} block text-6xl sm:text-7xl lg:text-[84px] leading-none mb-3`}
                >
                  {step.number}
                </span>

                <h3 className="font-bold text-xl sm:text-2xl lg:text-[26px] leading-snug pb-3">
                  {step.title}
                </h3>

                <div className={`border-t ${line} pt-4`}>
                  <p className={`${sub} text-sm sm:text-base leading-relaxed max-w-[220px]`}>
                    {step.desc}
                  </p>
                </div>

                <step.icon
                  className="mt-auto pt-6 box-content w-7 h-7 lg:w-8 lg:h-8"
                  strokeWidth={1.5}
                />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}