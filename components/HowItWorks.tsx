"use client";

import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "@/lib/variants";

const steps = [
  {
    num: "01",
    title: "Connect Your Tools",
    desc: "Link your existing stack in minutes. We support 100+ integrations out of the box.",
  },
  {
    num: "02",
    title: "Configure Your Workflow",
    desc: "Use our visual builder to design automations without writing a single line of code.",
  },
  {
    num: "03",
    title: "Ship Faster",
    desc: "Watch your productivity multiply. Most teams save 12+ hours per week within the first month.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="about"
      className="bg-bgPrimary py-32 px-[5%] relative overflow-hidden"
    >
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full bg-accent/5 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-24">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="uppercase tracking-[0.3em] text-accentLight text-xs font-bold block mb-3"
          >
            HOW IT WORKS
          </motion.span>
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="text-[clamp(2rem,4vw,3.5rem)] font-grotesk font-black text-white leading-tight mb-4"
          >
            Three Steps to Supercharge Operations
          </motion.h2>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="text-textSecondary text-base leading-relaxed"
          >
            No complex installations, no lengthy setups. Get started in minutes and see productivity multiply.
          </motion.p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-20 relative">
          {/* Connector Line (Desktop Only) */}
          <div className="absolute top-16 left-[15%] right-[15%] h-px border-t border-dashed border-white/10 hidden md:block z-0" />

          {steps.map((step, index) => {
            return (
              <motion.div
                key={step.num}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                transition={{
                  duration: 0.7,
                  ease: [0.4, 0, 0.2, 1],
                  delay: index * 0.15,
                }}
                className="text-center relative group z-10"
              >
                {/* Big Number Behind */}
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 font-grotesk font-black text-[8rem] leading-none text-white/[0.03] select-none pointer-events-none z-0 transition-transform duration-500 group-hover:-translate-y-4">
                  {step.num}
                </div>

                {/* Content Container */}
                <div className="relative z-10">
                  {/* Step Circle */}
                  <div className="w-14 h-14 rounded-full border border-accent/40 bg-accent/10 flex items-center justify-center mx-auto mb-6 transition-all duration-300 group-hover:scale-110 group-hover:bg-accent/20 group-hover:border-accent">
                    <span className="font-grotesk font-bold text-accentLight text-lg">
                      {step.num}
                    </span>
                  </div>

                  {/* Text Details */}
                  <h3 className="font-grotesk font-bold text-xl text-white mb-3 group-hover:text-accentLight transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-textSecondary text-sm leading-relaxed max-w-xs mx-auto">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
