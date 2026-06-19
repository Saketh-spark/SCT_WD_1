"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { fadeUp, fadeDown, viewportOnce } from "@/lib/variants";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Background Layer */}
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        {/* Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:40px_40px]" />
        
        {/* Blob 1 */}
        <div className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full bg-accent opacity-10 blur-[120px] animate-drift1" />
        
        {/* Blob 2 */}
        <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full bg-accentCyan opacity-8 blur-[100px] animate-drift2" />
        
        {/* Bottom Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-bgPrimary to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl px-6 flex flex-col items-center">
        {/* Badge */}
        <motion.div
          variants={fadeDown}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accentLight/30 bg-accent/10 text-accentLight text-xs tracking-widest uppercase mb-6"
        >
          <span>✦ Now in Public Beta</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="text-[clamp(2.8rem,7vw,5.5rem)] font-grotesk font-black leading-[1.05] text-white tracking-tight"
        >
          The Smarter Way to{" "}
          <span className="bg-gradient-to-r from-accentLight to-accentCyan bg-clip-text text-transparent">
            Build
          </span>{" "}
          Products
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="text-lg text-textSecondary max-w-[560px] mx-auto leading-relaxed mt-6"
        >
          Streamline your software workflow with intelligent automation, real-time analytics, and edge-native integrations. Build the future, faster.
        </motion.p>

        {/* CTA buttons row */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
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
            href="#features"
            data-cursor="pointer"
            whileHover={{
              scale: 1.03,
              borderColor: "#a78bfa",
              backgroundColor: "rgba(124, 58, 237, 0.08)",
            }}
            whileTap={{ scale: 0.97 }}
            className="border border-white/15 text-white px-8 py-3.5 rounded-xl transition-all duration-250 cursor-pointer"
          >
            Explore Features
          </motion.a>
        </motion.div>

        {/* Social proof */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex items-center justify-center gap-3 mt-12"
        >
          {/* Avatar stack */}
          <div className="flex items-center pl-2">
            <div className="w-9 h-9 rounded-full border-2 border-bgPrimary bg-gradient-to-tr from-accent to-purple-600 flex items-center justify-center text-[10px] font-bold text-white relative z-40">
              JD
            </div>
            <div className="w-9 h-9 rounded-full border-2 border-bgPrimary bg-gradient-to-tr from-accentCyan to-blue-500 flex items-center justify-center text-[10px] font-bold text-white -ml-2 relative z-30">
              SK
            </div>
            <div className="w-9 h-9 rounded-full border-2 border-bgPrimary bg-gradient-to-tr from-pink-500 to-rose-500 flex items-center justify-center text-[10px] font-bold text-white -ml-2 relative z-20">
              AL
            </div>
            <div className="w-9 h-9 rounded-full border-2 border-bgPrimary bg-gradient-to-tr from-green-400 to-emerald-600 flex items-center justify-center text-[10px] font-bold text-white -ml-2 relative z-10">
              MW
            </div>
          </div>
          <span className="text-sm text-textSecondary font-medium">
            Trusted by 5,000+ teams
          </span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 pointer-events-none select-none">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex flex-col items-center gap-1"
        >
          <ChevronDown className="w-5 h-5 text-accentLight opacity-40" />
        </motion.div>
      </div>
    </section>
  );
}
