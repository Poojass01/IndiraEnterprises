"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const services = [
  {
    title: "Renovation Work",
    slug: "renovation-work",
    description:
      "Complete residential and commercial renovation — painting, doors & windows, kitchen & bathroom upgrades, and room reconfiguration.",
    image:
      "/Renovation/1.webp",
    gradient: "from-royal to-teal",
  },
  {
    title: "Waterproofing Coating",
    slug: "waterproofing-coating",
    description:
      "Advanced cementitious, bituminous, and polyurethane waterproofing coatings that protect buildings from rain and underground moisture.",
    image:
      "/WaterProofing/water1.png",
    gradient: "from-teal to-teal-light",
  },
  {
    title: "Epoxy Flooring",
    slug: "epoxy-flooring",
    description:
      "High-performance, chemical-resistant epoxy flooring that's durable, stain-proof, hygienic, and available in customizable finishes.",
    image:
      "/EpoxyFlooring/1.webp",
    gradient: "from-royal-light to-royal",
  },
  {
    title: "Rehabilitation & Retrofitting",
    slug: "rehabilitation-retrofitting",
    description:
      "Structural strengthening, foundation underpinning, and FRP upgrades to restore and enhance existing structures to modern codes.",
    image:
      "/RetroAndRehabi/1.webp",
    gradient: "from-gold to-gold-light",
  },
  {
    title: "PU Injection",
    slug: "pu-injection",
    description:
      "Polyurethane injection for effective sealing of cracks, gaps, and leaks — creating a waterproof barrier that reinforces structural integrity.",
    image:
      "/PUinjection/image.png",
    gradient: "from-teal to-royal",
  },
  {
    title: "Chemical Anchoring",
    slug: "chemical-anchoring",
    description:
      "Resin-based anchoring for securing railings, concrete stairs, and high-load structures with strong, durable connections.",
    image:
      "/ChemicalAnchoring/image.png",
    gradient: "from-royal to-gold",
  },
  {
    title: "Joint Sealant Works",
    slug: "joint-sealant-works",
    description:
      "Durable, waterproof joint sealing for concrete, glass, metal, and wood — enhancing structural integrity and aesthetics.",
    image:
      "/JointSealant/image.png",
    gradient: "from-gold-light to-teal",
  },
  {
    title: "Floor Densifier",
    slug: "floor-densifier",
    description:
      "Crystalline bond concrete densifier that strengthens floors, reduces dusting, and enhances stain resistance for long-lasting performance.",
    image:
      "/FloorDensifier/image.png",
    gradient: "from-teal-light to-royal",
  },
];

export { services };

export default function Services() {
  return (
    <section
      id="services"
      className="relative py-8 md:py-12 lg:py-14 section-gradient-1 overflow-hidden"
    >
      {/* Decorative blobs */}
      <motion.div
        animate={{ x: [0, 20, -10, 0], y: [0, -20, 15, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 right-[-10%] w-[500px] h-[500px] bg-royal/[0.04] rounded-full blur-[120px]"
      />
      <motion.div
        animate={{ x: [0, -15, 25, 0], y: [0, 25, -15, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 left-[-10%] w-[500px] h-[500px] bg-teal/[0.04] rounded-full blur-[120px]"
      />
      <div className="noise-overlay absolute inset-0 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-12 md:mb-20">
          <span className="inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold tracking-[0.2em] uppercase text-royal glass-card rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-royal" />
            Our Services
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white">
            What We <span className="gradient-text">Offer</span>
          </h2>
          <div className="mt-4 mx-auto w-16 h-0.5 bg-gradient-to-r from-transparent via-royal to-transparent rounded-full" />
          <p className="mt-8 text-lg md:text-xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
            Comprehensive construction and renovation solutions delivered with
            precision, quality materials, and expert craftsmanship.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {services.map((service, index) => (
            <AnimatedSection key={service.title} delay={index * 0.08}>
              <a href={`/services/${service.slug}`}>
                <motion.div
                  whileHover={{ y: -10, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 280, damping: 20 }}
                  className="group relative rounded-2xl overflow-hidden cursor-pointer h-[320px] border border-white/10 hover:border-white/20 transition-all duration-500"
                >
                  {/* Image */}
                  <img
                    src={service.image}
                    alt={service.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />

                  {/* Gradient overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-15 transition-opacity duration-500`}
                  />

                  {/* Arrow */}
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center text-transparent group-hover:text-white group-hover:bg-white/10 backdrop-blur-md transition-all duration-500 border border-transparent group-hover:border-white/10">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-teal transition-colors duration-500">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors duration-500 line-clamp-2">
                      {service.description}
                    </p>
                    <div
                      className={`mt-3 h-0.5 w-0 bg-gradient-to-r ${service.gradient} group-hover:w-full transition-all duration-700 rounded-full`}
                    />
                  </div>
                </motion.div>
              </a>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
