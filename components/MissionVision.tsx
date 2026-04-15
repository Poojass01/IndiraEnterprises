"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

export default function MissionVision() {
  return (
    <section className="relative py-8 md:py-12 lg:py-14 section-gradient-1 overflow-hidden">
      {/* Decorative background */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-[0.04]"
        style={{
          background:
            "radial-gradient(circle, rgba(58,119,234,0.15) 0%, transparent 65%)",
        }}
      />
      <div className="noise-overlay absolute inset-0 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-12 md:mb-20">
          <span className="inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold tracking-[0.2em] uppercase text-gold glass-card rounded-full mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            Our Purpose
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white">
            Mission & <span className="gradient-text">Vision</span>
          </h2>
          <div className="mt-4 mx-auto w-16 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent rounded-full" />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {/* Mission Card */}
          <AnimatedSection delay={0.15} direction="left">
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group relative h-full rounded-3xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-500"
            >
              {/* Image */}
              <img
                src="/Renovation/2.webp"
                alt="Our Mission"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/80 to-navy/40" />

              <div className="relative z-10 p-8 md:p-10 lg:p-12 flex flex-col justify-end min-h-[400px]">
                <h3 className="text-2xl lg:text-3xl font-bold text-white mb-5">
                  Our Mission
                </h3>
                <p className="text-slate-300 leading-relaxed text-base lg:text-lg font-light">
                  &ldquo;To revitalize spaces through innovative renovation
                  solutions, creating environments that are stylish, durable,
                  and highly functional. We are committed to delivering
                  excellence that exceeds expectations.&rdquo;
                </p>
                <div className="mt-8 flex flex-wrap gap-2.5">
                  {["Innovation", "Durability", "Style"].map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-1.5 text-xs font-medium text-royal bg-royal/[0.15] border border-royal/20 rounded-full backdrop-blur-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatedSection>

          {/* Vision Card */}
          <AnimatedSection delay={0.25} direction="right">
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group relative h-full rounded-3xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-500"
            >
              {/* Image */}
              <img
                src="/Renovation/3.webp"
                alt="Our Vision"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/80 to-navy/40" />

              <div className="relative z-10 p-8 md:p-10 lg:p-12 flex flex-col justify-end min-h-[400px]">
                <h3 className="text-2xl lg:text-3xl font-bold text-white mb-5">
                  Our Vision
                </h3>
                <p className="text-slate-300 leading-relaxed text-base lg:text-lg font-light">
                  &ldquo;To be a leading name in renovation and property
                  transformation, setting new benchmarks in quality, innovation,
                  and sustainability. We aim to create enduring spaces that blend
                  aesthetics with functionality, enhancing the value of every
                  property we touch.&rdquo;
                </p>
                <div className="mt-8 flex flex-wrap gap-2.5">
                  {["Leadership", "Quality", "Sustainability"].map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-1.5 text-xs font-medium text-gold bg-gold/[0.15] border border-gold/20 rounded-full backdrop-blur-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
