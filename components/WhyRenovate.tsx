"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const reasons = [
  {
    title: "Increase Property Value",
    description:
      "Renovate before selling to maximize returns and attract premium buyers.",
    image:
      "/Renovation/1a.webp",
    number: "01",
  },
  {
    title: "Adapt for New Tenants",
    description:
      "Customize spaces to meet new tenant requirements and preferences.",
    image:
      "/Renovation/2.webp",
    number: "02",
  },
  {
    title: "Update Outdated Spaces",
    description:
      "Modernize aging interiors and exteriors with contemporary designs for a fresh look.",
    image:
      "/Renovation/3.webp",
    number: "03",
  },
  {
    title: "Personalize Your Space",
    description:
      "Transform your environment to reflect your style and personality.",
    image:
      "/WaterProofing/water1.png",
    number: "04",
  },
  {
    title: "Improve Functionality",
    description:
      "Optimize the function and efficiency of every room in your property.",
    image:
      "/EpoxyFlooring/1.webp",
    number: "05",
  },
];

export default function WhyRenovate() {
  return (
    <section className="relative py-8 md:py-12 lg:py-14 section-gradient-2 overflow-hidden">
      {/* Background decor */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-teal/[0.04] rounded-full blur-[120px]" />
      <div className="noise-overlay absolute inset-0 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-12 md:mb-20">
          <span className="inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold tracking-[0.2em] uppercase text-teal glass-card rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-teal" />
            Why Renovate
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white">
            Why Should You{" "}
            <span className="gradient-text">Renovate?</span>
          </h2>
          <div className="mt-4 mx-auto w-16 h-0.5 bg-gradient-to-r from-transparent via-teal to-transparent rounded-full" />
          <p className="mt-8 text-lg md:text-xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
            Renovation isn&apos;t just about aesthetics — it&apos;s a smart
            investment that adds value, comfort, and functionality to your
            property.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {reasons.map((reason, index) => (
            <AnimatedSection key={reason.title} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative rounded-2xl overflow-hidden h-[280px] border border-white/10 hover:border-white/20 transition-all duration-500 cursor-pointer"
              >
                {/* Image */}
                <img
                  src={reason.image}
                  alt={reason.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />

                {/* Number badge */}
                <span className="absolute top-3 right-3 text-[11px] font-bold text-white/80 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 select-none tracking-wide">
                  {reason.number}
                </span>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-teal transition-colors duration-500">
                    {reason.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors duration-500">
                    {reason.description}
                  </p>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
