import { BRAND, NAV_LINKS } from "../data/content";
import Icon from "./Icons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] bg-base-950/80">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6">
        <div className="flex flex-col items-center gap-10 text-center md:flex-row md:items-start md:justify-between md:text-left">
          <div className="flex flex-col items-center gap-4 md:items-start">
            <div className="flex items-center gap-3">
              <img
                src={BRAND.logo}
                alt="Logotipo da Ainertec"
                className="h-9 w-9 rounded-lg border border-white/10 object-cover"
                loading="lazy"
                width="36"
                height="36"
              />
              <div className="text-left leading-tight">
                <p className="font-display text-sm font-semibold tracking-[0.02em] text-white">
                  {BRAND.name}
                </p>
                <p className="text-[10px] uppercase tracking-[0.24em] text-slate-500">
                  {BRAND.tagline}
                </p>
              </div>
            </div>

            <p className="max-w-xs text-sm font-light leading-relaxed text-slate-500">
              Sistemas de gestão e automação empresarial desenvolvidos sob
              medida para o seu negócio.
            </p>
          </div>

          <nav
            aria-label="Navegação do rodapé"
            className="flex flex-col items-center gap-2.5 md:items-start"
          >
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-slate-500">
              Navegação
            </p>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-light text-slate-400 transition hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col items-center gap-2.5 md:items-start">
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-slate-500">
              Contato
            </p>
            <a
              href={`mailto:${BRAND.email}`}
              className="inline-flex items-center gap-2 text-sm font-light text-slate-400 transition hover:text-white"
            >
              <Icon name="mail" className="h-4 w-4" strokeWidth={1.3} />
              {BRAND.email}
            </a>
            <a
              href={BRAND.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-light text-slate-400 transition hover:text-white"
            >
              <Icon name="facebook" className="h-4 w-4" strokeWidth={1.3} />
              Facebook
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs font-light text-slate-600 sm:flex-row">
          <p>
            © {year} {BRAND.name} — {BRAND.tagline}
          </p>
          <p>Desenvolvido com tecnologia própria.</p>
        </div>
      </div>
    </footer>
  );
}
