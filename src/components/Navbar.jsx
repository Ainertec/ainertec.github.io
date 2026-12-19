import { useEffect, useState } from "react";
import { BRAND, NAV_LINKS } from "../data/content";
import Icon from "./Icons";

export default function Navbar({ onOpenPix }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  const handlePix = () => {
    closeMenu();
    onOpenPix();
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/[0.07] bg-base-950/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Navegação principal"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6"
      >
        <a
          href="#topo"
          className="flex items-center gap-3"
          onClick={closeMenu}
        >
          <img
            src={BRAND.logo}
            alt="Logotipo da Ainertec"
            className="h-9 w-9 rounded-lg border border-white/10 object-cover"
            width="36"
            height="36"
          />
          <span className="leading-tight">
            <span className="font-display block text-base font-semibold tracking-[0.02em] text-white">
              {BRAND.name}
            </span>
            <span className="block text-[10px] font-normal uppercase tracking-[0.24em] text-slate-500">
              {BRAND.tagline}
            </span>
          </span>
        </a>

        {/* Desktop */}
        <div className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={handlePix}
            className="inline-flex items-center gap-2 rounded-lg border border-white/[0.15] px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-white/90 transition hover:border-white/[0.35] hover:bg-white/[0.04] hover:text-white"
          >
            <Icon name="pix" className="h-3.5 w-3.5" />
            2ª Via PIX
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.12] text-white lg:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="menu-mobile"
        className={`overflow-hidden border-t border-white/[0.07] bg-base-950/95 backdrop-blur-md transition-all duration-300 lg:hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-1 px-5 py-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="rounded-lg px-3 py-3 text-sm font-normal text-slate-300 transition hover:bg-white/[0.04] hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={handlePix}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.15] px-4 py-3 text-xs font-medium uppercase tracking-[0.12em] text-white/90 transition hover:border-white/[0.35] hover:bg-white/[0.04]"
          >
            <Icon name="pix" className="h-3.5 w-3.5" />
            2ª Via Pagamento PIX
          </button>
        </div>
      </div>
    </header>
  );
}
