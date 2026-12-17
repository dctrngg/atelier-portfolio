import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ExternalLink, Link2, X } from 'lucide-react';
import ProjectPlate from './ProjectPlate';
import { t, UI_COPY } from '../data/portfolioData';

export default function CaseStudyDrawer({
  project,
  projects,
  lang,
  categoryLabel,
  onClose,
  onSelectProject,
}) {
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (!project) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  useEffect(() => {
    setCopiedLink(false);
  }, [project?.id]);

  if (!project) return null;

  const currentIdx = projects.findIndex((p) => p.id === project.id);
  const prevProject = projects[(currentIdx - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIdx + 1) % projects.length];
  const highlights = t(project.highlights, lang) || [];

  const handleCopyShareUrl = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#work/${project.id}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareUrl;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div
      className="drawer-backdrop no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-project-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="drawer-panel">
        {/* Sticky Top Bar */}
        <div className="drawer-bar">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            {t(UI_COPY.drawer.eyebrow, lang)} // {project.index}
          </span>

          <div className="drawer-bar-actions">
            <button
              type="button"
              className="btn btn--outline btn--sm"
              onClick={handleCopyShareUrl}
            >
              {copiedLink ? <Check size={12} /> : <Link2 size={12} />}
              {copiedLink ? t(UI_COPY.drawer.copiedLink, lang) : t(UI_COPY.drawer.copyLink, lang)}
            </button>
            <button
              type="button"
              className="drawer-close"
              onClick={onClose}
              aria-label="Close Case Study (ESC)"
              title="Close (ESC)"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="drawer-scroll">
          <div className="drawer-stage">
            <span className="crosshair crosshair--tl" aria-hidden="true" />
            <span className="crosshair crosshair--tr" aria-hidden="true" />
            <span className="crosshair crosshair--bl" aria-hidden="true" />
            <span className="crosshair crosshair--br" aria-hidden="true" />
            <ProjectPlate
              plateType={project.plateType}
              coverImage={project.coverImage}
              alt={t(project.title, lang)}
              code={project.index}
              plateLabel={project.plateLabel}
              plateSub={project.plateSub}
            />
          </div>

          <div className="drawer-spec-grid">
            <div className="drawer-spec-cell">
              <div className="drawer-spec-label">{t(UI_COPY.drawer.role, lang)}</div>
              <div className="drawer-spec-val">{t(project.role, lang)}</div>
            </div>
            <div className="drawer-spec-cell">
              <div className="drawer-spec-label">{t(UI_COPY.drawer.timeline, lang)}</div>
              <div className="drawer-spec-val">{t(project.timeline, lang)}</div>
            </div>
            <div className="drawer-spec-cell">
              <div className="drawer-spec-label">{t(UI_COPY.drawer.category, lang)}</div>
              <div className="drawer-spec-val">{categoryLabel}</div>
            </div>
            <div className="drawer-spec-cell">
              <div className="drawer-spec-label">{t(UI_COPY.drawer.status, lang)}</div>
              <div className="drawer-spec-val">{t(project.status, lang)}</div>
            </div>
          </div>

          <div className="drawer-content">
            <h2 id="drawer-project-title" className="drawer-title">
              {t(project.title, lang)}
            </h2>

            {project.isTemplate && (
              <div className="drawer-template-alert">
                {t(UI_COPY.drawer.templateAlert, lang)}
              </div>
            )}

            <div className="drawer-block">
              <h4>{t(UI_COPY.drawer.overview, lang)}</h4>
              <p>{t(project.overview, lang)}</p>
            </div>

            <div className="drawer-block">
              <h4>{t(UI_COPY.drawer.challenge, lang)}</h4>
              <p>{t(project.challenge, lang)}</p>
            </div>

            <div className="drawer-block">
              <h4>{t(UI_COPY.drawer.solution, lang)}</h4>
              <p>{t(project.solution, lang)}</p>
            </div>

            {Array.isArray(highlights) && highlights.length > 0 && (
              <div className="drawer-block">
                <h4>{t(UI_COPY.drawer.highlights, lang)}</h4>
                <ul className="drawer-highlights">
                  {highlights.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {Array.isArray(project.metrics) && project.metrics.length > 0 && (
              <div className="drawer-block">
                <h4>{t(UI_COPY.drawer.metrics, lang)}</h4>
                <div className="drawer-metrics">
                  {project.metrics.map((metric, idx) => (
                    <div key={idx} className="drawer-metric-cell">
                      <div className="hero-meta-value">{t(metric.value, lang)}</div>
                      <div className="hero-meta-label">{t(metric.label, lang)}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="drawer-block">
              <h4>{t(UI_COPY.drawer.stack, lang)}</h4>
              <div className="specs-tags-row">
                {project.stack.map((tech) => (
                  <span key={tech} className="spec-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {(project.links?.live || project.links?.github) && (
              <div className="hero-cta-row" style={{ paddingTop: 8 }}>
                {project.links.live && (
                  <a href={project.links.live} target="_blank" rel="noreferrer" className="btn btn--primary btn--sm">
                    {t(UI_COPY.drawer.liveDemo, lang)}
                    <ExternalLink size={13} />
                  </a>
                )}
                {project.links.github && (
                  <a href={project.links.github} target="_blank" rel="noreferrer" className="btn btn--outline btn--sm">
                    {t(UI_COPY.drawer.sourceCode, lang)}
                    <ExternalLink size={13} />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Sticky Footer Prev / Next Switcher */}
        <div className="drawer-footer">
          <button
            type="button"
            className="drawer-nav-btn"
            onClick={() => onSelectProject(prevProject.id)}
          >
            <ArrowLeft size={14} />
            <span>
              {t(UI_COPY.drawer.prev, lang)} ({prevProject.index})
            </span>
          </button>
          <button
            type="button"
            className="drawer-nav-btn"
            onClick={() => onSelectProject(nextProject.id)}
          >
            <span>
              {t(UI_COPY.drawer.next, lang)} ({nextProject.index})
            </span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
