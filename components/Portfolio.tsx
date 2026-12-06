"use client";
// "use client" lets this component use React state (useState) in the browser,
// which is what opens and closes the folders.

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Cat from "./Cat";
import { site, idCard, about, experience, projects, toolbox, contact } from "@/content";

type FolderId = "about" | "experience" | "projects" | "toolbox" | "contact";

const folders: { id: FolderId; label: string; num: string; color: string }[] = [
  { id: "about", label: "about me", num: "01", color: "var(--pink)" },
  { id: "experience", label: "experience", num: "02", color: "var(--green)" },
  { id: "projects", label: "projects", num: "03", color: "var(--white)" },
  { id: "toolbox", label: "toolbox", num: "04", color: "var(--pink)" },
  { id: "contact", label: "contact me", num: "05", color: "var(--green)" },
];

const panelColor: Record<FolderId, string> = {
  about: "var(--pink)",
  experience: "var(--green)",
  projects: "var(--green-light)",
  toolbox: "var(--pink)",
  contact: "var(--green)",
};

export default function Portfolio() {
  const [stage, setStage] = useState<"envelope" | "opening" | "desk">("envelope");
  const [open, setOpen] = useState<FolderId | null>(null);
  const [projectIndex, setProjectIndex] = useState(0);
  const panelRef = useRef<HTMLElement>(null);
  const openFolder = folders.find((f) => f.id === open);
  const project = projects[projectIndex];

  // Opening the envelope: play the flap + letter animation, then show the folders.
  // matchMedia is built into the browser; it checks if the person asked for less motion.
  function openEnvelope() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setStage("desk");
      return;
    }
    setStage("opening");
    setTimeout(() => setStage("desk"), 1300);
  }

  // When a folder opens, scroll down to it smoothly.
  useEffect(() => {
    if (open) panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [open]);

  if (stage !== "desk") {
    return (
      <div className="page envelope-page">
        <button
          className={`envelope ${stage === "opening" ? "is-opening" : ""}`}
          onClick={openEnvelope}
          aria-label="Open Sophia's portfolio"
        >
          <span className="env-back" aria-hidden="true" />
          <span className="letter" aria-hidden="true">
            <span className="doto letter-hi">hi, i&apos;m sophia ★</span>
            <span className="letter-line" />
            <span className="letter-line short" />
          </span>
          <span className="env-front" aria-hidden="true" />
          <span className="env-text">
            <span className="doto env-name">Sophia&apos;s</span>
            <span className="doto env-title">portfolio</span>
          </span>
          <span className="env-flap" aria-hidden="true">
            <span className="seal" />
          </span>
        </button>
        <p className="envelope-hint">click the envelope to open ★</p>
      </div>
    );
  }

  return (
    <div className="page desk-page">
      <header className="topbar">
        <span className="doto topbar-name">sophia nguyen</span>
        <span className="topbar-role">software engineer · uc berkeley</span>
      </header>

      <main className="wrap">
        <section className="intro">
          <div className="id-card">
            <div className="lanyard" aria-hidden="true" />
            <div className="id-title doto">STUDENT ID ★</div>
            <div className="id-body">
              {site.photo ? (
                <img className="photo photo-img" src={site.photo} alt="Sophia Nguyen" />
              ) : (
                <div className="photo" aria-label="Photo coming soon">
                  <svg aria-hidden="true" width="84" height="96" viewBox="0 0 56 64">
                    <circle cx="28" cy="24" r="12" fill="#F4B8C6" />
                    <path d="M6 64 C6 49 16 40 28 40 C40 40 50 49 50 64 Z" fill="#F4B8C6" />
                  </svg>
                </div>
              )}
              <dl className="id-fields">
                {idCard.map((row) => (
                  <div key={row.label} className="id-row">
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="id-footer">
              <span className="doto signature">Sophia N.</span>
              <Cat />
            </div>
          </div>

          <div className="desk-area">
            <span className="pill pill-green">{site.status}</span>
            <h1 className="doto desk-title">open a folder</h1>
            <p className="desk-hint">click one to see what&apos;s inside ★</p>
            <div className="desk">
              {folders.map((f) => (
                <button
                  key={f.id}
                  className={`folder ${open === f.id ? "is-open" : ""}`}
                  onClick={() => setOpen(f.id)}
                  aria-pressed={open === f.id}
                >
                  <span className="folder-icon" style={{ ["--c" as string]: f.color }}>
                    <span className="folder-tab" />
                    <span className="folder-body" />
                    <span className="folder-num doto">{f.num}</span>
                  </span>
                  <span className="folder-label">{f.label}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* the open folder */}
        {open && openFolder && (
        <section ref={panelRef} key={open} className="panel-wrap" style={{ ["--c" as string]: panelColor[open] }}>
          <div className="panel-tab doto">{openFolder.label}</div>
          <div className="panel">
            <div className="paper">
              <svg className="clip" aria-hidden="true" width="28" height="64" viewBox="0 0 28 64">
                <path d="M8 50 V10 a6 6 0 0 1 12 0 V54 a9 9 0 0 1 -18 0 V18" fill="none" stroke="#8DB58A" strokeWidth="3" strokeLinecap="round" />
              </svg>

              {open === "about" && (
                <div className="split">
                  <div className="split-main stack">
                    <div className="doto hello">hi, i&apos;m sophia ★</div>
                    {about.paragraphs.map((p) => (
                      <p key={p} className="body">{p}</p>
                    ))}
                    <div className="eyebrow">COURSEWORK</div>
                    <div className="chips">
                      {about.coursework.map((c) => (
                        <span key={c} className="chip">{c}</span>
                      ))}
                    </div>
                  </div>
                  <div className="split-side stack">
                    <div className="stats">
                      {about.stats.map((s) => (
                        <div key={s.label} className="stat">
                          <span className="doto stat-num">{s.number}</span>
                          <span className="stat-label">{s.label}</span>
                        </div>
                      ))}
                    </div>
                    <div className="fun">
                      <div className="eyebrow">FUN FACTS</div>
                      <ul>
                        {about.funFacts.map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {open === "experience" && (
                <div className="cards">
                  {experience.map((job) => (
                    <article key={job.org} className={`card card-${job.color}`}>
                      <span className="eyebrow muted">{job.dates}</span>
                      <strong className="card-title">{job.title}</strong>
                      <span className="doto card-org">{job.org}</span>
                      <p>{job.summary}</p>
                      <span className="card-tools">{job.tools}</span>
                    </article>
                  ))}
                </div>
              )}

              {open === "projects" && (
                <div className="projects">
                  <div className="project-files">
                    {projects.map((p, i) => (
                      <button
                        key={p.name}
                        className={`file ${i === projectIndex ? "is-open" : ""}`}
                        onClick={() => setProjectIndex(i)}
                        aria-pressed={i === projectIndex}
                      >
                        <span className="file-tab" aria-hidden="true" />
                        <span className="doto file-num">0{i + 1}</span>
                        <span className="file-name">{p.name}</span>
                      </button>
                    ))}
                  </div>
                  <div className="project">
                    <div className="project-top">
                      <div className="polaroid">
                        {project.image ? (
                          <a href={project.image} target="_blank" rel="noreferrer" title="Open full size">
                            {project.image.endsWith(".mp4") ? (
                              // a looping, muted video works like a GIF but stays sharp
                              <video key={project.image} src={project.image} autoPlay muted loop playsInline aria-label={`${project.name} demo`} />
                            ) : (
                              <Image src={project.image} alt={`${project.name} demo`} width={520} height={320} unoptimized />
                            )}
                          </a>
                        ) : project.privateNote ? (
                          <div className="polaroid-empty polaroid-private">
                            <svg aria-hidden="true" width="26" height="30" viewBox="0 0 26 30">
                              <rect x="2" y="13" width="22" height="16" rx="4" fill="#BFD8B8" stroke="#2F4A38" strokeWidth="2" />
                              <path d="M7 13 V9 a6 6 0 0 1 12 0 V13" fill="none" stroke="#2F4A38" strokeWidth="2" />
                            </svg>
                            <span>{project.privateNote}</span>
                          </div>
                        ) : (
                          <div className={`polaroid-empty ${projectIndex % 2 ? "green" : ""}`}>{project.placeholder}</div>
                        )}
                        <div className="polaroid-caption">{project.name}</div>
                      </div>
                      <div className="stack project-intro">
                        <span className="eyebrow muted">{project.label}</span>
                        <h3 className="doto">{project.name}</h3>
                        <p className="body-small">{project.summary}</p>
                      </div>
                    </div>
                    <ul className="bullets">
                      {project.bullets.map((b) => (
                        <li key={b.lead}>
                          <strong>{b.lead}</strong> {b.text}
                        </li>
                      ))}
                    </ul>
                    <div className="chips">
                      {project.stack.map((s) => (
                        <span key={s} className="chip">{s}</span>
                      ))}
                    </div>
                    {project.links.length > 0 && (
                    <div className="project-links">
                      {project.links.map((l, i) => (
                        <span key={l.text}>
                          {i > 0 && "  ·  "}
                          {l.href ? <a href={l.href} target="_blank" rel="noreferrer">{l.text}</a> : l.text}
                        </span>
                      ))}
                    </div>
                    )}
                  </div>
                </div>
              )}

              {open === "toolbox" && (
                <div className="cards">
                  {toolbox.map((t, i) => (
                    <div key={t.name} className={`card ${i % 2 ? "card-green" : "card-pink"}`}>
                      <div className="doto toolbox-name">{t.name}</div>
                      <p className="toolbox-items">{t.items}</p>
                    </div>
                  ))}
                </div>
              )}

              {open === "contact" && (
                <div className="split contact">
                  <div className="split-main">
                    <div className="doto contact-heading">{contact.heading}</div>
                    <p className="body">{contact.text}</p>
                  </div>
                  <div className="split-side contact-links">
                    <a href={`mailto:${site.email}`} className="contact-link pink">email · {site.email}</a>
                    <a href={site.linkedin} target="_blank" rel="noreferrer" className="contact-link green">linkedin · in/sophiatnguyens</a>
                    <a href={site.github} target="_blank" rel="noreferrer" className="contact-link pink">github · sophiatnguyens</a>
                    {site.resume ? (
                      <a href={site.resume} target="_blank" rel="noreferrer" className="contact-link green">resume · view pdf</a>
                    ) : (
                      <span className="contact-link green">resume · [RESUME LINK]</span>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
        )}

        <footer className="doto footer">designed &amp; built by sophia nguyen ★ 2026</footer>
      </main>
    </div>
  );
}
