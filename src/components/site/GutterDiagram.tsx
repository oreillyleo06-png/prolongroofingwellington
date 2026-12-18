/**
 * Cross-section of a roof edge with a blocked gutter, showing where the water goes.
 * Drawn in SVG so it's crisp, light and readable in greyscale (no meaning carried by colour).
 */
export default function GutterDiagram({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const fg = tone === "dark" ? "#ffffff" : "#1a1917";
  const soft = tone === "dark" ? "#b9b4aa" : "#5a564e";
  const fill = tone === "dark" ? "#34312d" : "#d3cfc7";
  const debris = tone === "dark" ? "#8f8a80" : "#8a857b";

  return (
    <figure className="w-full">
      <svg viewBox="20 100 580 340" className="w-full h-auto" role="img" aria-labelledby="gd-title gd-desc">
        <title id="gd-title">What a blocked gutter does</title>
        <desc id="gd-desc">
          Cross-section of a roof edge. Leaves and silt fill the gutter, so rain backs up under the roof edge and spills
          over the front of the gutter, down the wall and onto the ground at the foundations.
        </desc>

        <defs>
          <marker id="gd-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill={fg} />
          </marker>
        </defs>

        {/* Ground */}
        <line x1="120" y1="420" x2="590" y2="420" stroke={soft} strokeWidth="2" />

        {/* Wall with weatherboards, set back under the eave */}
        <rect x="236" y="176" width="30" height="244" fill={fill} />
        {[206, 236, 266, 296, 326, 356, 386].map((y) => (
          <line key={y} x1="236" x2="266" y1={y} y2={y} stroke={soft} strokeWidth="1" />
        ))}
        <line x1="266" y1="176" x2="266" y2="420" stroke={fg} strokeWidth="2" />

        {/* Soffit */}
        <line x1="266" y1="262" x2="352" y2="262" stroke={fg} strokeWidth="2" />

        {/* Roof sheet */}
        <line x1="30" y1="96" x2="372" y2="214" stroke={fg} strokeWidth="8" strokeLinecap="round" />

        {/* Fascia board */}
        <rect x="352" y="206" width="16" height="58" fill={fill} stroke={fg} strokeWidth="2" />

        {/* Gutter (spouting) */}
        <path d="M368 214 L368 272 Q368 292 388 292 L436 292 Q456 292 456 272 L456 204" stroke={fg} strokeWidth="3.5" fill="none" strokeLinejoin="round" />

        {/* Leaves and silt filling it */}
        <path
          d="M371 272 Q371 289 388 289 L436 289 Q453 289 453 272 L453 226 Q440 218 428 225 Q414 216 401 224 Q388 216 378 224 Q372 220 371 226 Z"
          fill={debris}
        />
        {[
          [384, 236],
          [410, 232],
          [436, 237],
          [396, 258],
          [424, 262],
        ].map(([cx, cy]) => (
          <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx="9" ry="4" fill={fg} opacity="0.7" transform={`rotate(-24 ${cx} ${cy})`} />
        ))}

        {/* Rain running down the roof */}
        <path d="M150 118 L300 170" stroke={fg} strokeWidth="2" strokeDasharray="6 6" markerEnd="url(#gd-arrow)" />

        {/* Backing up under the roof edge */}
        <path d="M376 210 Q352 196 318 196" stroke={fg} strokeWidth="2" strokeDasharray="5 5" fill="none" markerEnd="url(#gd-arrow)" />

        {/* Overflow over the front lip, down to the foundations */}
        <path d="M458 206 Q486 224 482 280 Q478 360 470 408" stroke={fg} strokeWidth="2" strokeDasharray="5 5" fill="none" markerEnd="url(#gd-arrow)" />
        <ellipse cx="452" cy="422" rx="44" ry="6" fill={soft} opacity="0.6" />

        {/* Numbered markers, explained in the key below */}
        <g fontFamily="'Outfit Variable', Outfit, sans-serif" fontSize="22" fontWeight="600" textAnchor="middle">
          {[
            [412, 160, 1, 414, 222],
            [300, 140, 2, 330, 196],
            [530, 300, 3, 484, 300],
          ].map(([x, y, n, lx, ly]) => (
            <g key={n}>
              <line x1={x} y1={y} x2={lx} y2={ly} stroke={soft} strokeWidth="1.5" />
              <circle cx={x} cy={y} r="19" fill={fg} />
              <text x={x} y={y + 8} fill={tone === "dark" ? "#1a1917" : "#ffffff"}>
                {n}
              </text>
            </g>
          ))}
        </g>
      </svg>
      <figcaption>
        <ol className="mt-6 space-y-3">
          {[
            "Leaves and silt fill the gutter, so it can't drain.",
            "Rain backs up under the roof edge and into the ceiling space.",
            "Overflow runs down the wall and soaks the ground at the foundations.",
          ].map((t, i) => (
            <li key={t} className="flex gap-3 items-start">
              <span
                className={`flex-none grid place-items-center w-7 h-7 rounded-full text-sm font-semibold ${
                  tone === "dark" ? "bg-white text-ink" : "bg-ink text-white"
                }`}
                aria-hidden
              >
                {i + 1}
              </span>
              <span className={tone === "dark" ? "text-mist" : "text-muted"}>{t}</span>
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
