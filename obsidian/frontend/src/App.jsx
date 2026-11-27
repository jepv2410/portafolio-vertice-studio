import { useEffect, useMemo, useState } from "react";
import InquiryForm from "./components/InquiryForm.jsx";
import PreviewDialog from "./components/PreviewDialog.jsx";
import ProjectCard from "./components/ProjectCard.jsx";
import { apiUrl } from "./config/api.js";
import { BRAND_CONFIG, PORTFOLIO_FILTERS, PORTFOLIO_PROJECTS } from "./config/projects.js";

const ENV_DEMO_URLS = Object.fromEntries(
  PORTFOLIO_PROJECTS.filter((item) => /^https?:\/\//i.test(item.demoUrl)).map((item) => [
    item.id,
    item.demoUrl,
  ])
);

export default function App() {
  const [projects, setProjects] = useState(PORTFOLIO_PROJECTS);
  const [activeFilter, setActiveFilter] = useState("todos");
  const [selectedProject, setSelectedProject] = useState(null);
  const [toastMessage, setToastMessage] = useState("");
  const [apiStatus, setApiStatus] = useState("standby");

  useEffect(() => {
    const controller = new AbortController();
    fetch(apiUrl("/api/health"), { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        const isOnline = data.status === "ok";
        setApiStatus(isOnline ? "online" : "standby");
        if (isOnline) {
          return fetch(apiUrl("/api/projects"), { signal: controller.signal })
            .then((res) => (res.ok ? res.json() : null))
            .then((payload) => {
              if (payload && Array.isArray(payload.projects) && payload.projects.length > 0) {
                setProjects(
                  payload.projects.map((item) =>
                    ENV_DEMO_URLS[item.id] ? { ...item, demoUrl: ENV_DEMO_URLS[item.id] } : item
                  )
                );
              }
            })
            .catch(() => {});
        }
        return null;
      })
      .catch(() => setApiStatus("standby"));
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(""), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "todos") return projects;
    return projects.filter((item) => item.categories.includes(activeFilter));
  }, [activeFilter, projects]);

  const countForFilter = (filterId) => {
    if (filterId === "todos") return projects.length;
    return projects.filter((item) => item.categories.includes(filterId)).length;
  };

  const handleCopy = async (text, feedback) => {
    try {
      await navigator.clipboard.writeText(text);
      setToastMessage(feedback);
    } catch {
      setToastMessage("No se pudo copiar automáticamente; copia el enlace manualmente.");
    }
  };

  const handleShareHub = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${BRAND_CONFIG.initiativeName} · ${BRAND_CONFIG.studioName}`,
          text: BRAND_CONFIG.subtitle,
          url,
        });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }
    handleCopy(url, "Enlace del portafolio Obsidian copiado");
  };

  return (
    <div className="obsidian-shell">
      <a href="#main-content" className="skip-link visually-hidden">
        Ir al contenido principal
      </a>

      <div className="ambient-glow ambient-glow-cyan" aria-hidden="true" />
      <div className="ambient-glow ambient-glow-indigo" aria-hidden="true" />

      <div className="command-container">
        <header className="identity-header">
          <div className="top-bar">
            <div className="brand-lockup">
              <span className="brand-monogram" aria-hidden="true">
                OB
              </span>
              <div>
                <span className="brand-studio">{BRAND_CONFIG.studioName}</span>
                <span className="brand-handle">{BRAND_CONFIG.studioHandle}</span>
              </div>
            </div>

            <div className="top-bar-actions">
              <span className="status-pill">
                <span className="status-dot" aria-hidden="true" />
                {BRAND_CONFIG.statusLabel}
              </span>
              <button type="button" className="share-btn" onClick={handleShareHub}>
                Compartir hub
              </button>
            </div>
          </div>

          <div className="hero-content">
            <p className="eyebrow">OBSIDIAN // CUARTEL GENERAL DE PORTAFOLIO</p>
            <h1 className="hero-title">{BRAND_CONFIG.initiativeName}</h1>
            <p className="hero-subtitle">{BRAND_CONFIG.subtitle}</p>

            <ul className="pillars-list" aria-label="Pilares de trabajo">
              {BRAND_CONFIG.pillars.map((pillar) => (
                <li key={pillar} className="pillar-pill">
                  <span className="pillar-marker" aria-hidden="true">
                    ✦
                  </span>
                  {pillar}
                </li>
              ))}
            </ul>
          </div>
        </header>

        <main id="main-content" tabIndex={-1}>
          <section className="portfolio-section" aria-labelledby="solutions-heading">
            <div className="section-head">
              <div>
                <p className="section-kicker">05 DEMOS INDEPENDIENTES</p>
                <h2 id="solutions-heading" className="section-title">
                  Soluciones por rubro local
                </h2>
              </div>
              <p className="section-counter" aria-live="polite">
                Mostrando <strong>{filteredProjects.length}</strong> de{" "}
                <strong>{projects.length}</strong> proyectos
              </p>
            </div>

            <nav className="filter-bar" aria-label="Filtrar soluciones">
              {PORTFOLIO_FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    className={`filter-btn ${isActive ? "is-active" : ""}`}
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                  >
                    <span>{filter.label}</span>
                    <span className="filter-count">{countForFilter(filter.id)}</span>
                  </button>
                );
              })}
            </nav>

            <div className="projects-grid">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpenPlaceholder={setSelectedProject}
                />
              ))}
            </div>
          </section>

          <section className="cta-section" aria-labelledby="start-heading">
            <div className="cta-header">
              <p className="section-kicker">PROCESO DIRECTO</p>
              <h2 id="start-heading" className="section-title">
                ¿Cómo empezamos?
              </h2>
            </div>

            <ol className="steps-grid">
              {BRAND_CONFIG.onboardingSteps.map((item) => (
                <li key={item.step} className="step-card">
                  <span className="step-number">{item.step}</span>
                  <h3 className="step-title">{item.title}</h3>
                  <p className="step-desc">{item.description}</p>
                </li>
              ))}
            </ol>

            <InquiryForm onCopy={handleCopy} onToast={setToastMessage} />

            <div className="cta-actions">
              <a
                href={BRAND_CONFIG.contact.primaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hero"
              >
                <span>{BRAND_CONFIG.contact.ctaLabel}</span>
                <span aria-hidden="true">→</span>
              </a>
              <button
                type="button"
                className="btn-ghost"
                onClick={() =>
                  handleCopy(
                    BRAND_CONFIG.contact.secondaryHandle,
                    `Usuario ${BRAND_CONFIG.contact.secondaryHandle} copiado`
                  )
                }
              >
                Copiar {BRAND_CONFIG.contact.secondaryHandle}
              </button>
              <p className="cta-note">{BRAND_CONFIG.contact.channelNote}</p>
            </div>
          </section>
        </main>

        <footer className="obsidian-footer">
          <div className="footer-left">
            <span className="footer-brand">
              {BRAND_CONFIG.initiativeName} · {BRAND_CONFIG.studioName}
            </span>
            <span className="footer-sep" aria-hidden="true">
              /
            </span>
            <span className="footer-mono">Obsidian Command Hub</span>
          </div>
          <div className="footer-right">
            <span className="api-indicator">
              <span
                className={`api-dot ${apiStatus === "online" ? "is-online" : ""}`}
                aria-hidden="true"
              />
              {apiStatus === "online" ? "Sistema operativo" : "Modo demo (sin servidor)"}
            </span>
          </div>
        </footer>
      </div>

      <PreviewDialog
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onCopy={handleCopy}
      />

      <div className="toast-region" role="status" aria-live="polite" aria-atomic="true">
        {toastMessage && <div className="toast-pill">{toastMessage}</div>}
      </div>
    </div>
  );
}
