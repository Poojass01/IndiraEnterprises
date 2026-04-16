"use client";


import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { FaBuilding } from "react-icons/fa";

const serviceLinks = [
  { name: "Renovation Work", href: "/services/renovation-work" },
  { name: "Waterproofing Coating", href: "/services/waterproofing-coating" },
  { name: "Epoxy Flooring", href: "/services/epoxy-flooring" },
  {
    name: "Rehabilitation & Retrofitting",
    href: "/services/rehabilitation-retrofitting",
  },
  { name: "PU Injection", href: "/services/pu-injection" },
  { name: "Chemical Anchoring", href: "/services/chemical-anchoring" },
  { name: "Joint Sealant Works", href: "/services/joint-sealant-works" },
  { name: "Floor Densifier", href: "/services/floor-densifier" },
];

const navLinks = [
  { name: "Home", href: "/#hero" },
  { name: "About", href: "/#about" },
  { name: "Services", href: "/#services", hasSubmenu: true },
  { name: "Gallery", href: "/#gallery" },
  { name: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ["hero", "about", "services", "gallery", "contact"];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setServicesOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setServicesOpen(false), 200);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled ? "py-2" : "py-3"
        }`}
      >
        <div
          className={`absolute inset-0 transition-all duration-700 ${
            scrolled
              ? "glass shadow-lg shadow-black/20 border-b border-white/[0.06]"
              : "bg-transparent"
          }`}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 md:h-16">
            {/* Logo + Name */}
            <a href="/" className="group flex items-center gap-3">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="h-14 w-14 flex items-center justify-center"
              >
                <img
                  src="/image.jpeg"
                  alt="Indira Enterprises Logo"
                  className="h-full w-full object-contain" // sharp edges, no rounding
                />
              </motion.div>
              <span className="text-lg md:text-xl font-bold text-white tracking-wide select-none">
                Indira Enterprises
              </span>
            </a>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-0.5">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace("/#", "");

                if (link.hasSubmenu) {
                  return (
                    <div
                      key={link.name}
                      ref={dropdownRef}
                      className="relative"
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                    >
                      <a
                        href={link.href}
                        className={`relative flex items-center gap-1 px-4 py-2 text-[15px] font-medium rounded-lg transition-all duration-300 ${
                          isActive
                            ? "text-teal"
                            : "text-slate-300 hover:text-white"
                        }`}
                      >
                        {link.name}
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-300 ${
                            servicesOpen ? "rotate-180" : ""
                          }`}
                        />
                        {isActive && (
                          <motion.span
                            layoutId="nav-indicator"
                            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-teal rounded-full"
                            transition={{
                              type: "spring",
                              stiffness: 300,
                              damping: 25,
                            }}
                          />
                        )}
                      </a>

                      {/* Dropdown */}
                      <AnimatePresence>
                        {servicesOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 8, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.96 }}
                            transition={{ duration: 0.2, ease: "easeOut" }}
                            className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 glass-strong rounded-xl overflow-hidden shadow-2xl shadow-black/40 border border-white/10"
                          >
                            <div className="py-2">
                              {serviceLinks.map((service) => (
                                <a
                                  key={service.name}
                                  href={service.href}
                                  className="flex items-center gap-3 px-4 py-2.5 text-[14px] text-slate-300 hover:text-teal hover:bg-white/[0.05] transition-all duration-200"
                                >
                                  <span className="w-1.5 h-1.5 rounded-full bg-royal/50" />
                                  {service.name}
                                </a>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`relative px-4 py-2 text-[15px] font-medium rounded-lg transition-all duration-300 ${
                      isActive
                        ? "text-teal"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-teal rounded-full"
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 25,
                        }}
                      />
                    )}
                  </a>
                );
              })}
              <a
                href="/#contact"
                className="ml-5 btn-premium px-6 py-2.5 text-[15px] font-semibold text-white bg-gradient-to-r from-royal to-teal rounded-full shadow-lg shadow-royal/25 hover:shadow-xl hover:shadow-royal/35 transition-all duration-500 hover:scale-105"
              >
                Get Quote
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2.5 text-slate-200 hover:text-white rounded-xl glass transition-all duration-300"
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {mobileOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-5 h-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div className="absolute inset-0 bg-navy-900/95 backdrop-blur-2xl" />
            <div className="relative z-10 flex flex-col items-center justify-center h-full px-8 overflow-y-auto py-20">
              {navLinks.map((link, i) => {
                if (link.hasSubmenu) {
                  return (
                    <div key={link.name} className="w-full text-center">
                      <motion.button
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ delay: i * 0.08, duration: 0.3 }}
                        onClick={() =>
                          setMobileServicesOpen(!mobileServicesOpen)
                        }
                        className="inline-flex items-center gap-2 py-4 text-[30px] font-light text-white/80 hover:text-teal transition-colors tracking-wide"
                      >
                        {link.name}
                        <ChevronDown
                          className={`w-5 h-5 transition-transform duration-300 ${
                            mobileServicesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </motion.button>
                      <AnimatePresence>
                        {mobileServicesOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="py-2 space-y-1">
                              {serviceLinks.map((service) => (
                                <a
                                  key={service.name}
                                  href={service.href}
                                  onClick={() => setMobileOpen(false)}
                                  className="block py-2 text-lg text-white/60 hover:text-teal transition-colors"
                                >
                                  {service.name}
                                </a>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ delay: i * 0.08, duration: 0.3 }}
                    className="block py-4 text-[30px] font-light text-white/80 hover:text-teal transition-colors text-center tracking-wide"
                  >
                    {link.name}
                  </motion.a>
                );
              })}
              <motion.a
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ delay: 0.4, duration: 0.3 }}
                className="mt-8 px-10 py-4 text-lg font-semibold text-white bg-gradient-to-r from-royal to-teal rounded-full shadow-xl shadow-royal/25"
              >
                Get a Free Quote
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
