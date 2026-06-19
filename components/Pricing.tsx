"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { fadeUp, viewportOnce } from "@/lib/variants";

const plans = [
  {
    name: "Starter",
    price: { monthly: 0, annual: 0 },
    desc: "Perfect for individuals and small experiments.",
    features: [
      "Up to 3 projects",
      "5GB storage",
      "Basic analytics",
      "Email support",
      "API access",
    ],
    cta: "Get Started Free",
    popular: false,
  },
  {
    name: "Pro",
    price: { monthly: 29, annual: 23 },
    desc: "For growing teams that need more power.",
    features: [
      "Unlimited projects",
      "100GB storage",
      "Advanced analytics",
      "Priority support",
      "API access",
      "Custom domains",
      "Team collaboration",
      "SSO",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: { monthly: 99, annual: 79 },
    desc: "For large orgs with custom requirements.",
    features: [
      "Everything in Pro",
      "Unlimited storage",
      "Dedicated support",
      "SLA guarantee",
      "Custom integrations",
      "On-premise option",
      "Audit logs",
      "Custom contracts",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section
      id="pricing"
      className="bg-bgSecondary py-32 px-[5%] relative overflow-hidden"
    >
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-accent/5 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="uppercase tracking-[0.3em] text-accentLight text-xs font-bold block mb-3"
          >
            PRICING
          </motion.span>
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="text-[clamp(2rem,4vw,3.5rem)] font-grotesk font-black text-white leading-tight mb-4"
          >
            Honest, Transparent Pricing
          </motion.h2>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="text-textSecondary text-base leading-relaxed"
          >
            Choose the perfect plan for your project. No hidden fees or surprise charges.
          </motion.p>
        </div>

        {/* Billing Toggle */}
        <div className="flex flex-col items-center gap-4 mb-20">
          <div className="inline-flex items-center bg-white/5 rounded-full p-1 relative">
            <button
              onClick={() => setIsAnnual(false)}
              data-cursor="pointer"
              className={`relative z-10 px-6 py-2 rounded-full text-sm font-grotesk font-bold transition-colors duration-300 ${
                !isAnnual ? "text-white" : "text-textSecondary hover:text-white"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              data-cursor="pointer"
              className={`relative z-10 px-6 py-2 rounded-full text-sm font-grotesk font-bold transition-colors duration-300 ${
                isAnnual ? "text-white" : "text-textSecondary hover:text-white"
              }`}
            >
              Annual
            </button>
            {/* Sliding Pill Background */}
            <motion.div
              layout
              className="absolute inset-y-1 bg-accent rounded-full z-0"
              style={{
                left: isAnnual ? "50%" : "4px",
                right: isAnnual ? "4px" : "50%",
              }}
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
            />
          </div>

          {/* Save 20% Badge */}
          <div className="h-6 flex items-center">
            <AnimatePresence>
              {isAnnual && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.8, y: 5 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: 5 }}
                  className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full font-bold tracking-wider"
                >
                  Save 20% on Annual Plans
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {plans.map((plan, index) => {
            const currentPrice = isAnnual ? plan.price.annual : plan.price.monthly;

            return (
              <motion.div
                key={plan.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                className={`rounded-2xl p-8 bg-white/[0.025] relative overflow-hidden flex flex-col min-h-[580px] transition-all duration-300 ${
                  plan.popular
                    ? "border-2 border-accent shadow-[0_0_60px_rgba(124,58,237,0.1)] md:scale-[1.03]"
                    : "border border-white/7 hover:border-white/15"
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-px left-1/2 -translate-x-1/2 bg-accent text-white text-xs font-grotesk font-bold px-4 py-1 rounded-b-xl tracking-wider uppercase select-none">
                    MOST POPULAR
                  </div>
                )}

                {/* Header */}
                <div className="mb-6">
                  <span className="text-accentLight font-grotesk font-bold text-sm uppercase tracking-widest block mb-4">
                    {plan.name}
                  </span>
                  <div className="flex items-start text-white mb-3">
                    <span className="text-2xl text-textSecondary font-grotesk mt-2 mr-0.5">
                      $
                    </span>
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={currentPrice}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.25 }}
                        className="font-grotesk font-black text-5xl"
                      >
                        {currentPrice}
                      </motion.span>
                    </AnimatePresence>
                    <span className="text-base text-textSecondary font-grotesk self-end mb-1 ml-1">
                      /mo
                    </span>
                  </div>
                  <p className="text-textSecondary text-sm min-h-[40px]">
                    {plan.desc}
                  </p>
                </div>

                <div className="border-t border-white/7 my-6" />

                {/* Features List */}
                <ul className="space-y-4 flex-grow">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex gap-3 items-start">
                      <CheckCircle2 className="w-4.5 h-4.5 text-accentLight flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-textSecondary">{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <div className="mt-8">
                  {plan.popular ? (
                    <motion.a
                      href="#signup"
                      data-cursor="pointer"
                      whileHover={{
                        scale: 1.02,
                        boxShadow: "0 0 30px rgba(124,58,237,0.4)",
                      }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full inline-block text-center py-3.5 bg-accent text-white rounded-xl font-grotesk font-bold text-sm transition-all duration-200"
                    >
                      {plan.cta}
                    </motion.a>
                  ) : (
                    <motion.a
                      href="#signup"
                      data-cursor="pointer"
                      whileHover={{
                        borderColor: "#a78bfa",
                        backgroundColor: "rgba(124,58,237,0.08)",
                      }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full inline-block text-center py-3.5 border border-white/15 text-white rounded-xl font-grotesk font-bold text-sm transition-all duration-200"
                    >
                      {plan.cta}
                    </motion.a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
