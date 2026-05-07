const plans = [
  {
    name: "Starter",
    price: "$299",
    frequency: "/month",
    description: "For teams exploring Trino.",
    features: ["1 small cluster", "1 coordinator + 2 workers", "Basic RBAC", "Single catalog"],
  },
  {
    name: "Pro",
    price: "$999",
    frequency: "/month",
    description: "For active analytics workloads.",
    features: ["Unlimited clusters", "Auto-scaling workers", "Advanced RBAC", "Multi-catalog", "24/7 support"],
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    frequency: "",
    description: "For mission-critical deployments.",
    features: ["Dedicated support", "Multi-cloud setup", "Custom SLA", "Training included"],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="px-6 py-20">
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="space-y-3 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Flexible pricing</p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">Plans for every scale.</h2>
          <p className="mx-auto max-w-2xl text-base leading-7 text-slate-400">
            Start small, scale up. Only pay for compute and storage you use.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-[2.25rem] border p-8 shadow-xl shadow-black/10 ${plan.featured ? "border-cyan-400/30 bg-slate-900/90" : "border-white/10 bg-slate-900/80"}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">{plan.name}</p>
                  <p className="mt-4 text-4xl font-semibold text-white">{plan.price}</p>
                </div>
                <p className="text-sm text-slate-400">{plan.frequency}</p>
              </div>
              <p className="mt-6 text-slate-400">{plan.description}</p>
              <ul className="mt-8 space-y-3 text-slate-300">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-300">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#cta"
                className={`mt-10 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold ${plan.featured ? "bg-cyan-400 text-slate-950" : "border border-white/10 bg-slate-900 text-slate-100 hover:bg-slate-800"}`}
              >
                Get started
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
