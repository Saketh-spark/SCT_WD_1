"use client";

import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "@/lib/variants";

const testimonials = [
  {
    quote: "This completely changed how our team operates. We shipped 3x faster in the first month alone. I can't imagine going back.",
    name: "Sarah Chen",
    role: "CTO at Flowbase",
    initials: "SC",
    color: "#7c3aed",
  },
  {
    quote: "The AI features are genuinely impressive — not just a gimmick. It actually understands our workflow and makes smart suggestions.",
    name: "Marcus Rivera",
    role: "Head of Product at Stackly",
    initials: "MR",
    color: "#06b6d4",
  },
  {
    quote: "Setup took 20 minutes. ROI was visible within a week. The support team is also incredibly responsive and helpful.",
    name: "Priya Nair",
    role: "Founder at Loopkit",
    initials: "PN",
    color: "#10b981",
  },
];

export default function Testimonials() {
  return (
    <section
      id="blog"
      className="bg-bgPrimary py-32 px-[5%] relative overflow-hidden"
    >
      {/* Background radial highlight */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="absolute bottom-12 left-12 w-[600px] h-[300px] rounded-full bg-accentCyan/5 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-20">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="uppercase tracking-[0.3em] text-accentLight text-xs font-bold block mb-3"
          >
            TESTIMONIALS
          </motion.span>
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="text-[clamp(2rem,4vw,3.5rem)] font-grotesk font-black text-white leading-tight mb-4"
          >
            What the Industry is Saying
          </motion.h2>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="text-textSecondary text-base leading-relaxed"
          >
            Join thousands of teams building products faster on NEXUS.
          </motion.p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {testimonials.map((t, index) => {
            return (
              <motion.div
                key={t.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl p-8 border border-white/7 bg-white/[0.025] relative flex flex-col justify-between"
              >
                {/* Large Opening Quote Mark */}
                <span className="absolute top-6 right-8 text-6xl font-serif text-accent/25 leading-none select-none pointer-events-none">
                  “
                </span>

                {/* Quote Text */}
                <p className="text-slate-300 text-sm leading-relaxed italic mb-8 relative z-10">
                  {t.quote}
                </p>

                {/* Author Row */}
                <div className="flex items-center gap-3 relative z-10">
                  {/* Initial Avatar */}
                  <div
                    style={{
                      backgroundColor: `${t.color}30`,
                      borderColor: t.color,
                    }}
                    className="w-11 h-11 rounded-full border flex items-center justify-center text-sm font-grotesk font-bold text-white shadow-[0_0_20px_rgba(255,255,255,0.02)]"
                  >
                    {t.initials}
                  </div>

                  <div>
                    <h4 className="font-grotesk font-bold text-sm text-white">
                      {t.name}
                    </h4>
                    <p className="text-textSecondary text-xs">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
