// src/components/LogoMH.jsx
export const LogoMH = ({ variant = "full", className }) => {
  const isDark =
    typeof document !== "undefined" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  const gradId = `mhGrad_${Math.random().toString(36).slice(2, 9)}`;

  const Gradient = () => (
    <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor={isDark ? "#00C0FF" : "#1D4ED7"} />
      <stop offset="100%" stopColor={isDark ? "#FFFFFF" : "#0A0F1F"} />
    </linearGradient>
  );

  /* ---------- ICON (square, maximised) ---------- */
  if (variant === "icon") {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        role="img"
      >
        <Gradient />
        <g
          strokeLinejoin="round"
          strokeLinecap="round"
          strokeWidth="2.2"
          fill="none"
        >
          <path
            d="
              M 3 3
              L 3 21
              M 3 3
              L 12 12
              L 21 3
              M 12 12
              L 12 21
              M 21 3
              L 21 21
              M 6 21
              L 18 21
            "
            stroke={`url(#${gradId})`}
          />
        </g>
      </svg>
    );
  }

  /* ---------- FULL WORD-MARK ---------- */
  return (
    <svg
      className={className}
      viewBox="0 0 220 32"
      xmlns="http://www.w3.org/2000/svg"
      aria-labelledby="logoTitle"
      role="img"
    >
      <title id="logoTitle">Mourad M’hani — Freelance Web Developer</title>
      <style>{`
        .wordmark{
          font-family: 'Inter', system-ui, sans-serif;
          font-weight: 600;
          font-size: 14px;
          letter-spacing: 0.02em;
        }
      `}</style>
      <Gradient />
      <g transform="translate(0,6)">
        <g
          strokeLinejoin="round"
          strokeLinecap="round"
          strokeWidth="3"
          fill="none"
        >
          <path
            d="
              M 4 4
              L 4 20
              M 4 4
              L 12 12
              L 20 4
              M 12 12
              L 12 20
              M 20 4
              L 20 20
              M 8 20
              L 16 20
            "
            stroke={`url(#${gradId})`}
          />
        </g>
      </g>
      <text
        x="24"
        y="17"
        className="wordmark"
        fill={isDark ? "#C7D2E0" : "#0A0F1F"}
      >
        Mourad M’hani
      </text>
    </svg>
  );
};
