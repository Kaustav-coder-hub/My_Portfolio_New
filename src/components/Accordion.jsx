import { useId, useState } from "react";
export default function Accordion({ title, children }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="accordion" data-open={open}>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
        >
          {title}
          <span className="accordion-icon" aria-hidden="true" />
        </button>
      </h3>
      <div id={id} className="accordion-panel" inert={!open}>
        <div>
          <div className="accordion-content">{children}</div>
        </div>
      </div>
    </div>
  );
}
