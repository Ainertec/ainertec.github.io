const strokeProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const PATHS = {
  // Sistemas
  pdv: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M7 20h10M12 16v4M8 8h8M8 12h4" />
    </>
  ),
  restaurante: (
    <>
      <path d="M6 3v8a2 2 0 0 0 2 2v8M10 3v8M8 3v8" />
      <path d="M16 3c-1.5 2-2 4-2 7h4c0-3-.5-5-2-7ZM16 10v11" />
    </>
  ),
  oficina: (
    <>
      <path d="M14.7 6.3a4 4 0 0 0 5 5l-8.4 8.4a2.1 2.1 0 0 1-3-3l8.4-8.4a4 4 0 0 0-2-2Z" />
      <path d="M4 20l3-3" />
    </>
  ),
  hotel: (
    <>
      <path d="M3 21V5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v16" />
      <path d="M15 9h5a1 1 0 0 1 1 1v11M2 21h20M7 8h4M7 12h4M7 16h4" />
    </>
  ),
  assistencia: (
    <>
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
      <circle cx="12" cy="12" r="4" />
    </>
  ),
  custom: (
    <>
      <path d="M8 8H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h3M16 8h3a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-3M9 12h6" />
      <path d="M9 4v4M15 4v4M9 16v4M15 16v4" />
    </>
  ),
  // Benefícios
  performance: (
    <>
      <path d="M13 2 4.5 13H11l-1 9 8.5-11H12l1-9Z" />
    </>
  ),
  suporte: (
    <>
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <path d="M4 14h2a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-4ZM20 14h-2a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-4Z" />
      <path d="M18 19v1a2 2 0 0 1-2 2h-3" />
    </>
  ),
  personalizacao: (
    <>
      <path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h10M18 18h2" />
      <circle cx="16" cy="6" r="2" />
      <circle cx="8" cy="12" r="2" />
      <circle cx="16" cy="18" r="2" />
    </>
  ),
  // UI
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  copy: (
    <>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2" />
    </>
  ),
  check: <path d="M4 12.5 9.5 18 20 6.5" />,
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  sparkles: (
    <>
      <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3Z" />
      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </>
  ),
  facebook: (
    <path d="M14 8h3V5h-3a4 4 0 0 0-4 4v2H8v3h2v6h3v-6h2.5l.5-3H13V9a1 1 0 0 1 1-1Z" />
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6l-7-3Z" />
      <path d="m9.5 12 2 2 3.5-4" />
    </>
  ),
  pix: (
    <>
      <path d="m12 3 4.2 4.2a1 1 0 0 1 0 1.4L12 12.8 7.8 8.6a1 1 0 0 1 0-1.4L12 3ZM12 11.2l4.2 4.2a1 1 0 0 1 0 1.4L12 21l-4.2-4.2a1 1 0 0 1 0-1.4L12 11.2Z" />
      <path d="m5 12 2.8-2.8L10.6 12l-2.8 2.8L5 12ZM19 12l-2.8-2.8L13.4 12l2.8 2.8L19 12Z" />
    </>
  ),
};

export default function Icon({ name, className = "h-6 w-6", ...props }) {
  const path = PATHS[name];
  if (!path) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      {...strokeProps}
      {...props}
    >
      {path}
    </svg>
  );
}
