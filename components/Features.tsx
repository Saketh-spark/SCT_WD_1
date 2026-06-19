"use client";

import { motion } from "framer-motion";
import { Zap, Shield, Bot, BarChart3, Link, Globe } from "lucide-react";
import { fadeUp, cardHover, viewportOnce } from "@/lib/variants";

const features = [
  {
    icon: Zap,
    title: "Blazing Fast",
    desc: "Edge-optimized delivery with sub-100ms response times globally.",
    color: "#f59e0b",
  },
  {
    icon: Shield,
    title: "Secure by Default",
    desc: "End-to-end encryption, SOC2 compliant, zero-trust architecture.",
    color: "#10b981",
  },
  {
    icon: Bot,
    title: "AI Powered",
    desc: "Smart automation that learns from your workflow and adapts.",
    color: "#a78bfa",
  },
  {
    icon: BarChart3,
    title: "Real-time Analytics",
    desc: "Live dashboards with drill-down insights and custom reports.",
    color: "#06b6d4",
  },
  {
    icon: Link,
    title: "Easy Integrations",
    desc: "100+ native connectors. If it has an API, we connect to it.",
    color: "#f97316",
  },
  {
    icon: Globe,
    title: "Global Scale",
    desc: "99.99% uptime SLA backed by multi-region redundancy.",
    color: "#ec4899",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="bg-bgSecondary py-32 px-[5%] relative overflow-hidden"
    >
      {/* Background Accent Gradients */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[300px] rounded-full bg-accent/5 blur-[120px]" />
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
            FEATURES
          </motion.span>
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="text-[clamp(2rem,4vw,3.5rem)] font-grotesk font-black text-white leading-tight mb-4"
          >
            Everything You Need to Scale
          </motion.h2>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="text-textSecondary text-base leading-relaxed"
          >
            Streamlined pipelines, advanced AI intelligence, and ironclad security—all optimized for performance.
          </motion.p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {features.map((feat, index) => {
            const IconComponent = feat.icon;
            return (
              <motion.div
                key={feat.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                transition={{
                  duration: 0.7,
                  ease: [0.4, 0, 0.2, 1],
                  delay: index * 0.1,
                }}
                className="group relative overflow-hidden rounded-2xl p-8 border border-white/7 bg-white/[0.025] cursor-default"
              >
                {/* Custom Card Hover Scale/Shadow wrapping via manual framer motion states */}
                <motion.div
                  variants={cardHover}
                  initial="rest"
                  whileHover="hover"
                  className="absolute inset-0 border border-transparent rounded-2xl pointer-events-none"
                />
                
                {/* Top accent line */}
                <div className="absolute top-0 left-0 w-10 h-px bg-gradient-to-r from-accent to-transparent" />
                
                {/* Hover Glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-accent/5 to-transparent transition-opacity duration-300 pointer-events-none" />

                {/* Icon Container */}
                <div className="w-12 h-12 rounded-xl bg-accent/15 flex items-center justify-center mb-6 relative z-10 transition-transform duration-300 group-hover:scale-110">
                  <IconComponent
                    style={{ color: feat.color }}
                    className="w-5.5 h-5.5"
                  />
                </div>

                {/* Content */}
                <h3 className="font-grotesk font-bold text-lg text-white mb-3 relative z-10 transition-colors duration-300 group-hover:text-accentLight">
                  {feat.title}
                </h3>
                <p className="text-textSecondary text-sm leading-relaxed relative z-10">
                  {feat.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
