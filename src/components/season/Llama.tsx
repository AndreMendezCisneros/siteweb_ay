/** Llamita ayacuchana con gorro navideño. SVG propio, sin archivos externos. */
export function Llama({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 150" className={className} aria-hidden>
      {/* cuerpo */}
      <path
        d="M22 150c-4-22 2-42 18-49 4-13 36-13 41 0 16 7 21 27 17 49Z"
        fill="#fff6e9"
      />
      <path d="M40 101c6 7 34 7 41 0l2 12c-9 8-37 8-45 0Z" fill="#f1dfc8" />
      {/* orejas */}
      <path d="M35 47C24 38 23 22 28 15c8 5 14 16 14 27Z" fill="#fff6e9" />
      <path d="M85 47c11-9 12-25 7-32-8 5-14 16-14 27Z" fill="#fff6e9" />
      <path d="M35 40c-5-6-6-13-4-18 4 4 7 10 7 16Z" fill="#f4b8a8" />
      <path d="M85 40c5-6 6-13 4-18-4 4-7 10-7 16Z" fill="#f4b8a8" />
      {/* cabeza */}
      <path
        d="M60 32c18 0 28 13 28 32 0 22-10 40-28 40S32 86 32 64c0-19 10-32 28-32Z"
        fill="#fff6e9"
      />
      <ellipse cx="60" cy="81" rx="17" ry="14" fill="#f1dfc8" />
      <path d="M55 75c2-2 8-2 10 0 0 3-3 5-5 5s-5-2-5-5Z" fill="#5b3a2e" />
      <path
        d="M60 80v4c-2 4-7 4-9 1m9-1c2 4 7 4 9 1"
        fill="none"
        stroke="#5b3a2e"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <g className="llama-eyes" fill="#2b1c17">
        <ellipse cx="45" cy="63" rx="4" ry="5" />
        <ellipse cx="75" cy="63" rx="4" ry="5" />
        <circle cx="46.5" cy="61" r="1.4" fill="#fff" />
        <circle cx="76.5" cy="61" r="1.4" fill="#fff" />
      </g>
      <ellipse cx="38.5" cy="74" rx="5" ry="3" fill="#f4a79a" opacity=".7" />
      <ellipse cx="81.5" cy="74" rx="5" ry="3" fill="#f4a79a" opacity=".7" />
      {/* chalina con franjas andinas */}
      <path d="M36 99c10 9 38 9 48 0l3 10c-13 11-41 11-54 0Z" fill="#c8283c" />
      <path d="M35 104c12 9 38 9 50 0" fill="none" stroke="#ffd27a" strokeWidth="2.5" strokeDasharray="5 4" />
      <path d="m74 111 13-3 5 27-14 3Z" fill="#c8283c" />
      <path d="m76 119 13-3m-12 9 13-3" stroke="#ffd27a" strokeWidth="2.5" />
      <path d="m77 131 14-3" stroke="#35b6a6" strokeWidth="2.5" />
      {/* gorro */}
      <path d="M36 38C39 14 60 2 84 9c9 3 14 11 14 20-6-5-11-6-17-4l3 13Z" fill="#d42f45" />
      <path d="M60 14c8-4 17-5 24-2-7 1-13 5-17 11Z" fill="#b32236" />
      <circle cx="98" cy="32" r="7" fill="#fff" />
      <path
        d="M34 34c0-4 4-6 8-5 12-3 26-3 37 0 5 0 8 2 8 6s-3 7-8 6c-11-3-25-3-36 0-5 1-9-2-9-7Z"
        fill="#fff"
      />
    </svg>
  );
}
