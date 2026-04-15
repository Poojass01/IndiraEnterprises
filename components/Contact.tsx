"use client";

import { useState, FormEvent } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
} from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const mapLink =
  "https://www.google.com/maps?vet=10CAAQoqAOahcKEwjIkPLw3--TAxUAAAAAHQAAAAAQCg..i&pvq=Cg0vZy8xMWZudzE5em4xIhgKEmluZGlyYSBlbnRlcnByaXNlcxACGAM&lqi=ChJpbmRpcmEgZW50ZXJwcmlzZXNIgfXTsNOtgIAIWhwQABABGAAYASISaW5kaXJhIGVudGVycHJpc2VzkgEVd2F0ZXJwcm9vZmluZ19jb21wYW55&fvr=1&cs=0&um=1&ie=UTF-8&fb=1&gl=in&sa=X&ftid=0x3a525c17d913dcc1:0xf70c3d07e0405aa2";

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "+91-8870902530",
    href: "tel:+918870902530",
  },
  {
    icon: Mail,
    label: "Email",
    value: "indiraenterprisesdm@gmail.com",
    href: "mailto:indiraenterprisesdm@gmail.com",
  },
  {
    icon: MapPin,
    label: "Address",
    value:
      "No.4/A, Nehru Street, MGR Nagar, Pallikaranai, Chennai - 600100",
    href: mapLink,
  },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");
    setSubmitted(false);
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(
          result.error || "Unable to send your message right now."
        );
      }

      form.reset();
      setSubmitted(true);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to send your message right now."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-8 md:py-12 lg:py-14 section-gradient-2 overflow-hidden"
    >
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-royal/[0.04] rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-teal/[0.04] rounded-full blur-[100px]" />
      <div className="noise-overlay absolute inset-0 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <AnimatedSection className="text-center mb-12 md:mb-20">
          <span className="inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold tracking-[0.2em] uppercase text-teal glass-card rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-teal" />
            Get in Touch
          </span>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white">
            Contact <span className="gradient-text">Us</span>
          </h2>

          <p className="mt-8 text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed font-light">
            Ready to transform your space? Reach out to us for a free
            consultation and let&apos;s discuss your project.
          </p>
        </AnimatedSection>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          {/* LEFT SIDE */}
          <AnimatedSection delay={0.1} direction="left">
            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold text-white">
                Let&apos;s Build Something{" "}
                <span className="gradient-text-teal">
                  Great Together
                </span>
              </h3>

              {contactInfo.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.08,
                    duration: 0.4,
                  }}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-gradient-to-br from-royal/20 to-teal/20 flex items-center justify-center border border-white/10">
                    <item.icon className="w-5 h-5 text-teal" />
                  </div>

                  <div>
                    <p className="text-xs text-slate-500 mb-1 uppercase tracking-wider">
                      {item.label}
                    </p>

                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-200 hover:text-teal transition text-sm sm:text-base"
                    >
                      {item.value}
                    </a>
                  </div>
                </motion.div>
              ))}

              {/* Integrated Map BELOW */}
              <div className="space-y-4">
  <div className="glass-card rounded-3xl overflow-hidden border-glow h-[250px] md:h-[270px] lg:h-[290px]">
    <iframe
      src="https://maps.google.com/maps?q=Indira%20Enterprises%20Pallikaranai%20Chennai&z=16&output=embed"
      className="w-full h-full border-0"
      loading="lazy"
      allowFullScreen
    ></iframe>
  </div>

  <a
    href="https://www.google.com/maps?vet=10CAAQoqAOahcKEwjIkPLw3--TAxUAAAAAHQAAAAAQCg..i&pvq=Cg0vZy8xMWZudzE5em4xIhgKEmluZGlyYSBlbnRlcnByaXNlcxACGAM&lqi=ChJpbmRpcmEgZW50ZXJwcmlzZXNIgfXTsNOtgIAIWhwQABABGAAYASISaW5kaXJhIGVudGVycHJpc2VzkgEVd2F0ZXJwcm9vZmluZ19jb21wYW55&fvr=1&cs=0&um=1&ie=UTF-8&fb=1&gl=in&sa=X&ftid=0x3a525c17d913dcc1:0xf70c3d07e0405aa2"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center justify-center w-full btn-premium"
  >
    Open Exact Location in Google Maps
  </a>
</div>
            </div>
          </AnimatedSection>

          {/* RIGHT SIDE FORM */}
          <AnimatedSection delay={0.2} direction="right">
            <div className="glass-card rounded-3xl p-8 md:p-10 border-glow">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-royal to-teal flex items-center justify-center">
                  <Send className="w-4 h-4 text-white" />
                </div>

                <h3 className="text-xl font-bold text-white">
                  Send Us a Message
                </h3>
              </div>

              {submitted ? (
                <div className="text-center py-16">
                  <CheckCircle2 className="w-14 h-14 text-teal mx-auto mb-4" />
                  <h4 className="text-xl font-semibold text-white">
                    Message Sent!
                  </h4>
                  <p className="text-slate-400 mt-2">
                    We&apos;ll get back to you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your Name"
                    className="glass-input w-full"
                  />

                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Email Address"
                    className="glass-input w-full"
                  />

                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="Phone Number"
                    className="glass-input w-full"
                  />

                  <textarea
                    rows={5}
                    name="message"
                    required
                    placeholder="Tell us about your project..."
                    className="glass-input w-full resize-none"
                  />

                  {errorMessage ? (
                    <p className="text-sm text-rose-300">{errorMessage}</p>
                  ) : null}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-premium w-full flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </button>
                </form>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
