'use client';

import { motion } from "framer-motion";

const faqs = [
  {
    question: "What is Trino?",
    answer: "Trino is an open-source distributed SQL query engine that lets you query data across many different sources with a single SQL statement.",
  },
  {
    question: "How long does it take to set up a cluster?",
    answer: "Typically 2-5 minutes. Pick your cloud region, select coordinator + worker node sizes, and we handle the rest.",
  },
  {
    question: "Which data sources does Trino support?",
    answer: "Trino can query S3, HDFS, Iceberg, Hive, Delta Lake, Snowflake, BigQuery, Redshift, Postgres, MySQL, and 30+ other connectors.",
  },
  {
    question: "Is my data moved?",
    answer: "No. Trino queries data where it lives. It only downloads aggregated results and only scans the data you request.",
  },
  {
    question: "Can I use it with my BI tool?",
    answer: "Yes. Trino supports JDBC/ODBC clients, so it works with Metabase, Tableau, Superset, Qlik, and any other BI tool.",
  },
  {
    question: "What about security?",
    answer: "We provide RBAC, query auditing, catalog-level permissions, TLS encryption, and enterprise SSO support.",
  },
];

export default function FAQ() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <section id="faq" className="border-t border-white/10 px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="space-y-3 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Common questions</p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">Everything you need to know.</h2>
        </motion.div>

        <motion.div
          className="mt-12 grid gap-6 md:grid-cols-2"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {faqs.map((item, index) => (
            <motion.div
              key={item.question}
              variants={itemVariants}
              className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-xl shadow-black/20 hover:border-cyan-400/30 hover:shadow-cyan-500/10 transition-all duration-300"
              whileHover={{
                scale: 1.02,
                boxShadow: "0 25px 50px -12px rgba(6, 182, 212, 0.15)",
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <motion.h3
                className="text-xl font-semibold text-white"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                {item.question}
              </motion.h3>
              <motion.p
                className="mt-4 text-slate-400 leading-7"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 + 0.2 }}
              >
                {item.answer}
              </motion.p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
