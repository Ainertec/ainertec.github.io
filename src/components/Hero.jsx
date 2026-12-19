import { BRAND, SISTEMAS } from "../data/content";
import Icon from "./Icons";

export default function Hero() {
  return (
    <section
      id="topo"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      {/* Decoração de fundo sutil */}
      <div className="pointer-events-none absolute inset-0 bg-radial-fade" />
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern bg-grid [mask-image:linear-gradient(to_bottom,black_10%,transparent_80%)]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="animate-fade-up">
            <span className="eyebrow">
              <span className="h-1 w-1 rounded-full bg-slate-400" />
              Soluções inteligentes para empresas
            </span>

            <h1 className="mt-7 text-4xl font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.4rem]">
              Tecnologia para impulsionar o seu negócio
            </h1>

            <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-slate-400 sm:text-[17px]">
              Sistemas modernos para gestão empresarial, automação de processos
              e controle operacional — tudo desenvolvido para aumentar a
              produtividade e facilitar a administração do seu negócio.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#sistemas" className="btn-primary">
                Conhecer Sistemas
                <Icon name="arrowRight" className="h-4 w-4" />
              </a>
              <a
                href={BRAND.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <Icon name="facebook" className="h-4 w-4" />
                Facebook
              </a>
            </div>

            <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-white/[0.08] pt-7">
              <div>
                <dt className="font-display text-2xl font-semibold text-white">
                  +6
                </dt>
                <dd className="mt-1 text-xs font-light text-slate-500">
                  Segmentos atendidos
                </dd>
              </div>
              <div>
                <dt className="font-display text-2xl font-semibold text-white">
                  100%
                </dt>
                <dd className="mt-1 text-xs font-light text-slate-500">
                  Soluções sob medida
                </dd>
              </div>
              <div>
                <dt className="font-display text-2xl font-semibold text-white">
                  2019
                </dt>
                <dd className="mt-1 text-xs font-light text-slate-500">
                  Desde a fundação
                </dd>
              </div>
            </dl>
          </div>

          <div className="relative animate-fade-up [animation-delay:150ms]">
            <div className="glass-card relative overflow-hidden p-8 sm:p-10">
              <span className="pointer-events-none absolute left-6 top-6 h-px w-10 bg-white/20" />
              <span className="pointer-events-none absolute right-6 top-6 h-1 w-1 rounded-full bg-white/30" />
              <span className="pointer-events-none absolute bottom-6 left-6 h-1 w-1 rounded-full bg-white/20" />
              <span className="pointer-events-none absolute bottom-6 right-6 h-px w-10 bg-white/20" />

              <img
                src={BRAND.wordmark}
                alt="Ainertec — Tecnologia e Inovação"
                className="relative mx-auto w-full max-w-md opacity-95"
              />

              <ul className="relative mt-8 flex flex-wrap justify-center gap-2 border-t border-white/[0.07] pt-6">
                {SISTEMAS.slice(0, 4).map((s) => (
                  <li
                    key={s.titulo}
                    className="rounded-full border border-white/10 px-3 py-1 text-[11px] font-light tracking-wide text-slate-400"
                  >
                    {s.titulo}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
