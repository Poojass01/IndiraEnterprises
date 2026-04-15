"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

export default function Founder() {
  return (
    <section className="relative py-8 md:py-12 lg:py-14 section-gradient-1 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-royal/[0.04] rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-teal/[0.04] rounded-full blur-[100px]" />
      <div className="noise-overlay absolute inset-0 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <AnimatedSection className="text-center mb-12 md:mb-16">
          <span className="inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold tracking-[0.2em] uppercase text-gold glass-card rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            Leadership
          </span>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white">
            Meet Our <span className="gradient-text">Founder</span>
          </h2>

          <div className="mt-4 mx-auto w-16 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent rounded-full" />
        </AnimatedSection>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-8 lg:gap-10 items-center">
          {/* Circular Image */}
          <AnimatedSection delay={0.1} direction="left">
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="relative mx-auto lg:mx-0 flex justify-center"
            >
              <div className="relative w-[320px] h-[320px] md:w-[360px] md:h-[360px] rounded-full overflow-hidden border border-white/10 shadow-2xl shadow-black/30">
                <img
                  src="/founder.png"
                  alt="Mr. Santhosh Paul Raj"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Decorative Glow */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-royal/10 to-teal/10 blur-2xl -z-10 scale-110" />
            </motion.div>
          </AnimatedSection>

          {/* Content */}
          <AnimatedSection delay={0.2} direction="right">
            <div className="space-y-6 lg:pl-0">
              <div>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">
                  Mr. Santhosh Paul Raj
                </h3>

                <p className="text-teal font-semibold text-lg tracking-wide">
                  Founder & Managing Director
                </p>
              </div>

              <div className="w-16 h-0.5 bg-gradient-to-r from-gold to-transparent rounded-full" />

              <p className="text-base md:text-lg text-slate-300 leading-relaxed">
                With a vision to transform properties across Chennai, Mr.
                Santhosh Paul Raj founded Indira Enterprises in 2017. His
                commitment to precision, innovation, and quality craftsmanship
                has driven the company to become a trusted name in the
                construction industry.
              </p>

              <p className="text-base md:text-lg text-slate-300 leading-relaxed">
                Under his leadership, Indira Enterprises has successfully
                delivered numerous projects in renovation, waterproofing, epoxy
                flooring, and structural strengthening — consistently exceeding
                client expectations with durable, stylish, and high-performance
                solutions.
              </p>

              {/* Stats */}
              <div className="flex flex-wrap gap-4 pt-2">
                {[
                  { value: "8+", label: "Years Experience" },
                  { value: "100%", label: "Client Satisfaction" },
                  { value: "50+", label: "Expert Team" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="glass-card rounded-xl p-4 text-center border-glow min-w-[120px]"
                  >
                    <p className="text-2xl font-bold gradient-text">
                      {stat.value}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}