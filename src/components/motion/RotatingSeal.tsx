import { useId } from "react";

/**
 * A slowly rotating editorial seal. The text lives on an SVG textPath so it
 * curves cleanly; the leaf mark in the centre stays still.
 */
export function RotatingSeal({
  className,
  size = 132,
  label = "PERSONALISED · SCIENCE-BACKED · FOOD FIRST · ",
}: {
  className?: string;
  size?: number;
  label?: string;
}) {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const pathId = `seal-path-${rawId}`;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className ?? ""}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 120 120" className="h-full w-full">
        <defs>
          <path
            id={pathId}
            d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0"
          />
        </defs>

        <circle
          cx="60"
          cy="60"
          r="57.5"
          fill="#f8f7f3"
          stroke="rgba(29, 44, 26, 0.16)"
          strokeWidth="1"
        />
        <circle
          cx="60"
          cy="60"
          r="50"
          fill="none"
          stroke="rgba(29, 44, 26, 0.12)"
          strokeWidth="1"
          strokeDasharray="1 4.5"
        />

        <g
          className="seal-spin"
          style={{ transformOrigin: "60px 60px" }}
        >
          <text
            fill="#1d2c1a"
            fontFamily="Manrope, ui-sans-serif, system-ui, sans-serif"
            fontSize="7.1"
            fontWeight="700"
            letterSpacing="2.05"
          >
            <textPath href={`#${pathId}`} startOffset="0">
              {label}
            </textPath>
          </text>
        </g>

        <g
          fill="none"
          stroke="#3e5237"
          strokeWidth="1.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.9"
        >
          <path d="M60 78C59 71 61 65 60 58" />
          <path d="M59.4 68C55.8 66.6 52 68 49.4 72C53.2 73.4 57 71.8 59.4 68Z" />
          <path d="M60.6 63.4C64.2 61.6 68 62.4 70.6 65.8C66.8 67.8 63 66.6 60.6 63.4Z" />
          <path d="M60 58C58.8 53.6 61.2 49.8 65.6 48.2C66.8 52.4 64.4 56.4 60 58Z" />
        </g>
      </svg>
    </div>
  );
}
