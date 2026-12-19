import { FUNDADORES } from "../data/content";
import Icon from "./Icons";
import Reveal from "./Reveal";

export default function Founders() {
  return (
    <section className="relative border-t border-white/[0.06] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="mx-auto mb-16 max-w-2xl text-center">
          <span className="eyebrow">Quem está à frente</span>
          <h2 className="section-heading mt-6">Fundadores da Ainertec</h2>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {FUNDADORES.map((pessoa, index) => (
            <Reveal key={pessoa.nome} delay={index * 100} className="h-full">
              <article className="glass-card glass-card-hover flex h-full flex-col items-center gap-6 p-8 sm:flex-row">
                <img
                  src={pessoa.foto}
                  alt={`Foto de ${pessoa.nome}`}
                  className="h-24 w-24 flex-none rounded-lg border border-white/10 object-cover grayscale transition duration-300 hover:grayscale-0"
                  loading="lazy"
                />

                <div className="text-center sm:text-left">
                  <h3 className="text-base font-semibold tracking-normal text-white">
                    {pessoa.nome}
                  </h3>

                  <p className="mt-2 text-sm font-light leading-relaxed text-slate-400">
                    {pessoa.desc}
                  </p>

                  <a
                    href={pessoa.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-slate-400 transition hover:text-white"
                  >
                    <Icon name="linkedin" className="h-3.5 w-3.5" strokeWidth={1.4} />
                    Ver perfil no LinkedIn
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
