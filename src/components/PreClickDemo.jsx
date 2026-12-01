import { useState } from "react";
export default function PreClickDemo() {
  const [point, setPoint] = useState(null);
  const [selected, setSelected] = useState(null);
  const target = point ? Math.min(2, Math.floor(point.x * 3)) : null;
  return (
    <section className="section-pad">
      <div className="section-heading">
        <span className="eyebrow">INTERACTION STUDY / PRECLICK</span>
        <span className="eyebrow">ILLUSTRATIVE SIMULATION</span>
      </div>
      <h2 className="section-title">Movement becomes a signal.</h2>
      <p>
        Move across the surface to explore target proximity. Select a target
        with touch or keyboard. This demonstration uses position, not the
        trained Random Forest, and produces no prediction confidence.
      </p>
      <div
        className="cursor-study"
        onPointerMove={(e) => {
          const b = e.currentTarget.getBoundingClientRect();
          setPoint({
            x: (e.clientX - b.left) / b.width,
            y: (e.clientY - b.top) / b.height,
          });
        }}
        onPointerLeave={() => setPoint(null)}
      >
        {["Explore", "Compare", "Select"].map((label, i) => (
          <button
            key={label}
            className={target === i ? "near" : ""}
            onFocus={() => setSelected(label)}
            onClick={() => setSelected(label)}
          >
            {label}
            <span>{target === i ? "Nearest region" : "Target region"}</span>
          </button>
        ))}
        {point && (
          <i
            className="cursor-marker"
            style={{ left: `${point.x * 100}%`, top: `${point.y * 100}%` }}
          />
        )}
      </div>
      <p aria-live="polite">
        {selected
          ? `Selected target: ${selected}`
          : "Choose a target to inspect the interaction."}
      </p>
    </section>
  );
}
