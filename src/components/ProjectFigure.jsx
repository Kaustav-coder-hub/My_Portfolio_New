import ProjectIllustrations from "./ProjectIllustrations";
export default function ProjectFigure({ type }) {
  if (type === "thermal-sr")
    return (
      <div className="thermal-study">
        <svg
          viewBox="0 0 720 400"
          role="img"
          aria-label="Conceptual spatial sampling diagram, not satellite imagery or model output"
        >
          <g transform="translate(80 55) skewY(-12)">
            {Array.from({ length: 36 }, (_, i) => (
              <rect
                key={i}
                x={(i % 6) * 35}
                y={Math.floor(i / 6) * 35}
                width="35"
                height="35"
                fill="none"
                stroke="currentColor"
                opacity=".5"
              />
            ))}
          </g>
          <path
            d="M310 160H400M390 152l10 8-10 8"
            fill="none"
            stroke="var(--accent)"
          />
          <g transform="translate(430 55) skewY(-12)">
            {Array.from({ length: 144 }, (_, i) => (
              <rect
                key={i}
                x={(i % 12) * 17.5}
                y={Math.floor(i / 12) * 17.5}
                width="17.5"
                height="17.5"
                fill="none"
                stroke="currentColor"
                opacity=".35"
              />
            ))}
          </g>
          <path d="M80 310H640" stroke="currentColor" opacity=".3" />
          <text x="80" y="345">
            SPATIAL SAMPLING
          </text>
          <text x="430" y="345">
            RECONSTRUCTION OBJECTIVE
          </text>
        </svg>
        <p>Conceptual sampling grids · not image reconstruction results</p>
      </div>
    );
  if (type === "preclick")
    return (
      <div className="trajectory-figure">
        <svg
          viewBox="0 0 720 380"
          role="img"
          aria-label="Illustrative cursor trajectory approaching an interface target"
        >
          <path
            d="M90 280C160 310 180 110 300 155S470 280 540 130"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeDasharray="5 5"
          />
          {[
            [90, 280],
            [210, 190],
            [300, 155],
            [440, 210],
            [540, 130],
          ].map(([x, y], i) => (
            <g key={x}>
              <circle cx={x} cy={y} r="5" fill="var(--accent)" />
              <text x={x + 10} y={y + 25}>
                t{i}
              </text>
            </g>
          ))}
          <rect
            x="490"
            y="70"
            width="145"
            height="90"
            fill="none"
            stroke="currentColor"
          />
          <path d="M538 117v30l8-9 9 15 6-4-9-14h13Z" fill="var(--ink)" />
          <text x="90" y="345">
            POSITION · MOVEMENT · HOVER DURATION
          </text>
        </svg>
        <p>Illustrative interaction sequence · no model confidence shown</p>
      </div>
    );
  if (type === "neurodetect")
    return (
      <div className="research-chart">
        <span className="eyebrow">BASELINE ACCURACY / 46-IMAGE EVALUATION</span>
        {[
          ["HOG-SVM", 82.61],
          ["ResNet18", 86.96],
          ["EfficientNet-B0", 91.3],
        ].map(([name, value]) => (
          <div key={name}>
            <span>{name}</span>
            <div className="chart-track">
              <i style={{ width: `${value}%` }} />
            </div>
            <strong>{value.toFixed(2)}%</strong>
          </div>
        ))}
        <p>Original inputs · experimental results</p>
      </div>
    );
  return <ProjectIllustrations type={type} />;
}
