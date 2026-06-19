"use client";

import { motion } from "framer-motion";
import { Twitter, Github, Linkedin } from "lucide-react";

const productLinks = [
  { name: "Features", href: "#features" },
  { name: "Integrations", href: "#about" },
  { name: "Pricing", href: "#pricing" },
  { name: "Changelog", href: "#" },
  { name: "Roadmap", href: "#" },
];

const companyLinks = [
  { name: "About Us", href: "#about" },
  { name: "Careers", href: "#" },
  { name: "Blog", href: "#blog" },
  { name: "Security", href: "#" },
  { name: "Contact", href: "#" },
];

const legalLinks = [
  { name: "Terms of Service", href: "#" },
  { name: "Privacy Policy", href: "#" },
  { name: "Cookie Policy", href: "#" },
  { name: "SLA Agreement", href: "#" },
  { name: "GDPR Compliance", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-bgPrimary border-t border-white/7 pt-20 pb-10 px-[5%] relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Top Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 pb-16 border-b border-white/7">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="flex items-center gap-2 group">
              <div className="w-2.5 h-2.5 bg-accent rounded-sm inline-block group-hover:rotate-45 transition-transform duration-300" />
              <span className="font-grotesk font-900 text-white text-xl tracking-wider">
                NEXUS
              </span>
            </a>
            <p className="text-textSecondary text-sm leading-relaxed mt-4 max-w-[200px]">
              The smarter, edge-optimized way to ship digital products globally.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3 mt-6">
              {[
                { icon: Twitter, href: "https://twitter.com" },
                { icon: Github, href: "https://github.com" },
                { icon: Linkedin, href: "https://linkedin.com" },
              ].map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="pointer"
                    whileHover={{
                      borderColor: "#7c3aed",
                      color: "#a78bfa",
                      scale: 1.1,
                    }}
                    className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-textSecondary transition-colors duration-200"
                  >
                    <Icon className="w-4 h-4" />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-white font-grotesk font-bold text-sm mb-5">
              Product
            </h4>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    data-cursor="pointer"
                    className="text-textSecondary text-sm hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-white font-grotesk font-bold text-sm mb-5">
              Company
            </h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    data-cursor="pointer"
                    className="text-textSecondary text-sm hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-white font-grotesk font-bold text-sm mb-5">
              Legal
            </h4>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    data-cursor="pointer"
                    className="text-textSecondary text-sm hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="flex justify-between items-center pt-8 flex-wrap gap-4">
          <p className="text-textSecondary/60 text-xs">
            © 2026 NEXUS. All rights reserved.
          </p>
          <p className="text-textSecondary/60 text-xs">
            Made with ♥ by NEXUS Team
          </p>
        </div>
      </div>
    </footer>
  );
}
