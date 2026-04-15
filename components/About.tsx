"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

export default function About() {
  return (
    <section
      id="about"
      className="relative py-8 md:py-12 lg:py-14 section-gradient-2 overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-royal/[0.04] rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-teal/[0.04] rounded-full blur-[100px]" />
      <div className="noise-overlay absolute inset-0 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-12 md:mb-16">
          <span className="inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold tracking-[0.2em] uppercase text-teal glass-card rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-teal" />
            About Us
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white">
            Building Trust Since{" "}
            <span className="gradient-text">2017</span>
          </h2>
          <div className="mt-4 mx-auto w-16 h-0.5 bg-gradient-to-r from-transparent via-teal to-transparent rounded-full" />
        </AnimatedSection>

        {/* Two-column layout: Image + Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Image */}
          <AnimatedSection delay={0.1} direction="left">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden border border-white/10 shadow-xl shadow-black/20">
                <img
                  src="/Renovation/1.webp"
                  alt="Indira Enterprises - Construction and Renovation"
                  className="w-full h-[400px] lg:h-[500px] object-cover"
                />
              </div>
              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="absolute -bottom-6 -right-4 lg:-right-6 glass-card rounded-2xl p-5 border border-white/10 shadow-xl"
              >
                <div className="text-center">
                  <span className="text-3xl font-bold gradient-text">8+</span>
                  <p className="text-xs text-slate-400 mt-1">Years of<br />Excellence</p>
                </div>
              </motion.div>
            </div>
          </AnimatedSection>

          {/* Content */}
          <AnimatedSection delay={0.2} direction="right">
            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight">
                Indira Enterprises{" "}
                <span className="gradient-text-teal">Since 2017</span>
              </h3>

              <p className="text-base md:text-lg text-slate-300 leading-relaxed">
                Established in 2017, Indira Enterprises is a trusted name in
                property transformation, specializing in high-quality
                renovations for commercial and residential spaces. With a focus
                on precision, innovation, and excellence, we redefine interiors
                and structures to enhance aesthetics, functionality, and value.
              </p>

              <p className="text-base md:text-lg text-slate-300 leading-relaxed">
                We provide expert solutions in renovation, waterproofing, epoxy
                flooring, and structural strengthening for durable, stylish, and
                high-performance spaces. Build stronger, live better with Indira
                Enterprises.
              </p>

              <div className="pt-2">
                <p className="text-sm text-teal font-semibold tracking-wider uppercase mb-4">
                  Strength. Style. Sustainability.
                </p>

                {/* Key highlights as tags */}
                <div className="flex flex-wrap gap-3">
                  {[
                    "Renovation",
                    "Waterproofing",
                    "Epoxy Flooring",
                    "Structural Strengthening",
                    "PU Injection",
                    "Chemical Anchoring",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-2 text-xs font-medium text-royal bg-royal/[0.1] border border-royal/15 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4">
                <a
                  href="#services"
                  className="btn-premium rounded-full px-8 py-3 text-white font-semibold bg-gradient-to-r from-royal to-teal shadow-lg shadow-royal/25 hover:shadow-2xl transition inline-block"
                >
                  Explore Our Services
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
