const testimonials = [
  {
    quote: "Base helped our team launch a modern product page in under a day.",
    name: "Devid Smith",
    role: "Founder @DemoCompany",
  },
  {
    quote: "Everything looks polished and our conversion flow improved instantly.",
    name: "Ava Martinez",
    role: "Head of Growth",
  },
  {
    quote: "The performance and design are exactly what our users expect.",
    name: "Noah Lee",
    role: "Product Manager",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="px-6 py-20">
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="space-y-3 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Client’s testimonials</p>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">Hear from teams who use Base.</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.name} className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-xl shadow-black/20">
              <p className="text-lg leading-8 text-slate-300">“{item.quote}”</p>
              <footer className="mt-8 text-sm text-slate-400">
                <p className="font-semibold text-white">{item.name}</p>
                <p>{item.role}</p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
