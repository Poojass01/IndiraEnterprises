"use client";

import { motion } from "framer-motion";
import { Building2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] bg-navy flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center gap-4"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal to-royal flex items-center justify-center shadow-xl shadow-teal/30"
        >
          <Building2 className="w-8 h-8 text-white" />
        </motion.div>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 120 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="h-1 bg-gradient-to-r from-teal to-royal rounded-full"
        />
        <p className="text-sm text-white/40 tracking-widest uppercase">
          Loading
        </p>
      </motion.div>
    </div>
  );
}
