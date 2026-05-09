'use client';

import { ArrowRight, Database } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.header
      className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/95 backdrop-blur-xl"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <motion.a
          href="#"
          className="flex items-center gap-2 text-2xl font-semibold tracking-tight text-white"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          <Database className="h-6 w-6 text-cyan-400" />
          Trino
        </motion.a>

        <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
          <motion.a
            href="#features"
            className="hover:text-white transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            Features
          </motion.a>
          <motion.a
            href="#howitworks"
            className="hover:text-white transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            How it works
          </motion.a>
          <motion.a
            href="#faq"
            className="hover:text-white transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            FAQ
          </motion.a>
        </nav>

        <div className="flex items-center gap-3">
          <motion.a
            href="#cta"
            className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/10 hover:bg-cyan-300 transition-colors"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 10px 25px -5px rgba(6, 182, 212, 0.4)",
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            Beta Access
            <ArrowRight className="h-4 w-4" />
          </motion.a>
        </div>
      </div>
    </motion.header>
  );
}
