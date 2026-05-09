'use client';

import { motion } from "framer-motion";

const stats = [
  { value: "5,200+", label: "Data teams" },
  { value: "100M+", label: "Queries/month" },
  { value: "500 PB", label: "Data queried" },
  { value: "99.9%", label: "Uptime" },
];

export default function Stats() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <section className="border-t border-white/10 px-6 py-16">
      <motion.div
        className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-4"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {stats.map((item, index) => (
          <motion.div
            key={item.label}
            variants={itemVariants}
            className="rounded-[2rem] bg-slate-900/80 p-8 text-center shadow-xl shadow-black/20 hover:shadow-cyan-500/10 transition-all duration-300"
            whileHover={{
              y: -5,
              boxShadow: "0 25px 50px -12px rgba(6, 182, 212, 0.15)",
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <motion.p
              className="text-4xl font-semibold text-white"
              initial={{ scale: 0.5, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                type: "spring",
                stiffness: 200,
              }}
            >
              {item.value}
            </motion.p>
            <p className="mt-3 text-sm uppercase tracking-[0.25em] text-slate-400">{item.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
