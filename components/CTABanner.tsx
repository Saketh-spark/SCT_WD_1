"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/variants";

export default function CTABanner() {
  return (
    <section className="py-32 px-[5%] relative overflow-hidden border-y border-white/7 bg-gradient-to-br from-accent/10 via-transparent to-accentCyan/5">
      {/* Background Blobs */}
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        <div className="absolute -top-12 -left-12 w-[300px] h-[300px] rounded-full bg-accent opacity-10 blur-[80px] animate-drift1" />
        <div className="absolute -bottom-12 -right-12 w-[250px] h-[250px] rounded-full bg-accentCyan opacity-8 blur-[60px] animate-drift2" />
      </div>

      {/* Content centered */}
      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col items-center"
        >
          {/* Headline */}
          <motion.h2
            variants={fadeUp}
            className="text-[clamp(2rem,5vw,4rem)] font-grotesk font-black text-white leading-[1.1]"
          >
            Start Building Today
          </motion.h2>

          {/* Subtext */}
          <motion.p
            variants={fadeUp}
            transition={{ delay: 0.1 }}
            className="text-textSecondary text-base max-w-md mx-auto mt-4 leading-relaxed"
          >
            Join over 5,000+ engineers shipping higher quality code in less time. Set up your workflow in under five minutes.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeUp}
            transition={{ delay: 0.2 }}
            className="flex gap-4 justify-center mt-10 flex-wrap"
          >
            <motion.a
              href="#signup"
              data-cursor="pointer"
              whileHover={{
                scale: 1.03,
                boxShadow: "0 0 40px rgba(124, 58, 237, 0.5)",
              }}
              whileTap={{ scale: 0.97 }}
              className="bg-accent text-white font-grotesk font-bold px-8 py-3.5 rounded-xl transition-all duration-250 cursor-pointer"
            >
              Start Free Trial
            </motion.a>
            <motion.a
              href="#pricing"
              data-cursor="pointer"
              whileHover={{
                scale: 1.03,
                borderColor: "#a78bfa",
                backgroundColor: "rgba(124, 58, 237, 0.08)",
              }}
              whileTap={{ scale: 0.97 }}
              className="border border-white/15 text-white px-8 py-3.5 rounded-xl transition-all duration-250 cursor-pointer"
            >
              View Pricing
            </motion.a>
          </motion.div>

          {/* Below Buttons Tag */}
          <motion.p
            variants={fadeUp}
            transition={{ delay: 0.3 }}
            className="text-xs text-textSecondary/60 mt-6 tracking-wide"
          >
            No credit card required · Free forever plan · Cancel anytime
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
