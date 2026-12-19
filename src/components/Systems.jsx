import { SISTEMAS } from "../data/content";
import Icon from "./Icons";
import Reveal from "./Reveal";

export default function Systems() {
  return (
    <section id="sistemas" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <Reveal className="mx-auto mb-16 max-w-2xl text-center">
          <span className="eyebrow">Nossas soluções</span>
          <h2 className="section-heading mt-6">Nossos Sistemas</h2>
          <p className="mt-4 text-base font-light text-slate-400">
            Soluções desenvolvidas para diferentes segmentos empresariais, com
            foco em eficiência e resultados.
          </p>
        </Reveal>

        <div className="grid gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-2 lg:grid-cols-3">
          {SISTEMAS.map((item, index) => (
            <Reveal key={item.titulo} delay={index * 60} className="h-full">
              <article className="group relative flex h-full flex-col bg-base-900 p-8 transition duration-300 hover:bg-navy-900">
                <div className="mb-6 flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition group-hover:border-white/25 group-hover:text-white">
                    <Icon name={item.icon} className="h-5 w-5" strokeWidth={1.4} />
                  </span>

                  <span className="font-display text-[11px] font-normal tracking-[0.2em] text-slate-600">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-white">
                  {item.titulo}
                </h3>

                <p className="mt-3 text-sm font-light leading-relaxed text-slate-400">
                  {item.desc}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
