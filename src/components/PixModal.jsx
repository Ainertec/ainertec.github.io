import { useEffect, useRef, useState } from "react";
import { BRAND, PIX } from "../data/content";
import Icon from "./Icons";

export default function PixModal({ onClose }) {
  const [copied, setCopied] = useState(false);
  const closeRef = useRef(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [onClose]);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PIX.key);
      } else {
        const input = document.getElementById("pix-key-input");
        input?.select();
        document.execCommand("copy");
      }
      setCopied(true);
      timeoutRef.current = setTimeout(() => setCopied(false), 2200);
    } catch (err) {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pix-modal-title"
    >
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-base-950/85 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/10 bg-base-800 shadow-soft">
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Fechar modal de pagamento PIX"
          className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-base-900/80 text-slate-300 transition hover:border-white/30 hover:text-white"
        >
          <Icon name="close" className="h-4 w-4" strokeWidth={1.4} />
        </button>

        <div className="flex flex-col lg:flex-row">
          {/* Informações */}
          <div className="w-full p-6 sm:p-9 lg:w-1/2">
            <span className="eyebrow">
              <Icon name="pix" className="h-3.5 w-3.5" strokeWidth={1.3} />
              Pagamento
            </span>

            <h2
              id="pix-modal-title"
              className="mt-5 text-2xl font-semibold text-white"
            >
              2ª Via Pagamento PIX
            </h2>

            <p className="mb-2 mt-7 text-[10px] font-medium uppercase tracking-[0.2em] text-slate-500">
              Chave PIX (aleatória)
            </p>

            <div className="mb-7 flex flex-col gap-2 sm:flex-row">
              <input
                id="pix-key-input"
                readOnly
                value={PIX.key}
                onClick={(e) => e.target.select()}
                aria-label="Chave PIX"
                className="flex-1 rounded-lg border border-white/10 bg-base-950/60 px-4 py-3 text-sm font-light text-slate-200 outline-none transition focus:border-white/30"
              />

              <button
                type="button"
                onClick={handleCopy}
                className={`inline-flex items-center justify-center gap-2 rounded-lg border px-5 py-3 text-sm font-medium transition ${
                  copied
                    ? "border-emerald-300/40 bg-emerald-300/10 text-emerald-200"
                    : "border-white bg-white text-base-950 hover:bg-slate-200"
                }`}
              >
                <Icon name={copied ? "check" : "copy"} className="h-4 w-4" strokeWidth={1.4} />
                {copied ? "Copiado!" : "Copiar"}
              </button>
            </div>

            <div className="rounded-lg border border-white/10 bg-white/[0.02] p-5 text-sm">
              <p className="font-light text-slate-400">
                Após o pagamento, envie o comprovante para:
              </p>

              <a
                href={`mailto:${BRAND.email}?subject=FATURAMENTO%20-%20Nome%20do%20Cliente`}
                className="mt-2 block break-all font-medium text-white transition hover:text-slate-300"
              >
                {BRAND.email}
              </a>

              <p className="mt-4 text-[10px] font-medium uppercase tracking-[0.2em] text-slate-500">
                Assunto
              </p>
              <p className="mt-1 font-medium text-slate-200">
                FATURAMENTO - Nome do Cliente
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-7 w-full rounded-lg border border-white/[0.12] py-3 text-sm font-medium text-slate-300 transition hover:border-white/30 hover:text-white"
            >
              Fechar
            </button>
          </div>

          {/* QR Code */}
          <div className="flex w-full items-center justify-center bg-white p-8 lg:w-1/2">
            <img
              src={PIX.qrCode}
              alt="QR Code para pagamento PIX da Ainertec"
              className="max-h-[400px] w-full max-w-[280px] object-contain sm:max-w-[320px] md:max-w-[340px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
