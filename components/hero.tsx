'use client';

import { ArrowRight, Zap, Shield, Cloud, Layers } from "lucide-react";
import { motion } from "framer-motion";

const benefits = [
  {
    title: "Launch in minutes",
    description: "Configure coordinator + worker nodes and query live data instantly.",
    icon: Zap,
  },
  {
    title: "Multi-cloud ready",
    description: "Deploy to AWS, GCP, Azure, or on-premise with unified management.",
    icon: Cloud,
  },
  {
    title: "SQL on 100+ sources",
    description: "Federate S3, Iceberg, Glue, Snowflake, Postgres, and more in one query.",
    icon: Layers,
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pb-20 pt-12 sm:pb-24 lg:pb-28">
      <div className="absolute inset-x-0 top-0 h-[320px] bg-gradient-to-b from-cyan-500/20 via-transparent to-transparent" />

      {/* Floating background elements */}
      <motion.div
        className="absolute top-20 left-10 w-2 h-2 bg-cyan-400 rounded-full opacity-60"
        animate={{
          y: [0, -20, 0],
          opacity: [0.6, 1, 0.6],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute top-40 right-20 w-1 h-1 bg-cyan-300 rounded-full opacity-40"
        animate={{
          y: [0, -15, 0],
          opacity: [0.4, 0.8, 0.4],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />
      <motion.div
        className="absolute bottom-20 left-1/4 w-3 h-3 bg-cyan-500 rounded-full opacity-30"
        animate={{
          y: [0, -25, 0],
          opacity: [0.3, 0.7, 0.3],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />

      <div className="mx-auto flex max-w-7xl flex-col gap-16 lg:flex-row lg:items-center">
        <div className="space-y-8 lg:max-w-2xl">
          <motion.span
            className="inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Shield className="mr-2 h-4 w-4" />
            Beta Early Access
          </motion.span>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Managed Trino clusters for SQL data lakes.{" "}
              <motion.span
                className="text-cyan-400"
                animate={{
                  textShadow: [
                    "0 0 0px rgba(6, 182, 212, 0)",
                    "0 0 20px rgba(6, 182, 212, 0.5)",
                    "0 0 0px rgba(6, 182, 212, 0)",
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                Beta
              </motion.span>
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              Launch interactive SQL queries on 100s of data sources without moving data. No configuration headaches. No vendor lock-in.
            </p>
          </motion.div>

          <motion.div
            className="flex flex-col gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.a
              href="#cta"
              className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 hover:bg-cyan-300"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 20px 25px -5px rgba(6, 182, 212, 0.3)",
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              Request Beta Access
              <ArrowRight className="ml-2 h-4 w-4" />
            </motion.a>
            <motion.a
              href="#howitworks"
              className="text-slate-300 hover:text-white transition-colors"
              whileHover={{ x: 5 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              Learn more →
            </motion.a>
          </motion.div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {benefits.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-5"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                whileHover={{
                  scale: 1.05,
                  backgroundColor: "rgba(6, 182, 212, 0.05)",
                  borderColor: "rgba(6, 182, 212, 0.2)",
                }}
              >
                <motion.div
                  className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-300"
                  whileHover={{
                    scale: 1.1,
                    backgroundColor: "rgba(6, 182, 212, 0.2)",
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <Icon className="h-5 w-5" />
                </motion.div>
                <h3 className="mt-4 text-sm font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{item.description}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:mx-0">
          <div className="pointer-events-none absolute -right-16 top-10 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-cyan-500/10">
            <div className="flex items-center justify-between rounded-3xl bg-slate-950/80 p-5">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Trino Cluster</p>
                <p className="mt-3 text-2xl font-semibold text-white">analytics-prod-01</p>
              </div>
              <div className="rounded-3xl bg-slate-900 px-4 py-3 text-xs text-slate-400">
                Live
              </div>
            </div>

            <div className="mt-8 space-y-6">
              <div className="rounded-3xl bg-slate-950/70 p-6">
                <div className="flex items-center justify-between text-sm text-slate-400 font-mono">
                  <span>SELECT count(*) FROM orders</span>
                  <span className="text-cyan-300">0.842s</span>
                </div>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/5">
                  <div className="h-2 w-full rounded-full bg-gradient-to-r from-cyan-400 to-transparent" />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-950/70 p-5">
                  <p className="text-sm text-slate-400">Data scanned</p>
                  <p className="mt-3 text-2xl font-semibold text-white">2.3 GB</p>
                </div>
                <div className="rounded-3xl bg-slate-950/70 p-5">
                  <p className="text-sm text-slate-400">Sources</p>
                  <p className="mt-3 text-2xl font-semibold text-white">12</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
