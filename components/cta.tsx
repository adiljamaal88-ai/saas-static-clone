export default function CTA() {
  return (
    <section id="cta" className="px-6 py-20">
      <div className="mx-auto max-w-5xl rounded-[2.5rem] border border-cyan-400/20 bg-slate-900/80 p-10 text-center shadow-2xl shadow-cyan-500/10">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Ready to launch?</p>
        <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Get your Trino cluster running today.</h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-400">
          Book a demo to see how managed Trino can simplify your data analytics stack. No credit card required.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#"
            className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-7 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 hover:bg-cyan-300"
          >
            Book a demo
          </a>
          <a href="#features" className="text-sm font-semibold text-slate-200 hover:text-white">
            Learn more about features
          </a>
        </div>
      </div>
    </section>
  );
}
