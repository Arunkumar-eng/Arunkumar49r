import { useState, useEffect, useRef } from "react";
import projects from "../projects";

/* ───────────────────────── Data ───────────────────────── */
const skills = [
  {
    icon: "fa-solid fa-code",
    title: "Languages",
    items: ["Python", "Go", "C++", "TypeScript", "C", "Java"],
  },
  {
    icon: "fa-solid fa-server",
    title: "Backend",
    items: [
      "FastAPI",
      "Flask",
      "Async / Concurrency",
      "SSE / WebSockets",
      "REST / OpenAPI 3.1",
      "SQLite / SQLAlchemy",
      "MongoDB",
    ],
  },
  {
    icon: "fa-solid fa-brain",
    title: "ML Infrastructure",
    items: [
      "PyTorch",
      "TensorFlow Lite",
      "ONNX",
      "ExecuTorch",
      "INT8 Quantization",
      "Edge Deployment",
      "RAG",
    ],
  },
  {
    icon: "fa-solid fa-tools",
    title: "Tools & Platforms",
    items: [
      "Docker",
      "Argo",
      "Git / GitLab CI/CD",
      "Linux",
      "pytest",
      "React / Electron",
      "Qt",
    ],
  },
];

const experience = [
  {
    role: "Senior Software Engineer",
    company: "EmbedUR Systems",
    location: "Chennai, Tamil Nadu",
    date: "Sep 2026 — Present",
    bullets: [
      "Build ModelNova Fusion Studio, an ML platform for edge targets — training workflows, device deployment and live inference across Python/FastAPI services and a schema-driven Go CLI (OpenAPI 3.1, typed requests, device discovery).",
      "Simplified Raspberry Pi deployment, replacing a separate SSH/SFTP implementation with verified deployment archives and atomic writes; the refactor removed 6,534 lines and is backed by 47 tests.",
      "Integrated STM32N6 model compilation with cloud compilation, library packaging and firmware generation, validating INT8 models across PyTorch, TensorFlow Lite, ONNX and ExecuTorch.",
      "Built reusable Server-Sent Events handling for streaming inference logs linked to sessions, with cancellation and bounded cleanup for background jobs.",
      "Tracked Argo cloud-conversion jobs by experiment with ONNX artifact reuse, and restored missing experiments idempotently using Python, SQLAlchemy and SQLite.",
    ],
  },
  {
    role: "Software Engineer",
    company: "EmbedUR Systems",
    location: "Chennai, Tamil Nadu",
    date: "Mar 2024 — Sep 2026",
    bullets: [
      "Cut macOS repeat launch time by ~92% (150s → 12s) by redesigning install checks to skip redundant package installation.",
      "Built Python/FastAPI services for model-training workflows with pause/resume, asynchronous job orchestration, and diagnosis of a worker-completion / result-publication race.",
      "Integrated retrieval-augmented generation (RAG) into a document Q&A workflow with real-time token streaming.",
      "Connected React/Electron training controls to Python services over IPC with session-based frame streaming for live device inference.",
      "Built a Flask + React + MongoDB regression-analytics dashboard for comparing test results, with caching of external-service results.",
      "Developed Qt/C++ Wi-Fi and Bluetooth controls for Linux-based devices before moving to the ML platform team.",
    ],
  },
];

const achievements = [
  { icon: "fa-solid fa-award", text: "GATE 2024 (CS) Qualified" },
  {
    icon: "fa-solid fa-trophy",
    text: "AMCAT 99th Percentile — Programming & Problem Solving",
  },
  {
    icon: "fa-solid fa-code",
    text: "LeetCode Rating 1776 · CodeChef 3-Star",
  },
  {
    icon: "fa-solid fa-medal",
    text: "NPTEL Discipline Star (Computer Science)",
  },
  {
    icon: "fa-solid fa-star",
    text: "Best Final Year Project Award (2024) · Best Mini-Project Award (2021)",
  },
  {
    icon: "fa-solid fa-people-group",
    text: "Organizer — Code Mantra (Gyan Mitra 2022), national-level symposium",
  },
];

/* ──────────────────── Intersection Observer Hook ────────────────── */
function useFadeIn() {
  const ref = useRef();
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      },
      { threshold: 0.15 }
    );
    const node = ref.current;
    if (node) observer.observe(node);
    return () => node && observer.unobserve(node);
  }, []);
  return ref;
}

function FadeIn({ children, className = "", style }) {
  const ref = useFadeIn();
  return (
    <div ref={ref} className={`fade-in ${className}`} style={style}>
      {children}
    </div>
  );
}

/* ───────────────────────── App ─────────────────────────── */
function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Animated BG */}
      <div className="bg-grid" aria-hidden="true" />

      {/* ─────── Navbar ─────── */}
      <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
        <div className="container">
          <div className="navbar__logo">
            Arun<span>kumar</span>
          </div>

          <button
            className="navbar__toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            <span />
            <span />
            <span />
          </button>

          <div className={`navbar__links${menuOpen ? " open" : ""}`}>
            {["about", "experience", "skills", "projects", "education", "contact"].map(
              (s) => (
                <a key={s} href={`#${s}`} onClick={() => scrollTo(s)}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </a>
              )
            )}
            <a
              href="/Arunkumar49r/Resume-main.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline btn--sm"
            >
              Resume
            </a>
          </div>
        </div>
      </nav>

      {/* ─────── Hero ─────── */}
      <section className="hero" id="hero">
        <div className="container">
          <div className="hero__content">
            <p className="hero__greeting">Hi, my name is</p>
            <h1 className="hero__name">Arunkumar Ramar</h1>
            <h2 className="hero__title">
              Senior Software Engineer — Backend &amp; ML Infrastructure
            </h2>
            <p className="hero__bio">
              Python, Go, FastAPI, PyTorch. I build ML platform engineering
              and edge model deployment systems — from training a model to
              running it on a physical device — at{" "}
              <strong style={{ color: "var(--accent-primary)" }}>
                EmbedUR Systems
              </strong>
              , Chennai.
            </p>
            <div className="hero__actions">
              <a href="#contact" className="btn btn--primary">
                <i className="fa-solid fa-paper-plane" /> Get in Touch
              </a>
              <a
                href="/Arunkumar49r/Resume-main.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
              >
                <i className="fa-solid fa-file-lines" /> View Resume
              </a>
            </div>
          </div>
          <div className="hero__glow" aria-hidden="true" />
        </div>
      </section>

      {/* ─────── About ─────── */}
      <section id="about">
        <div className="container">
          <FadeIn>
            <p className="section__label">About Me</p>
            <h3 className="section__title">A quick intro.</h3>
            <div className="section__divider" />
          </FadeIn>

          <div className="about__content">
            <FadeIn className="about__text">
              <p>
                Senior Software Engineer with ~2.8 years of experience in
                backend engineering, systems engineering and AI/ML
                infrastructure. On ModelNova Fusion Studio, an ML platform
                for edge targets, I work across Python/FastAPI APIs, a
                schema-driven Go CLI, cloud compilation, embedded deployment
                and live inference over SSE/WebSockets.
              </p>
              <p>
                My focus is clear interfaces, reliable asynchronous job
                orchestration, recovery from partial failures, and tests that
                catch regressions before release — including 11 independently
                verified defect fixes, 3 of them critical.
              </p>
            </FadeIn>

            <FadeIn className="about__highlights">
              <div className="highlight-card">
                <div className="highlight-card__value">~2.8</div>
                <div className="highlight-card__label">Years of Experience</div>
              </div>
              <div className="highlight-card">
                <div className="highlight-card__value">11</div>
                <div className="highlight-card__label">
                  Verified Defect Fixes (3 Critical)
                </div>
              </div>
              <div className="highlight-card">
                <div className="highlight-card__value">92%</div>
                <div className="highlight-card__label">
                  Startup Reduced (150s → 12s)
                </div>
              </div>
              <div className="highlight-card">
                <div className="highlight-card__value">1776</div>
                <div className="highlight-card__label">LeetCode Rating</div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ─────── Experience ─────── */}
      <section id="experience">
        <div className="container">
          <FadeIn>
            <p className="section__label">Experience</p>
            <h3 className="section__title">Where I've worked.</h3>
            <div className="section__divider" />
          </FadeIn>

          {experience.map((job) => (
            <FadeIn key={job.role}>
              <div className="experience__card">
                <div className="experience__header">
                  <div>
                    <div className="experience__role">{job.role}</div>
                    <div className="experience__company">{job.company}</div>
                  </div>
                  <div className="experience__meta">
                    <div className="location">
                      <i className="fa-solid fa-location-dot" /> {job.location}
                    </div>
                    <div className="date">{job.date}</div>
                  </div>
                </div>

                <div className="experience__bullets">
                  {job.bullets.map((b, i) => (
                    <div className="experience__bullet" key={i}>
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ─────── Skills ─────── */}
      <section id="skills">
        <div className="container">
          <FadeIn>
            <p className="section__label">Skills</p>
            <h3 className="section__title">Technologies I work with.</h3>
            <div className="section__divider" />
          </FadeIn>

          <div className="skills__grid">
            {skills.map((cat, i) => (
              <FadeIn key={i} style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="skill-category">
                  <div className="skill-category__icon">
                    <i className={cat.icon} />
                  </div>
                  <div className="skill-category__title">{cat.title}</div>
                  <div className="skill-tags">
                    {cat.items.map((item) => (
                      <span className="skill-tag" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─────── Projects ─────── */}
      <section id="projects">
        <div className="container">
          <FadeIn>
            <p className="section__label">Projects</p>
            <h3 className="section__title">Things I've built.</h3>
            <div className="section__divider" />
          </FadeIn>

          <div className="projects__grid">
            {projects.map((proj, i) => (
              <FadeIn key={proj.id} style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="project-card">
                  <div className="project-card__header">
                    <i className="fa-regular fa-folder-open project-card__folder" />
                    <div className="project-card__links">
                      {proj.repo && (
                        <a
                          href={proj.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="GitHub"
                        >
                          <i className="fa-brands fa-github" />
                        </a>
                      )}
                      {proj.link && (
                        <a
                          href={proj.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Live Demo"
                        >
                          <i className="fa-solid fa-up-right-from-square" />
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="project-card__category">{proj.category}</div>
                  <div className="project-card__title">{proj.title}</div>
                  <p className="project-card__desc">{proj.description}</p>
                  <div className="project-card__tech">
                    {proj.used.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─────── Education ─────── */}
      <section id="education">
        <div className="container">
          <FadeIn>
            <p className="section__label">Education</p>
            <h3 className="section__title">Academic background.</h3>
            <div className="section__divider" />
          </FadeIn>

          <div className="education__content">
            <FadeIn>
              <div className="education__card">
                <div className="education__degree">
                  B.E. in Electronics and Communication
                </div>
                <div className="education__school">
                  Mepco Schlenk Engineering College
                </div>
                <div className="education__detail">
                  <span>Sivakasi, Tamil Nadu</span>
                  <span>2020 — 2024</span>
                </div>
                <div
                  className="education__detail"
                  style={{ marginTop: 8, color: "var(--accent-cyan)" }}
                >
                  <span>CGPA: 8.1 / 10</span>
                </div>
              </div>
            </FadeIn>

            <FadeIn>
              <div style={{ marginBottom: 16 }}>
                <p
                  className="section__label"
                  style={{ marginBottom: 20, fontSize: "0.8rem" }}
                >
                  Achievements & Co-Curricular
                </p>
                <div className="achievements__list">
                  {achievements.map((a, i) => (
                    <div className="achievement" key={i}>
                      <i className={`${a.icon} achievement__icon`} />
                      <span>{a.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ─────── Contact ─────── */}
      <section id="contact" className="contact">
        <div className="container">
          <FadeIn>
            <p className="section__label">Contact</p>
            <h3 className="section__title">Let's connect.</h3>
            <p className="section__subtitle">
              I'm open to backend, platform and ML infrastructure opportunities in Bengaluru, Chennai and remote-India roles. Whether
              you have a question or just want to say hello — my inbox is always
              open.
            </p>

            <a href="mailto:arunkumarramar49@gmail.com" className="btn btn--primary">
              <i className="fa-solid fa-envelope" /> Say Hello
            </a>

            <div className="contact__links">
              <a
                href="mailto:arunkumarramar49@gmail.com"
                className="contact__link"
              >
                <i className="fa-solid fa-envelope" /> arunkumarramar49@gmail.com
              </a>
              <a
                href="tel:+917904489119"
                className="contact__link"
              >
                <i className="fa-solid fa-phone" /> +91 79044 89119
              </a>
              <a
                href="https://github.com/Arunkumar-eng"
                target="_blank"
                rel="noopener noreferrer"
                className="contact__link"
              >
                <i className="fa-brands fa-github" /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/arunkumar49r/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact__link"
              >
                <i className="fa-brands fa-linkedin" /> LinkedIn
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ─────── Footer ─────── */}
      <footer className="footer">
        <div className="container">
          <p className="footer__text">
            Designed & Built by <span>Arunkumar Ramar</span> ·{" "}
            {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;