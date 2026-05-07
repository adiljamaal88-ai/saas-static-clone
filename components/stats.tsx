const stats = [
  { value: "5,200+", label: "Data teams" },
  { value: "100M+", label: "Queries/month" },
  { value: "500 PB", label: "Data queried" },
  { value: "99.9%", label: "Uptime" },
];

export default function Stats() {
  return (
    <section className="border-t border-white/10 px-6 py-16">
      <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <div key={item.label} className="rounded-[2rem] bg-slate-900/80 p-8 text-center shadow-xl shadow-black/20">
            <p className="text-4xl font-semibold text-white">{item.value}</p>
            <p className="mt-3 text-sm uppercase tracking-[0.25em] text-slate-400">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
