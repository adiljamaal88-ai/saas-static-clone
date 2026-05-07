import { ArrowRight, Zap, Shield, Cloud, Layers } from "lucide-react";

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
      <div className="mx-auto flex max-w-7xl flex-col gap-16 lg:flex-row lg:items-center">
        <div className="space-y-8 lg:max-w-2xl">
          <span className="inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
            <Shield className="mr-2 h-4 w-4" />
            Trusted by data teams at Scale
          </span>

          <div className="space-y-6">
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Managed Trino clusters for SQL data lakes.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              Launch interactive SQL queries on 100s of data sources without moving data. No configuration headaches. No vendor lock-in.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href="#cta"
              className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 hover:bg-cyan-300"
            >
              Book a demo
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
            <a
              href="#howitworks"
              className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900/70 px-6 py-3 text-sm text-slate-100 hover:bg-slate-900"
            >
              See how it works
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {benefits.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{item.description}</p>
                </div>
              );
            })}
          </div>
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
