'use client';

import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "Base helped our team launch a modern product page in under a day.",
    name: "Devid Smith",
    role: "Founder @DemoCompany",
  },
  {
    quote: "Everything looks polished and our conversion flow improved instantly.",
    name: "Ava Martinez",
    role: "Head of Growth",
  },
  {
    quote: "The performance and design are exactly what our users expect.",
    name: "Noah Lee",
    role: "Product Manager",
  },
];

export default function Testimonials() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, rotateX: -15 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <section id="testimonials" className="px-6 py-20">
      <div className="mx-auto max-w-7xl space-y-10">
        <motion.div
          className="space-y-3 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Client's testimonials</p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">Hear from teams who use Base.</h2>
        </motion.div>

        <motion.div
          className="grid gap-6 md:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {testimonials.map((item, index) => (
            <motion.article
              key={item.name}
              variants={itemVariants}
              className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-xl shadow-black/20 hover:border-cyan-400/30 hover:shadow-cyan-500/10 transition-all duration-300"
              whileHover={{
                y: -8,
                boxShadow: "0 25px 50px -12px rgba(6, 182, 212, 0.15)",
                rotateX: -2,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <motion.p
                className="text-lg leading-8 text-slate-300"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
              >
                "{item.quote}"
              </motion.p>
              <motion.footer
                className="mt-8 text-sm text-slate-400"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
              >
                <p className="font-semibold text-white">{item.name}</p>
                <p>{item.role}</p>
              </motion.footer>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
