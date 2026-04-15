"use client";


import { FaInstagram, FaYoutube, FaBuilding } from "react-icons/fa";

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/indiraenterprisessupport?igsh=MWJkajdmOXZkcWFhOA==",
    icon: (
      <span style={{
        background: "radial-gradient(circle at 30% 110%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",
        borderRadius: "50%",
        padding: 3,
        display: "inline-flex"
      }}>
        <FaInstagram size={20} color="#fff" />
      </span>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@santhoshpaul6050?si=5YpsUWtANBf4lKbg",
    icon: (
      <span style={{
        background: "#FF0000",
        borderRadius: "50%",
        padding: 3,
        display: "inline-flex"
      }}>
        <FaYoutube size={20} color="#fff" />
      </span>
    ),
  },
];

const quickLinks = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Gallery", href: "#gallery" },
  { name: "Contact", href: "#contact" },
];

const services = [
  { name: "Renovation Work", href: "/services/renovation-work" },
  { name: "Waterproofing Coating", href: "/services/waterproofing-coating" },
  { name: "Epoxy Flooring", href: "/services/epoxy-flooring" },
  { name: "Rehabilitation & Retrofitting", href: "/services/rehabilitation-retrofitting" },
  { name: "PU Injection", href: "/services/pu-injection" },
  { name: "Chemical Anchoring", href: "/services/chemical-anchoring" },
  { name: "Joint Sealant Works", href: "/services/joint-sealant-works" },
  { name: "Floor Densifier", href: "/services/floor-densifier" },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#0B1420] border-t border-white/10 overflow-hidden text-[#f8fafc]">
      
      {/* Gradient glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-teal/5 to-transparent pointer-events-none" />

      {/* Light noise (very subtle) */}
      <div className="noise-overlay absolute inset-0 opacity-[0.03] pointer-events-none" />

      {/* Top glow line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-teal/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 flex items-center justify-center">
                <img src="/image.jpeg" alt="Indira Enterprises Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#f8fafc]">Indira Enterprises</h3>
              </div>
            </div>

            <p className="text-sm text-[#f8fafc]/90 leading-relaxed mb-6">
              Strength. Style. Sustainability. Expert solutions in renovation,
              waterproofing, and structural strengthening since 2017.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  className="w-10 h-10 rounded-xl bg-white/5 backdrop-blur-md flex items-center justify-center text-white/80 hover:bg-white/10 transition-all duration-300"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold text-[#FFD700] uppercase tracking-[0.15em] mb-5">
              Quick Links
            </h4>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group flex items-center gap-2 text-sm text-[#f8fafc]/90 hover:text-teal transition"
                  >
                    <span className="w-1 h-1 rounded-full bg-white/40 group-hover:bg-teal transition" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-semibold text-[#FFD700] uppercase tracking-[0.15em] mb-5">
              Services
            </h4>

            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <a
                    href={service.href}
                    className="group flex items-center gap-2 text-sm text-[#f8fafc]/90 hover:text-teal transition"
                  >
                    <span className="w-1 h-1 rounded-full bg-white/40 group-hover:bg-teal transition" />
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold text-[#FFD700] uppercase tracking-[0.15em] mb-5">
              Contact
            </h4>

            <ul className="space-y-4 text-sm text-[#f8fafc]/90">
              <li>
                <a href="tel:+918870902530" className="hover:text-teal transition">
                  +91 8870 9025 30
                </a>
              </li>

              <li>
                <a
                  href="mailto:indiraenterprisesdm@gmail.com"
                  className="hover:text-teal transition break-all"
                >
                  indiraenterprisesdm@gmail.com
                </a>
              </li>

              <li>Pallikaranai, Chennai - 600100</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <p className="text-xs text-[#f8fafc]/80">
            © {new Date().getFullYear()} Indira Enterprises. All rights reserved.
          </p>

          <p className="text-xs text-[#f8fafc]/70">
            GSTIN: 33EVTPK1784H1Z3
          </p>
        </div>
      </div>
    </footer>
  );
  
}