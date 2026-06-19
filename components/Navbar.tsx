"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Features", href: "#features", id: "features" },
  { name: "About", href: "#about", id: "about" },
  { name: "Pricing", href: "#pricing", id: "pricing" },
  { name: "Blog", href: "#blog", id: "blog" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observerOptions = {
      root: null,
      rootMargin: "-40% 0px -50% 0px",
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach((section) => observer.observe(section));
    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-400",
        isScrolled
          ? "backdrop-blur-2xl bg-bgPrimary/80 border-b border-white/7 shadow-[0_4px_40px_rgba(0,0,0,0.4)] py-4"
          : "bg-transparent py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo (left) */}
        <a
          href="#"
          data-cursor="pointer"
          className="flex items-center gap-2 group"
        >
          <div className="w-2.5 h-2.5 bg-accent rounded-sm inline-block group-hover:rotate-45 transition-transform duration-300" />
          <span className="font-grotesk font-900 text-white text-xl tracking-wider">
            NEXUS
          </span>
        </a>

        {/* Links (center) */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <motion.a
                key={link.name}
                href={link.href}
                data-cursor="pointer"
                whileHover={{ letterSpacing: "0.04em" }}
                className={cn(
                  "relative py-2 text-sm font-medium transition-colors duration-300",
                  isActive ? "text-accentLight" : "text-white/80 hover:text-white"
                )}
              >
                {link.name}
                {isActive && (
                  <motion.span
                    layoutId="activeUnderline"
                    className="absolute bottom-0 left-0 right-0 h-px bg-accentLight"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </motion.a>
            );
          })}
        </div>

        {/* Right side Actions */}
        <div className="hidden md:flex items-center gap-6">
          <a
            href="#login"
            data-cursor="pointer"
            className="text-textSecondary hover:text-white text-sm font-medium transition-colors"
          >
            Login
          </a>
          <motion.a
            href="#signup"
            data-cursor="pointer"
            whileHover={{
              scale: 1.03,
              borderColor: "#7c3aed",
              backgroundColor: "rgba(124,58,237,0.15)",
            }}
            whileTap={{ scale: 0.97 }}
            className="border border-white/20 text-white px-5 py-2 rounded-lg text-sm font-grotesk font-bold transition-colors"
          >
            Get Started
          </motion.a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          data-cursor="pointer"
          className="flex flex-col gap-1.5 md:hidden w-6 h-6 justify-center items-center z-50 focus:outline-none"
          aria-label="Toggle Menu"
        >
          <motion.span
            animate={isMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
            className="w-5 h-0.5 bg-white rounded-full origin-center"
          />
          <motion.span
            animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="w-5 h-0.5 bg-white rounded-full"
          />
          <motion.span
            animate={isMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
            className="w-5 h-0.5 bg-white rounded-full origin-center"
          />
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-bgPrimary/97 backdrop-blur-xl border-b border-white/7"
          >
            <div className="flex flex-col items-center gap-6 py-8 px-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    "text-lg font-medium tracking-wide transition-colors",
                    activeSection === link.id ? "text-accentLight" : "text-white/80 hover:text-white"
                  )}
                >
                  {link.name}
                </a>
              ))}
              <div className="w-full h-px bg-white/5 my-2" />
              <a
                href="#login"
                onClick={() => setIsMenuOpen(false)}
                className="text-textSecondary hover:text-white transition-colors"
              >
                Login
              </a>
              <motion.a
                href="#signup"
                onClick={() => setIsMenuOpen(false)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full text-center border border-white/20 text-white py-3 rounded-lg text-sm font-grotesk font-bold"
              >
                Get Started
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
