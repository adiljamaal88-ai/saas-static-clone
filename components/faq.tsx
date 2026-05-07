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
  return (
    <section id="faq" className="border-t border-white/10 px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="space-y-3 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Common questions</p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">Everything you need to know.</h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {faqs.map((item) => (
            <div key={item.question} className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-xl shadow-black/20">
              <h3 className="text-xl font-semibold text-white">{item.question}</h3>
              <p className="mt-4 text-slate-400 leading-7">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
