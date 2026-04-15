"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Droplets, Layers, Building, Syringe, Anchor } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const serviceDetails: { title: string; icon: LucideIcon; accent: string; content: { subtitle: string; text: string }[] }[] = [
  {
    title: "Waterproofing Solutions",
    icon: Droplets,
    accent: "from-royal to-teal",
    content: [
      {
        subtitle: "Cementitious Waterproofing",
        text: "Ideal for wet areas like bathrooms, kitchens, and basements. Uses cement-based coatings that bond with concrete surfaces for long-lasting protection.",
      },
      {
        subtitle: "Bituminous Waterproofing",
        text: "Perfect for flat roofs and foundations. Bitumen-based membranes provide excellent water resistance and UV protection.",
      },
      {
        subtitle: "Polyurethane Waterproofing",
        text: "Premium liquid-applied membrane for terraces, balconies, and exposed areas. Highly flexible, seamless, and UV-resistant.",
      },
    ],
  },
  {
    title: "Epoxy Flooring",
    icon: Layers,
    accent: "from-teal to-teal-light",
    content: [
      {
        subtitle: "Self-Leveling Epoxy",
        text: "Creates a smooth, seamless, and glossy surface ideal for commercial spaces, showrooms, and warehouses.",
      },
      {
        subtitle: "Key Benefits",
        text: "Exceptional durability, chemical and stain resistance, easy maintenance, anti-slip options available, and aesthetically superior finish.",
      },
      {
        subtitle: "Applications",
        text: "Factories, hospitals, parking areas, laboratories, residential garages, and commercial kitchens.",
      },
    ],
  },
  {
    title: "Structural Strengthening & Repair",
    icon: Building,
    accent: "from-gold to-gold-light",
    content: [
      {
        subtitle: "Carbon Fiber Reinforcement",
        text: "Non-intrusive strengthening using CFRP wraps and plates to increase load capacity of beams, columns, and slabs.",
      },
      {
        subtitle: "Concrete Repair",
        text: "Comprehensive repair of spalled, cracked, or deteriorated concrete using specialized repair mortars and techniques.",
      },
      {
        subtitle: "Retrofitting",
        text: "Upgrading existing structures to meet current seismic codes and safety standards through jacketing, bracing, and reinforcement.",
      },
    ],
  },
  {
    title: "PU Injection",
    icon: Syringe,
    accent: "from-royal to-royal-light",
    content: [
      {
        subtitle: "Leak Sealing",
        text: "Polyurethane injection for sealing active water leaks in basements, tunnels, and underground structures.",
      },
      {
        subtitle: "Crack Injection",
        text: "Fill and seal cracks in concrete to prevent water infiltration and restore structural integrity.",
      },
      {
        subtitle: "Joint Treatment",
        text: "Effective sealing of construction joints, cold joints, and pipe penetrations.",
      },
    ],
  },
  {
    title: "Chemical Anchoring",
    icon: Anchor,
    accent: "from-teal to-gold",
    content: [
      {
        subtitle: "High-Strength Bonding",
        text: "Epoxy and vinyl ester-based chemical anchors for rebar connections, post-installed anchors, and structural fixings.",
      },
      {
        subtitle: "Applications",
        text: "Steel-to-concrete connections, curtain wall fixings, heavy machinery anchoring, and structural extensions.",
      },
      {
        subtitle: "Advantages",
        text: "No expansion stress, suitable for close-to-edge installations, high load capacity, and vibration-resistant.",
      },
    ],
  },
];

export default function DetailedServices() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="relative py-8 md:py-12 lg:py-14 section-gradient-2 overflow-hidden">
      <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-royal/[0.04] rounded-full blur-[100px]" />
      <div className="noise-overlay absolute inset-0 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-12 md:mb-20">
          <span className="inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold tracking-[0.2em] uppercase text-gold glass-card rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            In Detail
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white">
            Service <span className="gradient-text">Details</span>
          </h2>
          <div className="mt-4 mx-auto w-16 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent rounded-full" />
          <p className="mt-8 text-lg md:text-xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
            Deep dive into our specialized services and understand how we
            deliver excellence at every step.
          </p>
        </AnimatedSection>

        <div className="space-y-4">
          {serviceDetails.map((service, index) => {
            const isOpen = openIndex === index;
            return (
              <AnimatedSection key={service.title} delay={index * 0.08}>
                <div className={`glass-card rounded-2xl overflow-hidden transition-all duration-500 ${isOpen ? "ring-1 ring-white/10" : ""}`}>
                  <button
                    onClick={() =>
                      setOpenIndex(isOpen ? null : index)
                    }
                    className="w-full flex items-center gap-4 p-6 md:p-7 text-left hover:bg-white/[0.03] transition-colors duration-300"
                  >
                    <div className={`w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br ${service.accent} flex items-center justify-center shadow-lg`}>
                      <service.icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="flex-1 text-lg font-semibold text-white">
                      {service.title}
                    </span>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${isOpen ? "bg-royal/15" : "bg-white/[0.05]"}`}
                    >
                      <ChevronDown className={`w-4 h-4 transition-colors duration-300 ${isOpen ? "text-royal" : "text-slate-500"}`} />
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 md:px-7 pb-7 space-y-5 border-t border-white/[0.06] pt-5">
                          {service.content.map((item, ci) => (
                            <motion.div
                              key={item.subtitle}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: ci * 0.1, duration: 0.3 }}
                              className="flex gap-4"
                            >
                              <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-royal/50 shrink-0" />
                              <div>
                                <h4 className="text-sm font-semibold text-royal mb-1.5">
                                  {item.subtitle}
                                </h4>
                                <p className="text-sm text-slate-400 leading-relaxed">
                                  {item.text}
                                </p>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
