import { Database, Zap, Shield, BarChart3, Globe, Lock } from "lucide-react";

const features = [
  {
    title: "SQL federation",
    description: "Query across S3, databases, warehouses, and data lakes in one SQL statement.",
    icon: Database,
  },
  {
    title: "Instant scaling",
    description: "Add worker nodes on demand. Handle petabyte-scale queries without pre-aggregation.",
    icon: Zap,
  },
  {
    title: "Cost efficiency",
    description: "Push filters and aggregations down to storage. Scan only what you need.",
    icon: BarChart3,
  },
  {
    title: "Enterprise security",
    description: "RBAC, query auditing, and fine-grained catalog permissions built in.",
    icon: Lock,
  },
  {
    title: "Multi-cloud",
    description: "Deploy to AWS, GCP, Azure, or on-premise with a single control plane.",
    icon: Globe,
  },
  {
    title: "BI tool ready",
    description: "Connect any JDBC/ODBC client. Works with Metabase, Tableau, Superset, and more.",
    icon: Shield,
  },
];

export default function Features() {
  return (
    <section id="features" className="px-6 py-20">
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="space-y-3 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Powerful features</p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">Everything you need for production SQL analytics.</h2>
          <p className="mx-auto max-w-2xl text-base leading-7 text-slate-400">
            Built on open-source Trino with enterprise-grade management, security, and support.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-xl shadow-black/10">
                <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-cyan-500/10 text-cyan-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-slate-400 leading-7">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
