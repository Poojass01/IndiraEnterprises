"use client";

import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Phone,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import type { ServiceDetail } from "@/lib/services-data";

interface Props {
  service: ServiceDetail;
  prevService: { slug: string; title: string } | null;
  nextService: { slug: string; title: string } | null;
}

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: {
    duration: 0.7,
    delay,
    ease: [0.21, 0.47, 0.32, 0.98] as const,
  },
});

export default function ServiceDetailClient({
  service,
  prevService,
  nextService,
}: Props) {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Hero Banner */}
        <section className="relative pt-24 pb-16 md:pt-28 md:pb-24 overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/40" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeUp(0.1)} className="max-w-2xl">
              <a
                href="/#services"
                className="inline-flex items-center gap-2 text-sm text-teal hover:text-teal-light transition-colors mb-6"
              >
                <ArrowLeft className="w-4 h-4" />
                All Services
              </a>
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold text-white leading-tight mb-4">
                {service.title}
              </h1>
              <p className="text-lg text-teal font-medium mb-4">
                {service.tagline}
              </p>
              <p className="text-lg text-slate-300 leading-relaxed max-w-xl">
                {service.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="/#contact"
                  className="btn-premium rounded-full px-8 py-3 text-white font-semibold bg-gradient-to-r from-royal to-teal shadow-lg shadow-royal/25 hover:shadow-2xl transition"
                >
                  Get a Quote
                </a>
                <a
                  href="tel:+918870902530"
                  className="inline-flex items-center gap-2 rounded-full px-8 py-3 text-slate-200 glass-card hover:shadow-lg transition"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="relative py-16 md:py-24 section-gradient-1 overflow-hidden">
          <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-royal/[0.04] rounded-full blur-[120px]" />
          <div className="noise-overlay absolute inset-0 pointer-events-none" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeUp(0.1)} className="text-center mb-12 md:mb-16">
              <span className="inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold tracking-[0.2em] uppercase text-royal glass-card rounded-full mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-royal" />
                Key Features
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
                What&apos;s{" "}
                <span className="gradient-text">Included</span>
              </h2>
              <div className="mt-4 mx-auto w-16 h-0.5 bg-gradient-to-r from-transparent via-royal to-transparent rounded-full" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {service.features.map((feature, i) => (
                <motion.div
                  key={`${feature.title}-${i}`}
                  {...fadeUp(0.1 + i * 0.1)}
                  className="group glass-card rounded-2xl p-6 md:p-8 border-glow hover:border-white/15 transition-all duration-500"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br from-royal/20 to-teal/20 flex items-center justify-center border border-royal/15 group-hover:border-royal/30 transition-all duration-500">
                      <CheckCircle2 className="w-5 h-5 text-teal" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-teal transition-colors duration-500">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors duration-500">
                        {feature.text}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="relative py-16 md:py-24 section-gradient-2 overflow-hidden">
          <div className="noise-overlay absolute inset-0 pointer-events-none" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeUp(0.1)} className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Project{" "}
                <span className="gradient-text-teal">Gallery</span>
              </h2>
              <div className="mt-4 mx-auto w-16 h-0.5 bg-gradient-to-r from-transparent via-teal to-transparent rounded-full" />
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {service.gallery.map((item, i) => (
                <motion.div
                  key={`${item.alt}-${i}`}
                  {...fadeUp(0.1 + i * 0.1)}
                  className="group rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-500"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-16 md:py-24 section-gradient-1 overflow-hidden">
          <div className="noise-overlay absolute inset-0 pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div {...fadeUp(0.1)}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
                Ready to Get Started?
              </h2>
              <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                Contact us today for a free consultation on your{" "}
                {service.title.toLowerCase()} project. Our experts are ready to
                help you achieve the best results.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="/#contact"
                  className="btn-premium rounded-full px-10 py-4 text-white font-semibold bg-gradient-to-r from-royal to-teal shadow-lg shadow-royal/25 hover:shadow-2xl transition text-lg"
                >
                  Contact Us
                </a>
                <a
                  href="https://wa.me/918870902530"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full px-10 py-4 text-slate-200 glass-card hover:shadow-lg transition text-lg font-semibold"
                >
                  WhatsApp Us
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Prev/Next Navigation */}
        <section className="relative py-8 section-gradient-2 border-t border-white/10">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              {prevService ? (
                <a
                  href={`/services/${prevService.slug}`}
                  className="group flex items-center gap-3 text-slate-400 hover:text-teal transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-500">
                      Previous
                    </p>
                    <p className="text-sm font-medium">{prevService.title}</p>
                  </div>
                </a>
              ) : (
                <div />
              )}
              {nextService ? (
                <a
                  href={`/services/${nextService.slug}`}
                  className="group flex items-center gap-3 text-slate-400 hover:text-teal transition-colors text-right"
                >
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-500">
                      Next
                    </p>
                    <p className="text-sm font-medium">{nextService.title}</p>
                  </div>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              ) : (
                <div />
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
