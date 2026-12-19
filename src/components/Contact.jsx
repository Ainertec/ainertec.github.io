import { BRAND } from "../data/content";
import Icon from "./Icons";
import Reveal from "./Reveal";

export default function Contact({ onOpenPix }) {
  return (
    <section id="contato" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-navy-900 px-6 py-16 text-center sm:px-12">
            <div className="pointer-events-none absolute inset-0 bg-grid-pattern bg-grid opacity-[0.35] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
            <span className="pointer-events-none absolute left-8 top-8 h-px w-12 bg-white/20" />
            <span className="pointer-events-none absolute right-8 bottom-8 h-px w-12 bg-white/20" />

            <div className="relative">
              <span className="eyebrow">Vamos conversar</span>

              <h2 className="section-heading mt-6">
                Vamos transformar a sua gestão?
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-base font-light text-slate-400">
                Entre em contato e descubra como nossos sistemas podem ajudar a
                sua empresa a crescer com mais organização e eficiência.
              </p>

              <div className="mt-10 flex flex-wrap justify-center gap-3">
                <a
                  href={BRAND.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <Icon name="facebook" className="h-4 w-4" strokeWidth={1.4} />
                  Falar com a Ainertec
                </a>

                <a href={`mailto:${BRAND.email}`} className="btn-ghost">
                  <Icon name="mail" className="h-4 w-4" strokeWidth={1.4} />
                  {BRAND.email}
                </a>

                <button type="button" onClick={onOpenPix} className="btn-ghost">
                  <Icon name="pix" className="h-4 w-4" strokeWidth={1.4} />
                  2ª Via PIX
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
