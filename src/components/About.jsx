import { BRAND } from "../data/content";
import Icon from "./Icons";
import Reveal from "./Reveal";

const PILARES = [
  "Processos organizados e integrados",
  "Mais produtividade para a sua equipe",
  "Decisões apoiadas em informação confiável",
];

export default function About() {
  return (
    <section id="sobre" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <span className="eyebrow">Sobre nós</span>
            <h2 className="section-heading mt-6">
              Sobre a Ainertec
            </h2>

            <p className="mt-6 text-base font-light leading-8 text-slate-400">
              A Ainertec desenvolve sistemas para automação e gestão
              empresarial, ajudando empresas a organizar processos, aumentar
              produtividade e melhorar a tomada de decisões. Nossa missão é
              entregar tecnologia de forma simples, eficiente e acessível.
            </p>

            <ul className="mt-9 space-y-4">
              {PILARES.map((pilar) => (
                <li key={pilar} className="flex items-center gap-3">
                  <span className="inline-flex h-5 w-5 flex-none items-center justify-center rounded-full border border-white/[0.15] text-slate-300">
                    <Icon name="check" className="h-2.5 w-2.5" strokeWidth={1.6} />
                  </span>
                  <span className="text-sm font-light text-slate-300">
                    {pilar}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <div className="glass-card relative overflow-hidden p-10">
              <div className="relative flex flex-col items-center text-center">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-white/10 text-slate-300">
                  <Icon name="shield" className="h-6 w-6" strokeWidth={1.3} />
                </span>

                <img
                  src={BRAND.wordmark}
                  alt="Ainertec"
                  className="mt-8 w-full max-w-xs opacity-90"
                  loading="lazy"
                />

                <p className="mt-6 text-sm font-light leading-relaxed text-slate-400">
                  Tecnologia simples, eficiente e acessível para impulsionar a
                  gestão do seu negócio.
                </p>

                <a
                  href="#contato"
                  className="btn-ghost mt-7 !px-6 !py-2.5 !text-xs !uppercase !tracking-[0.12em]"
                >
                  Fale com nossa equipe
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
