import { useState } from "react";
const conditions = ["Original", "Gaussian noise", "Blur", "Low contrast"];
const v1 = [82.61, 82.61, 80.43, 82.61];
const v2 = [86.96, 80.43, 84.78, 80.43];
const routed = [
  [5, 11, 30],
  [20, 17, 9],
  [31, 9, 6],
  [35, 6, 5],
];
export default function ResearchResults() {
  const [condition, setCondition] = useState(0);
  return (
    <section className="section-pad research-results">
      <div className="section-heading">
        <span className="eyebrow">AQMC / EXPERIMENTAL RESULTS</span>
        <span className="eyebrow">46 EVALUATION IMAGES</span>
      </div>
      <h2 className="section-title">
        The input changes.
        <br />
        So does the route.
      </h2>
      <div className="condition-controls">
        {conditions.map((name, i) => (
          <button
            key={name}
            aria-pressed={condition === i}
            onClick={() => setCondition(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="result-pair" aria-live="polite">
        <div>
          <span>AQMC v1</span>
          <strong>
            {v1[condition].toFixed(2)}
            <small>%</small>
          </strong>
        </div>
        <div>
          <span>AQMC v2</span>
          <strong>
            {v2[condition].toFixed(2)}
            <small>%</small>
          </strong>
        </div>
      </div>
      <p>
        Accuracy under {conditions[condition].toLowerCase()} conditions. AQMC v2
        selected HOG-SVM for {routed[condition][0]} inputs, ResNet18 for{" "}
        {routed[condition][1]}, and EfficientNet-B0 for {routed[condition][2]}.
      </p>
      <div className="results-table">
        <table>
          <caption>
            Evaluation accuracy (%) · 18 no-tumor / 28 tumor images
          </caption>
          <thead>
            <tr>
              <th>Condition</th>
              <th>AQMC v1</th>
              <th>AQMC v2</th>
            </tr>
          </thead>
          <tbody>
            {conditions.map((c, i) => (
              <tr key={c}>
                <th>{c}</th>
                <td>{v1[i].toFixed(2)}</td>
                <td>{v2[i].toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <table>
          <caption>
            Separate AQMC v2 development-set baseline accuracy (%)
          </caption>
          <thead>
            <tr>
              <th>Model</th>
              <th>Accuracy</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["HOG-SVM", 83.11],
              ["ResNet18", 77.7],
              ["EfficientNet-B0", 78.38],
            ].map(([name, n]) => (
              <tr key={name}>
                <th>{name}</th>
                <td>{n.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="small muted">
        Project experimental results. Development and evaluation sets are
        distinct. Repeated evaluation use, a small sample and uncertain
        patient-level independence limit generalization. AQMC is not
        consistently superior to the fixed baselines, and these experiments are
        not clinical validation.
      </p>
    </section>
  );
}
