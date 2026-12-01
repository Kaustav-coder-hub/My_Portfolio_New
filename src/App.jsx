import { useEffect, useState } from "react";
import { projects, stages, notes, github, linkedin } from "./content";
import PreClickDemo from "./components/PreClickDemo";
import ProjectStory from "./components/ProjectStory";
import Accordion from "./components/Accordion";

import SystemDiagram from "./components/SystemDiagram";
import ProjectFigure from "./components/ProjectFigure";
import RoutingDemo from "./components/RoutingDemo";
import portrait from "./assets/images/my-profile-pic2.png";
import "./App.css";

function Header() {
  return (
    <header className="site-header">
      <a
        className="identity"
        href="#home"
        aria-label="Kaustav Chakraborty, home"
      >
        <span className="monogram">
          k<span>.</span>
        </span>
        <span>
          KAUSTAV
          <br />
          CHAKRABORTY
        </span>
      </a>
      <span className="header-descriptor">
        AI & SYSTEMS ENGINEERING
        <br />
        <span className="muted">INDEPENDENT EXPLORATIONS</span>
      </span>
      <nav aria-label="Main navigation">
        {["Work", "Notes", "About", "Contact"].map((x) => (
          <a key={x} href={`#${x.toLowerCase()}`}>
            {x}
            <span>+</span>
          </a>
        ))}
      </nav>
    </header>
  );
}
function Footer() {
  return (
    <footer id="contact">
      <div className="section-heading">
        <span className="eyebrow">HAVE SOMETHING WORTH BUILDING?</span>
        <span className="eyebrow">LET’S TALK</span>
      </div>
      <a className="contact-title" href={linkedin}>
        Make it
        <br />
        work<span className="accent">.</span>
      </a>
      <div className="footer-links">
        <a href={github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href={linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>

        <a href="#home">Back to top ↑</a>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} KAUSTAV CHAKRABORTY</span>
        <span>BUILT WITH INTENTION.</span>
      </div>
    </footer>
  );
}
function Disciplines() {
  const items = [
    [
      "Artificial intelligence",
      "Retrieval, evaluation and decisions that connect models to useful software.",
      "01",
    ],
    [
      "Computer vision",
      "Exploring how machines interpret visual information and how people verify it.",
      "02",
    ],
    [
      "Software systems",
      "Interfaces, APIs and data flows designed to work together.",
      "03",
    ],
    [
      "Embedded systems",
      "Connecting sensing, control and software to the physical world.",
      "04",
    ],
  ];
  return (
    <section className="disciplines section-pad">
      <div className="section-heading">
        <span className="eyebrow">AREAS OF EXPLORATION</span>
        <span className="eyebrow">SOFTWARE ↔ PHYSICAL WORLD</span>
      </div>
      <div className="discipline-grid">
        {items.map(([title, body, num], i) => (
          <article key={title}>
            <span className="eyebrow">
              {num} / {title.toUpperCase()}
            </span>
            <svg viewBox="0 0 240 150" aria-hidden="true">
              {i === 0 ? (
                <>
                  {[50, 100, 150, 200].map((x, j) => (
                    <g key={x}>
                      <path
                        d={`M${x} 45L${x + 30} 75L${x} 105L${x - 30} 75Z`}
                        fill="none"
                        stroke="currentColor"
                      />
                      <path d={`M${x} 45V105`} stroke="currentColor" />
                      <circle
                        cx={x}
                        cy="75"
                        r={j === 2 ? 5 : 2}
                        fill={j === 2 ? "var(--accent)" : "currentColor"}
                      />
                    </g>
                  ))}
                </>
              ) : i === 1 ? (
                <>
                  <path
                    d="M55 55V25H85M155 25H185V55M55 95V125H85M155 125H185V95"
                    fill="none"
                    stroke="currentColor"
                  />
                  <ellipse
                    cx="120"
                    cy="75"
                    rx="49"
                    ry="30"
                    fill="none"
                    stroke="currentColor"
                  />
                  <circle
                    cx="120"
                    cy="75"
                    r="14"
                    fill="none"
                    stroke="var(--accent)"
                  />
                  <path d="M40 75H200" stroke="var(--accent)" />
                </>
              ) : i === 2 ? (
                <>
                  {[30, 75, 120].map((y, j) => (
                    <g key={y}>
                      <rect
                        x={j === 1 ? 100 : 50}
                        y={y - 15}
                        width="90"
                        height="30"
                        fill="none"
                        stroke="currentColor"
                      />
                      <path
                        d={`M${j === 1 ? 100 : 140} ${y}H${j === 1 ? 50 : 190}`}
                        stroke="var(--accent)"
                      />
                    </g>
                  ))}
                </>
              ) : (
                <>
                  <path
                    d="M55 75H90M150 75H185M120 20V45M120 105V130"
                    stroke="currentColor"
                  />
                  <rect
                    x="90"
                    y="45"
                    width="60"
                    height="60"
                    fill="none"
                    stroke="currentColor"
                  />
                  <circle
                    cx="120"
                    cy="75"
                    r="18"
                    fill="none"
                    stroke="var(--accent)"
                  />
                  <path
                    d="M30 75h10l5-15 10 30 5-15M185 75h25"
                    fill="none"
                    stroke="var(--accent)"
                  />
                </>
              )}
            </svg>
            <h3>{title}</h3>
            <p>{body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
function Home() {
  const [active, setActive] = useState(2);
  const [exhibit, setExhibit] = useState(0);
  const focus = projects[exhibit];
  return (
    <>
      <section className="hero" id="home">
        <div className="hero-topline">
          <span>SELECTED EXPLORATIONS / 2026</span>
          <span>IN FOCUS / {focus.category}</span>
        </div>
        <div className="hero-exhibit">
          <div className="exhibit-aside">
            <span className="eyebrow">SYSTEM IN FOCUS</span>
            <h2>{focus.slug === "thermal-sr" ? "Thermal SR" : focus.title}</h2>
            <p>{focus.subtitle}</p>
            <a href={`#/work/${focus.slug}`} className="text-link">
              Explore the build
            </a>
          </div>
          <div className="hero-visual">
            {focus.slug === "agent-reach" ? (
              <SystemDiagram active={active} onSelect={setActive} />
            ) : (
              <ProjectFigure type={focus.slug} />
            )}
          </div>
          <aside className="annotation" aria-live="polite">
            <span className="eyebrow">
              {focus.slug === "agent-reach"
                ? stages[active].name
                : focus.category}
            </span>
            <h3>
              {focus.slug === "agent-reach"
                ? stages[active].title
                : focus.subtitle}
            </h3>
            <p>
              {focus.slug === "agent-reach"
                ? stages[active].body
                : focus.contribution}
            </p>
          </aside>
        </div>
        <div className="exhibit-selector" aria-label="Featured projects">
          {projects.slice(0, 4).map((p, i) => (
            <button
              key={p.slug}
              aria-pressed={i === exhibit}
              onClick={() => setExhibit(i)}
            >
              <span>0{i + 1}</span>
              {["Thermal SR", "NeuroDetect", "PreClick", "Agent Reach"][i]}
            </button>
          ))}
        </div>
        <div className="hero-caption">
          <span>ENGINEERING STUDIES / SELECT A PROJECT TO EXPLORE</span>
          <span>POINTER · KEYBOARD · TOUCH</span>
        </div>
        <div className="hero-statement">
          <h1>
            MAKING INTELLIGENCE
            <br />
            WORK OUTSIDE
            <br />
            THE DEMO<span className="accent">.</span>
          </h1>
          <div>
            <p>
              I’m Kaustav. I build practical AI systems, intelligent
              applications, and connected devices.
            </p>
            <a className="button" href="#work">
              Selected engineering work <span>↓</span>
            </a>
            <span className="eyebrow hero-fields">
              AI / SOFTWARE / EMBEDDED SYSTEMS
            </span>
          </div>
        </div>
      </section>
      <section className="philosophy">
        <div className="philosophy-visual">
          <span className="eyebrow">A PRINCIPLE, EXPRESSED AS A SYSTEM</span>
          <div className="quality-graphic">
            <span>200</span>
            <i />
            <b>OK ≠ USEFUL</b>
          </div>
          <p>
            Transport success is only the beginning.
            <br />
            Meaning determines the next move.
          </p>
        </div>
        <div className="philosophy-copy">
          <span className="eyebrow">ENGINEERING APPROACH</span>
          <h2>
            THE MODEL IS
            <br />
            ONE PART.
            <br />
            THE SYSTEM
            <br />
            IS THE WORK.
          </h2>
          <p>
            I’m interested in what happens around the model: the input, the
            interface, the failure path, and the person depending on the result.
          </p>
          <a className="text-link" href="#/work/agent-reach">
            Explore that idea in practice
          </a>
        </div>
      </section>
      <Disciplines />
      <section className="work section-pad" id="work">
        <div className="section-heading">
          <span className="eyebrow">SELECTED ENGINEERING WORK</span>
          <span className="eyebrow">
            FOUR FLAGSHIPS / ELEVEN SELECTED PROJECTS
          </span>
        </div>
        <h2 className="section-title">
          From an idea.
          <br />
          To something that works.
        </h2>
        {projects.map((p, i) => (
          <article className={`project project-${p.slug} project-group-${p.group}`} key={p.slug}>
            <div className="project-info">
              <span className="eyebrow">
                0{i + 1} / {p.category}
              </span>
              <h3>
                <a href={`#/work/${p.slug}`}>{p.title}</a>
              </h3>
              <h4>{p.subtitle}</h4>
              <p>{p.description}</p>
              <div className="tags">
                {p.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <a className="text-link" href={`#/work/${p.slug}`}>
                View case study <span>↗</span>
              </a>
            </div>
            <a
              className="project-art"
              href={`#/work/${p.slug}`}
              aria-label={`Explore ${p.title}`}
            >
              <div className="art-label">
                <span>FIG. 0{i + 2}</span>
                <span>{p.category}</span>
              </div>
              {p.slug === "agent-reach" ? (
                <SystemDiagram compact active={3} />
              ) : (
                <ProjectFigure type={p.slug} />
              )}
              <span className="art-caption">{p.figure}</span>
            </a>
          </article>
        ))}
      </section>
      <section className="transition-panel">
        <span className="eyebrow">FROM EXPERIMENT TO IMPLEMENTATION</span>
        <p>
          BEYOND
          <br />
          THE MODEL<span>■</span>
        </p>
      </section>

      <section id="notes" className="notes section-pad">
        <div className="section-heading">
          <span className="eyebrow">ENGINEERING NOTES</span>
          <span className="eyebrow">
            PROJECT-DERIVED TECHNICAL OBSERVATIONS
          </span>
        </div>
        <h2 className="section-title">The details matter.</h2>
        {notes.map((n) => (
          <Accordion key={n.title} title={n.title}>
            <span className="eyebrow">
              {n.tag} / PROJECT-DERIVED OBSERVATION
            </span>
            <p>{n.body}</p>
            <a
              className="text-link"
              href={`#/work/${projects[n.project].slug}`}
            >
              Explore the project
            </a>
          </Accordion>
        ))}
      </section>
      <section className="about section-pad" id="about">
        <div className="about-image">
          <img
            src={portrait}
            width="600"
            height="600"
            loading="lazy"
            alt="Kaustav Chakraborty"
          />
          <span className="eyebrow">
            KAUSTAV CHAKRABORTY / THE PERSON BEHIND THE SYSTEMS
          </span>
        </div>
        <div>
          <span className="eyebrow">ABOUT</span>
          <h2>
            Curiosity.
            <br />
            Then, construction.
          </h2>
          <p>
            I’m pursuing a B.Tech in Information Technology at JIS College of
            Engineering (2023–2027), with expected graduation in 2027.
          </p>
          <p>
            My primary interests are Artificial Intelligence, Machine Learning,
            Computer Vision, Agentic AI, Software Engineering and Embedded
            Systems.
          </p>
          <div className="about-facts">
            <div>
              <span className="eyebrow">PROFESSIONAL EXPERIENCE</span>
              <p>
                Machine Learning Intern
                <br />
                Codaphics Private Limited
              </p>
              <p>
                Previously: Senior Software Developer, Xorynx
                <br />
                Started February 25, 2026
              </p>
            </div>
            <div>
              <span className="eyebrow">
                LEADERSHIP / JIS COLLEGE OF ENGINEERING
              </span>
              <p>President, Engineering Modeling &amp; IoT Club</p>
              <p>Secretary, Coding Club</p>
            </div>
          </div>
          <p>
            Experience leading technical teams, organizing hackathons,
            coordinating seminars and managing collaborative engineering
            initiatives.
          </p>

          <a
            className="text-link"
            href={linkedin}
            target="_blank"
            rel="noreferrer"
          >
            More about my background
          </a>
        </div>
      </section>
    </>
  );
}
function CaseStudy({ project: p }) {
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <main className={`case-study case-${p.slug}`} id="home">
      <section className="case-intro section-pad">
        <a className="text-link" href="#work">
          All engineering work
        </a>
        <div className="section-heading">
          <span className="eyebrow">{p.category}</span>
          <span className="eyebrow">{p.contribution}</span>
        </div>
        <h1>
          {p.title}
          <span className="accent">.</span>
        </h1>
        <p className="case-subtitle">{p.subtitle}</p>
        <p className="case-description">{p.description}</p>
        <div className="tags">
          {p.tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </section>
      <figure className="case-figure">
        {p.slug === "agent-reach" ? (
          <SystemDiagram compact active={3} />
        ) : (
          <ProjectFigure type={p.slug} />
        )}
        <figcaption>{p.figure}</figcaption>
      </figure>
      {["thermal-sr", "neurodetect"].includes(p.slug) ? <ProjectStory project={p} /> : <section className="case-body section-pad">
        {[
          ["The question", p.problem],
          ["The system", p.approach],
          ["The boundaries", p.boundary],
        ].map(([h, b], i) => (
          <div key={h}>
            <span className="eyebrow">0{i + 1}</span>
            <h2>{h}</h2>
            <p>{b}</p>
          </div>
        ))}
        {p.repo && (
          <a
            className="button"
            href={p.repo?.startsWith("https:") ? p.repo : `${github}/${p.repo}`}
            target="_blank"
            rel="noreferrer"
          >
            Inspect repository <span>↗</span>
          </a>
        )}
      </section>}
      {p.slug === "agent-reach" && <RoutingDemo />}
      {p.slug === "preclick" && <PreClickDemo />}
      {p.slug === "trackbot" && <figure className="section-pad hardware-artifact"><img src="/projects/trackbot-wiring.png" alt="TrackBot project wiring drawing showing Raspberry Pi, motor driver, ultrasonic sensor, GPS and ESP32-CAM" loading="lazy"/><figcaption>TrackBot 2.0 · original project wiring drawing. Design relationships do not establish completed hardware validation.</figcaption></figure>}
      <a className="next-project section-pad" href={`#/work/${next.slug}`}>
        <span className="eyebrow">NEXT EXHIBIT</span>
        <span>{next.title} ↗</span>
      </a>
    </main>
  );
}
export default function App() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const update = () => setHash(window.location.hash);
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  const slug = hash.startsWith("#/work/") ? hash.slice(7) : null;
  const project = projects.find((p) => p.slug === slug);
  useEffect(() => {
    document.title = project
      ? `${project.title} — Kaustav Chakraborty`
      : "Kaustav Chakraborty — AI & Systems Engineering";
    requestAnimationFrame(() => {
      if (slug) window.scrollTo(0, 0);
      else document.getElementById(hash.slice(1) || "home")?.scrollIntoView();
    });
  }, [hash, project, slug]);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <div id="main" tabIndex="-1">
        {project ? (
          <CaseStudy project={project} />
        ) : slug ? (
          <main className="section-pad">
            <h1>Project not found.</h1>
            <a href="#work">Browse the selected work</a>
          </main>
        ) : (
          <main>
            <Home />
          </main>
        )}
      </div>
      <Footer />
    </>
  );
}
