const connectors = ["S3 / Iceberg", "BigQuery", "Snowflake", "Postgres", "MySQL"];

export default function Logos() {
  return (
    <section className="border-t border-white/10 px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4">
        <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Query any data source</p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          {connectors.map((connector) => (
            <div key={connector} className="rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-center text-sm font-medium text-slate-300">
              {connector}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
