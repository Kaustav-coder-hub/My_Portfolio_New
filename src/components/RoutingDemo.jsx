import { useState } from "react";
const traces = {
  fallback: [
    ["Retrieve", "Direct HTTP returns a wrong-topic article."],
    ["Evaluate", "The semantic judge rejects the irrelevant content."],
    ["Retry", "Jina Reader retrieves an alternative result."],
    ["Accept", "The alternative answers the question and is accepted."],
  ],
  direct: [
    ["Retrieve", "Direct HTTP returns relevant content."],
    ["Normalize", "The content becomes a bounded text excerpt."],
    ["Evaluate", "The semantic judge accepts the result."],
    ["Return", "The router returns the result without a fallback."],
  ],
  exhausted: [
    ["Retrieve", "The first backend returns inadequate content."],
    ["Retry", "The alternative backend is also evaluated."],
    ["Reject", "Neither candidate meets the quality requirement."],
    [
      "Best rejected result",
      "Neither result passed. The router returns the highest-scoring rejected result, preserving its rejection verdict.",
    ],
  ],
};
export default function RoutingDemo() {
  const [scenario, setScenario] = useState("fallback");
  const [step, setStep] = useState(0);
  return (
    <section
      className="demo-section section-pad"
      id="experiment"
      aria-labelledby="demo-heading"
    >
      <div className="section-heading">
        <span className="eyebrow">INTERACTIVE STUDY / AGENT REACH</span>
        <span className="eyebrow">BROWSER SIMULATION</span>
      </div>
      <div className="demo-layout">
        <div>
          <h2 id="demo-heading">
            A successful request.
            <br />
            An unsuccessful answer.
          </h2>
          <p>
            Follow the decision that changes the route. Choose a scenario, then
            step through the system.
          </p>
          <p className="small muted">
            Illustrative, deterministic scenarios based on the repository’s
            routing behavior. No live retrieval or model inference runs here.
          </p>
          <a className="text-link" href="#/work/agent-reach">
            Inside the project
          </a>
        </div>
        <div className="demo-console">
          <label htmlFor="scenario">INPUT CONDITION</label>
          <select
            id="scenario"
            value={scenario}
            onChange={(e) => {
              setScenario(e.target.value);
              setStep(0);
            }}
          >
            <option value="fallback">Wrong topic → fallback</option>
            <option value="direct">Relevant result → accept</option>
            <option value="exhausted">No acceptable result</option>
          </select>
          <ol className="trace">
            {traces[scenario].map(([name, body], i) => (
              <li
                className={i === step ? "current" : i < step ? "passed" : ""}
                key={name}
              >
                <span className="trace-node">{i < step ? "✓" : i + 1}</span>
                <div>
                  <h3>{name}</h3>
                  <p>{i <= step ? body : "Awaiting this stage"}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="demo-actions">
            <button
              className="button"
              onClick={() => setStep((s) => Math.min(3, s + 1))}
              disabled={step === 3}
            >
              Next stage <span>+</span>
            </button>
            <button className="text-button" onClick={() => setStep(0)}>
              Reset
            </button>
            <span className="mono" aria-live="polite">
              {step === 3 ? "Trace complete" : `Stage ${step + 1} of 4`}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
