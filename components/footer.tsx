'use client';

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      className="border-t border-white/10 px-6 py-16 text-slate-400"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <div className="mx-auto max-w-7xl text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-xl font-semibold text-white">Trino</p>
          <p className="mt-4 max-w-sm mx-auto leading-7 text-slate-400">
            Managed clusters for SQL analytics on any data source. Currently in beta - join our early access program.
          </p>
        </motion.div>
      </div>

      <motion.div
        className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-slate-500"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        © {new Date().getFullYear()} Trino. All rights reserved.
      </motion.div>
    </motion.footer>
  );
}
