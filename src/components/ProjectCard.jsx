import { ArrowUpRight, ExternalLink } from 'lucide-react';
import ProjectPlate from './ProjectPlate';
import { t, UI_COPY } from '../data/portfolioData';

/**
 * Editorial ProjectCard rendered inside the Dark Obsidian Selected Works band.
 * Supports `variant="featured"` (horizontal 7fr/5fr spread) and `variant="editorial"` (2-col gallery).
 */
export default function ProjectCard({ project, lang, categoryLabel, variant = 'editorial', onOpen }) {
  const externalUrl = project.links?.live || project.links?.github;
  const isFeatured = variant === 'featured';

  return (
    <article className={`work-editorial-card ${isFeatured ? 'work-editorial-card--featured' : ''}`}>
      <div
        className="work-plate-frame"
        role="button"
        tabIndex={0}
        onClick={() => onOpen(project.id)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpen(project.id);
          }
        }}
        aria-label={`${t(UI_COPY.work.readCaseStudy, lang)}: ${t(project.title, lang)}`}
      >
        <div className="project-viewport-inner">
          <ProjectPlate
            plateType={project.plateType}
            coverImage={project.coverImage}
            alt={t(project.title, lang)}
            code={project.index}
            plateLabel={project.plateLabel}
            plateSub={project.plateSub}
          />
        </div>
        <span className="work-corner-tl" aria-hidden="true" />
        <span className="work-corner-br" aria-hidden="true" />
        <span className="project-inspect-pill">{t(UI_COPY.work.inspectPill, lang)}</span>
      </div>

      <div className="work-editorial-info">
        <div className="work-editorial-meta">
          <span className="work-index-num">{project.index}</span>
          <span className="work-meta-divider">/</span>
          <span className="work-meta-text">
            {project.year} · {categoryLabel}
          </span>
          {project.isTemplate && (
            <span className="work-template-flag">{t(UI_COPY.work.templateBadge, lang)}</span>
          )}
        </div>

        <h3 className="work-editorial-title">{t(project.title, lang)}</h3>
        <p className="work-editorial-desc">{t(project.summary, lang)}</p>

        <div className="work-tags-row">
          {project.stack.slice(0, 4).map((tech) => (
            <span key={tech} className="work-tag">
              {tech}
            </span>
          ))}
        </div>

        <div className="work-editorial-actions">
          <button
            type="button"
            className="work-action-link"
            onClick={() => onOpen(project.id)}
          >
            <span>{t(UI_COPY.work.readCaseStudy, lang)}</span>
            <ArrowUpRight size={14} />
          </button>

          {externalUrl && (
            <a
              href={externalUrl}
              target="_blank"
              rel="noreferrer"
              className="work-action-ext"
              aria-label={`External link for ${t(project.title, lang)}`}
            >
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
