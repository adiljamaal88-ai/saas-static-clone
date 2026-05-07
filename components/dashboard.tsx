import { GitBranch, Clock, Users, TrendingUp } from "lucide-react";

export default function Dashboard() {
  return (
    <section id="howitworks" className="px-6 py-20">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="space-y-6">
          <span className="inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
            <GitBranch className="mr-2 h-4 w-4" />
            How it works
          </span>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Three steps to SQL analytics on any data source.
          </h2>
          <p className="max-w-2xl text-base leading-7 text-slate-400">
            Pick your region, configure coordinator and worker nodes, then attach catalogs and start querying. Your data stays in place.
          </p>
          <div className="space-y-4 pt-6">
            {[
              { step: "1", title: "Pick region & cloud", desc: "Choose AWS, GCP, Azure, or on-premise" },
              { step: "2", title: "Configure Trino", desc: "Set coordinator/worker nodes, memory, CPU" },
              { step: "3", title: "Attach catalogs", desc: "Connect S3, data warehouse, databases" },
            ].map((item) => (
              <div key={item.step} className="flex gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-300 font-semibold">
                  {item.step}
                </div>
                <div>
                  <p className="font-semibold text-white">{item.title}</p>
                  <p className="text-sm text-slate-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative rounded-[2.5rem] border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-cyan-500/10">
          <div className="absolute -right-10 top-8 h-32 w-32 rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/90 p-6 font-mono text-sm">
            <div className="mb-4 text-slate-400">$ trino-cli</div>
            <div className="space-y-2 text-slate-300">
              <div className="text-cyan-300">trino&gt;</div>
              <div className="text-yellow-300">
                SELECT sum(amount) FROM orders
              </div>
              <div className="text-yellow-300 ml-2">
                JOIN users ON orders.user_id = users.id
              </div>
              <div className="text-yellow-300 ml-2">
                WHERE timestamp &gt; NOW() - INTERVAL '1' DAY
              </div>
              <div className="mt-4 text-cyan-300">Results (1.2s)</div>
              <div className="mt-2 text-green-300">sum(amount): 1,284,392.50</div>
            </div>
          </div>
          <div className="mt-6 grid gap-3 grid-cols-3">
            <div className="rounded-2xl bg-slate-900/80 p-4">
              <Clock className="h-5 w-5 text-cyan-300 mb-2" />
              <p className="text-xs text-slate-400">Query time</p>
              <p className="text-lg font-semibold text-white">1.2s</p>
            </div>
            <div className="rounded-2xl bg-slate-900/80 p-4">
              <TrendingUp className="h-5 w-5 text-cyan-300 mb-2" />
              <p className="text-xs text-slate-400">Data scanned</p>
              <p className="text-lg font-semibold text-white">5.2 GB</p>
            </div>
            <div className="rounded-2xl bg-slate-900/80 p-4">
              <Users className="h-5 w-5 text-cyan-300 mb-2" />
              <p className="text-xs text-slate-400">Sources</p>
              <p className="text-lg font-semibold text-white">3</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
