import { HOW_I_WORK } from '../data/site';

export function HowIWorkSection() {
  return (
    <section
      id="how-i-work"
      className="border-b border-slate-800/80 bg-[#0e131e]/70 py-18 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-[0.16em] text-sky-400 uppercase">
            How I Work
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-50 sm:text-4xl">
            Built to last. Plainly explained.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {HOW_I_WORK.map((card) => (
            <article key={card.number} className="gunmetal-card rounded-xl p-6">
              <span className="font-mono text-xs tracking-[0.16em] text-amber-400">
                PRINCIPLE {card.number}
              </span>
              <h3 className="mt-3 text-lg font-semibold tracking-tight text-slate-100">
                {card.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
