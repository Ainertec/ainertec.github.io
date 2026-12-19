import { BENEFICIOS } from "../data/content";
import Icon from "./Icons";
import Reveal from "./Reveal";

export default function Benefits() {
  return (
    <section
      id="diferenciais"
      className="relative border-y border-white/[0.06] bg-base-950/60 py-24 sm:py-32"
    >
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="mx-auto mb-16 max-w-2xl text-center">
          <span className="eyebrow">Diferenciais</span>
          <h2 className="section-heading mt-6">
            Por que escolher a Ainertec?
          </h2>
          <p className="mt-4 text-base font-light text-slate-400">
            Tecnologia construída com base em performance, proximidade e
            adaptação ao seu negócio.
          </p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {BENEFICIOS.map((item, index) => (
            <Reveal key={item.titulo} delay={index * 80} className="h-full">
              <article className="glass-card glass-card-hover group h-full p-8">
                <div className="mb-6 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition group-hover:border-white/25 group-hover:text-white">
                  <Icon name={item.icon} className="h-5 w-5" strokeWidth={1.4} />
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
