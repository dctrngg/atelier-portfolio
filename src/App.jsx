import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Grid,
  Mail,
  Menu,
  MessageCircle,
  X,
} from 'lucide-react';
import {
  CATEGORIES,
  CV_DATA,
  PROFILE,
  PROJECTS,
  SERVICES,
  SURFACES,
  UI_COPY,
  t,
} from './data/portfolioData';
import PosterHero from './components/PosterHero';
import MonographIndex from './components/MonographIndex';
import CvSheet from './components/CvSheet';
import ProjectCard from './components/ProjectCard';
import CaseStudyDrawer from './components/CaseStudyDrawer';
import GridOverlay from './components/GridOverlay';
import MatteGrainOverlay from './components/MatteGrainOverlay';
import { useCountUp, useRevealRef } from './hooks/useScrollReveal';

function TelemetryMetricCell({ metric, lang, active }) {
  const raw = t(metric.value, lang);
  const match = /^(\d+)(\+?)$/.exec(raw.trim());
  const targetNum = match ? Number(match[1]) : null;
  const zeroPad = match && match[1].startsWith('0') && match[1].length >= 2;
  const suffix = match ? match[2] : '';
  const animated = useCountUp(targetNum ?? 0, active && targetNum !== null, 680);

  const displayValue =
    targetNum === null
      ? raw
      : `${zeroPad ? String(animated).padStart(2, '0') : animated}${suffix}`;

  return (
    <div className="telemetry-cell">
      <div className="telemetry-val mono">{displayValue}</div>
      <div className="telemetry-label mono">{t(metric.label, lang)}</div>
    </div>
  );
}

function readProjectSlugFromHash() {
  const hash = window.location.hash || '';
  if (!hash.startsWith('#work/')) return null;
  const slug = hash.slice('#work/'.length).trim();
  return PROJECTS.some((p) => p.id === slug) ? slug : null;
}

export default function App() {
  const [surface, setSurface] = useState(() => {
    try {
      const saved = localStorage.getItem('atelier-portfolio-surface-v3');
      if (SURFACES.some((s) => s.id === saved)) return saved;
    } catch {
      /* ignore */
    }
    return 'warm-cream';
  });

  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('atelier-portfolio-lang');
      if (saved === 'vi' || saved === 'en') return saved;
    } catch {
      /* ignore */
    }
    return 'vi';
  });

  const [activeCategory, setActiveCategory] = useState('all');
  const [activeProjectId, setActiveProjectId] = useState(() => readProjectSlugFromHash());
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const telemetryReveal = useRevealRef();
  const worksReveal = useRevealRef();
  const servicesReveal = useRevealRef();
  const contactReveal = useRevealRef();

  useEffect(() => {
    document.documentElement.dataset.surface = surface;
    try {
      localStorage.setItem('atelier-portfolio-surface-v3', surface);
    } catch {
      /* ignore */
    }
  }, [surface]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('atelier-portfolio-lang', lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#cv') {
        setCvModalOpen(true);
        return;
      }
      setActiveProjectId(readProjectSlugFromHash());
    };
    if (window.location.hash === '#cv') {
      setCvModalOpen(true);
    }
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable) {
        return;
      }
      if ((e.key === 'g' || e.key === 'G') && !e.metaKey && !e.ctrlKey && !e.altKey) {
        setShowGrid((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openProjectDrawer = useCallback((projectId) => {
    setCvModalOpen(false);
    setActiveProjectId(projectId);
    const nextHash = `#work/${projectId}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
  }, []);

  const closeProjectDrawer = useCallback(() => {
    setActiveProjectId(null);
    if (window.location.hash.startsWith('#work/')) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  const openCvModal = useCallback(() => {
    setActiveProjectId(null);
    setMobileMenuOpen(false);
    setCvModalOpen(true);
  }, []);

  const closeCvModal = useCallback(() => {
    setCvModalOpen(false);
    if (window.location.hash === '#cv') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const featuredLeadProject =
    activeCategory === 'all' && filteredProjects.length > 1 ? filteredProjects[0] : null;
  const gridProjects = featuredLeadProject ? filteredProjects.slice(1) : filteredProjects;

  const activeProject = useMemo(
    () => PROJECTS.find((p) => p.id === activeProjectId) || null,
    [activeProjectId],
  );

  const getCategoryLabel = useCallback(
    (catId) => {
      const found = CATEGORIES.find((c) => c.id === catId);
      return found ? t(found.label, lang) : catId;
    },
    [lang],
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div id="top">
      {/* Minimal Sticky Swiss Masthead */}
      <header className="site-header no-print">
        <div className="grid-container">
          <div className="header-inner">
            <a href="#top" className="brand-mark" onClick={() => setMobileMenuOpen(false)}>
              <div className="brand-glyph" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className="brand-text">
                <span className="brand-name">{PROFILE.brandName}</span>
                <span className="brand-sub">{t(PROFILE.brandSub, lang)}</span>
              </div>
            </a>

            <nav className="header-nav" aria-label="Primary navigation">
              {UI_COPY.nav.map((item) => (
                <a key={item.href} href={item.href}>
                  {t(item.label, lang)}
                </a>
              ))}
            </nav>

            <div className="header-actions">
              <button
                type="button"
                className="btn btn--primary btn--sm topbar-cv-btn"
                onClick={openCvModal}
              >
                <FileText size={12} />
                {UI_COPY.poster.topbarCvBtn}
              </button>

              <div className="surface-toggle" role="group" aria-label="Surface palette">
                {SURFACES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={surface === s.id ? 'is-active' : ''}
                    onClick={() => setSurface(s.id)}
                    title={s.label}
                    aria-label={s.label}
                    aria-pressed={surface === s.id}
                  >
                    <span className="swatch-dot" style={{ background: s.accent }} />
                    <span className="toggle-text">{s.label.split(' ')[0]}</span>
                  </button>
                ))}
              </div>

              <div className="lang-toggle" role="group" aria-label="Language switcher">
                <button
                  type="button"
                  className={lang === 'vi' ? 'is-active' : ''}
                  onClick={() => setLang('vi')}
                  aria-pressed={lang === 'vi'}
                >
                  VI
                </button>
                <button
                  type="button"
                  className={lang === 'en' ? 'is-active' : ''}
                  onClick={() => setLang('en')}
                  aria-pressed={lang === 'en'}
                >
                  EN
                </button>
              </div>

              <button
                type="button"
                className={`icon-square-btn ${showGrid ? 'is-active' : ''}`}
                onClick={() => setShowGrid((prev) => !prev)}
                aria-pressed={showGrid}
                title="Toggle 12-column Swiss Grid (Key: G)"
              >
                <Grid size={13} />
                <span className="grid-toggle-label">GRID</span>
              </button>

              <button
                type="button"
                className="mobile-menu-btn"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Panel */}
        <div className={`mobile-nav-panel ${mobileMenuOpen ? 'is-open' : ''}`}>
          <div className="grid-container" style={{ paddingInline: 0 }}>
            <div className="mobile-nav-links">
              {UI_COPY.nav.map((item) => (
                <a key={item.href} href={item.href} onClick={() => setMobileMenuOpen(false)}>
                  {t(item.label, lang)}
                </a>
              ))}
              <button
                type="button"
                className="mobile-nav-cv-trigger"
                onClick={openCvModal}
              >
                <FileText size={13} />
                <span>{t(UI_COPY.poster.openCvBtn, lang)}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* BAND 1 // SWISS TYPOGRAPHIC POSTER HERO */}
        <PosterHero
          profile={PROFILE}
          lang={lang}
          onOpenCv={openCvModal}
          onSelectDiscipline={setActiveCategory}
        />

        {/* KINETIC TELEMETRY STRIP */}
        <section
          ref={telemetryReveal.ref}
          className={`telemetry-strip no-print reveal-block ${telemetryReveal.isVisible ? 'is-visible' : ''}`}
          aria-label="Profile Key Metrics"
        >
          <div className="grid-container">
            <div className="telemetry-grid">
              {PROFILE.heroMetrics.map((metric, idx) => (
                <TelemetryMetricCell
                  key={idx}
                  metric={metric}
                  lang={lang}
                  active={telemetryReveal.isVisible}
                />
              ))}
            </div>
          </div>
        </section>

        {/* BAND 2 // ARCHITECTURAL BOOK INDEX (#index) */}
        <MonographIndex profile={PROFILE} cv={CV_DATA} lang={lang} onOpenCv={openCvModal} />

        {/* BAND 3 // UNIFIED SELECTED WORKS (#work) */}
        <section id="work" className="works-dark-band no-print">
          <div
            ref={worksReveal.ref}
            className={`grid-container reveal-block ${worksReveal.isVisible ? 'is-visible' : ''}`}
          >
            <div className="works-dark-head">
              <div>
                <span className="eyebrow eyebrow--dark-band">
                  <span className="eyebrow-dot" />
                  {t(UI_COPY.work.eyebrow, lang)}
                </span>
                <h2 className="works-dark-title">{t(UI_COPY.work.title, lang)}</h2>
                <p className="works-dark-sub">{t(UI_COPY.work.sub, lang)}</p>
              </div>

              <div className="works-underline-tabs" role="tablist" aria-label="Filter projects">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === cat.id}
                    className={`underline-tab ${activeCategory === cat.id ? 'is-active' : ''}`}
                    onClick={() => setActiveCategory(cat.id)}
                  >
                    {t(cat.label, lang)}
                  </button>
                ))}
              </div>
            </div>

            {featuredLeadProject && (
              <div className="works-lead-wrap">
                <ProjectCard
                  project={featuredLeadProject}
                  lang={lang}
                  categoryLabel={getCategoryLabel(featuredLeadProject.category)}
                  variant="featured"
                  onOpen={openProjectDrawer}
                />
              </div>
            )}

            <div className="works-editorial-grid">
              {gridProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  lang={lang}
                  categoryLabel={getCategoryLabel(project.category)}
                  variant="editorial"
                  onOpen={openProjectDrawer}
                />
              ))}
            </div>

            <div className="works-dark-foot">
              <span>
                {t(UI_COPY.work.footHint, lang)}{' '}
                <a href="https://github.com/dctrngg" target="_blank" rel="noreferrer">
                  github.com/dctrngg
                </a>
              </span>
              <span>
                {String(filteredProjects.length).padStart(2, '0')} {t(UI_COPY.work.countLabel, lang)}
              </span>
            </div>
          </div>
        </section>

        {/* BAND 3.5 // SERVICES & COLLABORATION SCOPES (#services) */}
        <section id="services" className="services-band no-print">
          <div
            ref={servicesReveal.ref}
            className={`grid-container reveal-block ${servicesReveal.isVisible ? 'is-visible' : ''}`}
          >
            <div className="services-head">
              <div>
                <span className="eyebrow">
                  <span className="eyebrow-dot" />
                  {t(UI_COPY.services.eyebrow, lang)}
                </span>
                <h2 className="services-title">{t(UI_COPY.services.title, lang)}</h2>
                <p className="services-sub">{t(UI_COPY.services.sub, lang)}</p>
              </div>
            </div>

            <div className="services-grid">
              {SERVICES.map((srv) => (
                <article key={srv.num} className="service-card">
                  <div className="service-card-top">
                    <span className="spec-num">{srv.num}</span>
                    <span className="service-format mono">{t(srv.format, lang)}</span>
                  </div>

                  <h3 className="service-title">{t(srv.title, lang)}</h3>
                  <p className="service-summary">{t(srv.summary, lang)}</p>

                  <ul className="service-bullets">
                    {(t(srv.deliverables, lang) || []).map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>

                  <div className="service-foot">
                    <a href="#contact" className="work-action-link">
                      <span>{t(srv.cta || UI_COPY.services.cta, lang)}</span>
                      <ArrowUpRight size={14} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* BAND 4 // MONUMENTAL CONTACT POSTER (#contact) */}
        <section id="contact" className="contact-poster no-print">
          <div
            ref={contactReveal.ref}
            className={`grid-container reveal-block ${contactReveal.isVisible ? 'is-visible' : ''}`}
          >
            <div className="contact-poster-inner">
              <div className="contact-poster-top">
                <span className="eyebrow">
                  <span className="eyebrow-dot" />
                  {t(UI_COPY.poster.contactEyebrow, lang)}
                </span>
                <h2 className="contact-giant-title">{t(UI_COPY.poster.contactHeadline, lang)}</h2>
                <p className="contact-poster-sub">{t(UI_COPY.contact.sub, lang)}</p>
              </div>

              <div className="contact-poster-main">
                <div className="contact-email-stage">
                  <span className="eyebrow">{t(UI_COPY.contact.directNote, lang)}</span>
                  <a href={`mailto:${PROFILE.email}`} className="contact-huge-email">
                    {PROFILE.email}
                  </a>
                  <span className="mono" style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                    {t(PROFILE.address, lang)} · {PROFILE.phone}
                  </span>
                </div>

                <div className="contact-poster-actions">
                  {PROFILE.zaloUrl && (
                    <a
                      href={PROFILE.zaloUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn--primary"
                    >
                      <MessageCircle size={14} />
                      {t(UI_COPY.contact.zaloCta, lang)}
                    </a>
                  )}
                  <button type="button" className="btn btn--outline" onClick={handleCopyEmail}>
                    {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                    {copiedEmail ? t(UI_COPY.contact.copiedEmail, lang) : t(UI_COPY.contact.copyEmail, lang)}
                  </button>
                  <a href={`mailto:${PROFILE.email}`} className="btn btn--outline">
                    <Mail size={14} />
                    {t(UI_COPY.contact.sendEmail, lang)}
                  </a>
                  {PROFILE.cvAvailable && (
                    <a href={PROFILE.cvPath} download className="btn btn--ghost">
                      <Download size={14} />
                      {t(UI_COPY.cv.downloadPdf, lang)}
                    </a>
                  )}
                </div>
              </div>

              <div className="contact-index-links">
                {PROFILE.socials.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target={soc.url.startsWith('http') ? '_blank' : undefined}
                    rel={soc.url.startsWith('http') ? 'noreferrer' : undefined}
                    className="contact-index-link"
                  >
                    <span className="contact-index-k">{t(soc.label, lang)}</span>
                    <span className="contact-index-v">
                      {t(soc.handle, lang)}
                      <ArrowUpRight size={14} />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Single-Line Colophon Footer */}
      <footer className="site-footer no-print">
        <div className="grid-container">
          <div className="footer-inner">
            <span className="mono" style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
              © {new Date().getFullYear()} {t(PROFILE.fullName, lang)} — {t(UI_COPY.footer.builtWith, lang)}
            </span>

            <div className="footer-links">
              <button type="button" onClick={openCvModal} className="footer-btn-link">
                {UI_COPY.poster.topbarCvBtn}
              </button>
              <a href="#index">{t(UI_COPY.nav[1].label, lang)}</a>
              <a href="#work">{t(UI_COPY.nav[2].label, lang)}</a>
              <a href="#top">{t(UI_COPY.footer.backToTop, lang)}</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Case Study Slide-Over Drawer */}
      <CaseStudyDrawer
        project={activeProject}
        projects={PROJECTS}
        lang={lang}
        categoryLabel={activeProject ? getCategoryLabel(activeProject.category) : ''}
        onClose={closeProjectDrawer}
        onSelectProject={openProjectDrawer}
      />

      {/* Full A4 CV Sheet Modal (screen) + Print-Only A4 DOM (print) */}
      <CvSheet
        profile={PROFILE}
        cv={CV_DATA}
        lang={lang}
        mode="modal"
        open={cvModalOpen}
        onClose={closeCvModal}
      />
      <CvSheet profile={PROFILE} cv={CV_DATA} lang={lang} mode="print" />

      <GridOverlay visible={showGrid} />
      <MatteGrainOverlay />
    </div>
  );
}
