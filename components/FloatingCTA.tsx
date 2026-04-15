"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageCircle, ArrowUp, X } from "lucide-react";

export default function FloatingCTA() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 500);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      {/* Scroll to top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 10 }}
            onClick={scrollToTop}
            className="w-12 h-12 rounded-xl glass-card flex items-center justify-center text-slate-300 hover:text-teal hover:border-teal/20 transition-all duration-300"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Expanded buttons */}
      <AnimatePresence>
        {expanded && (
          <>
            <motion.a
              initial={{ opacity: 0, y: 20, scale: 0.5 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.5 }}
              transition={{ delay: 0.1, type: "spring", stiffness: 400, damping: 20 }}
              href="tel:+918870902530"
              className="w-12 h-12 rounded-xl bg-gradient-to-br from-royal to-royal-light flex items-center justify-center text-white shadow-xl shadow-royal/25 hover:scale-110 transition-transform"
              aria-label="Call us"
            >
              <Phone className="w-5 h-5" />
            </motion.a>
            <motion.a
              initial={{ opacity: 0, y: 20, scale: 0.5 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.5 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              href="https://wa.me/918870902530"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-600 to-green-500 flex items-center justify-center text-white shadow-xl shadow-green-600/20 hover:scale-110 transition-transform"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-5 h-5" />
            </motion.a>
          </>
        )}
      </AnimatePresence>

      {/* Main FAB */}
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={() => setExpanded(!expanded)}
        className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-royal to-teal flex items-center justify-center text-white shadow-2xl shadow-royal/30 animate-pulse-glow"
        aria-label="Contact options"
      >
        <motion.div
          animate={{ rotate: expanded ? 45 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          {expanded ? <X className="w-6 h-6" /> : <Phone className="w-6 h-6" />}
        </motion.div>
      </motion.button>
    </div>
  );
}
