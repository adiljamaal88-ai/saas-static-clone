const links = [
  {
    title: "Product",
    items: ["Features", "Pricing", "Security", "Roadmap"],
  },
  {
    title: "Docs",
    items: ["Getting started", "Connectors", "Performance", "API"],
  },
  {
    title: "Company",
    items: ["About", "Blog", "Careers", "Contact"],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-16 text-slate-400">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <p className="text-xl font-semibold text-white">Trino</p>
          <p className="mt-4 max-w-sm leading-7 text-slate-400">
            Managed clusters for SQL analytics on any data source. Query where your data lives.
          </p>
        </div>

        {links.map((group) => (
          <div key={group.title}>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-300">{group.title}</p>
            <ul className="mt-6 space-y-3 text-sm">
              {group.items.map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-white">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Trino. All rights reserved.
      </div>
    </footer>
  );
}
