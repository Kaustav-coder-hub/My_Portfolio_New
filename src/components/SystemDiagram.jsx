import { stages } from "../content";

// Exploded planes represent software stages, not physical hardware.
export default function SystemDiagram({
  active = 2,
  onSelect,
  compact = false,
}) {
  return (
    <div className={`system-diagram ${compact ? "compact" : ""}`}>
      <svg
        viewBox="0 0 1000 560"
        role="img"
        aria-labelledby={compact ? "diagram-small" : "diagram-title"}
      >
        <title id={compact ? "diagram-small" : "diagram-title"}>
          Agent Reach software flow: retrieve, normalize, evaluate, then accept
          or fall back
        </title>
        <defs>
          <pattern
            id={compact ? "grid-small" : "grid"}
            width="34"
            height="34"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 34 0 L 0 0 0 34"
              fill="none"
              stroke="currentColor"
              strokeWidth=".4"
              opacity=".16"
            />
          </pattern>
        </defs>
        <path d="M75 400H920M500 30V465" className="construction" />
        <path
          d="M210 375L510 200L815 375L510 550Z"
          fill={`url(#${compact ? "grid-small" : "grid"})`}
          transform="translate(0,-35)"
          opacity=".65"
        />
        {[3, 2, 1, 0].map((i) => {
          const y = 85 + i * 73;
          return (
            <g
              key={i}
              className={`diagram-plane ${active === i ? "selected" : ""}`}
            >
              <path
                d={`M275 ${y + 80} L500 ${y - 45} L725 ${y + 80} L500 ${y + 205}Z`}
                className="plane-top"
              />
              <path
                d={`M275 ${y + 80} V${y + 92} L500 ${y + 217} L725 ${y + 92} V${y + 80} L500 ${y + 205} Z`}
                className="plane-edge"
              />
              {Array.from({ length: 9 }, (_, j) => (
                <path
                  key={j}
                  d={`M${303 + j * 23} ${y + 64 - j * 12.8} l170 94`}
                  className="plane-hatch"
                />
              ))}
              <path d={`M500 ${y - 45} V${y + 205}`} className="construction" />
              <rect
                x="490"
                y={y + 67}
                width="20"
                height="20"
                transform={`rotate(45 500 ${y + 77})`}
                className="signal"
              />
              <path
                d={
                  i % 2 === 0
                    ? `M280 ${y + 84} H170 V${y + 45} H85`
                    : `M720 ${y + 84} H810 V${y + 55} H915`
                }
                className="leader"
              />
              <text x={i % 2 === 0 ? 85 : 815} y={y + (i % 2 === 0 ? 35 : 45)}>
                {String(i + 1).padStart(2, "0")} /{" "}
                {stages[i].name.toUpperCase()}
              </text>
            </g>
          );
        })}
        <path d="M500 18V437" className="flow-axis" />
        <path
          d="M725 384H900V80H725"
          className={`fallback-line ${active === 3 ? "visible" : ""}`}
        />
        <text
          x="795"
          y="68"
          className={active === 3 ? "accent-text" : "muted-svg"}
        >
          FALLBACK
        </text>
      </svg>
      {onSelect && (
        <div className="stage-controls" aria-label="Explore software stages">
          {stages.map((s, i) => (
            <button
              key={s.name}
              aria-pressed={active === i}
              onClick={() => onSelect(i)}
            >
              <span className="stage-number">0{i + 1}</span>
              {s.name}
              <span className="stage-indicator" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
