import { useState } from 'react';
import { ArrowUpRight, Download, Minus, Plus } from 'lucide-react';
import { t, UI_COPY } from '../data/portfolioData';
import { useRevealRef } from '../hooks/useScrollReveal';

/**
 * MonographIndex renders Band 2 (#index): an architectural book-index layout
 * featuring a framed editorial portrait alongside clean, expandable hairline rows
 * for Experience, Education, Coursera Certifications, and Community Leadership.
 */
export default function MonographIndex({ profile, cv, lang, onOpenCv }) {
  const [expandedId, setExpandedId] = useState(cv.experience[0]?.id || null);
  const [imgFailed, setImgFailed] = useState(false);
  const { ref, isVisible } = useRevealRef();

  const toggleRow = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="index"
      ref={ref}
      className={`monograph-section no-print reveal-block ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="grid-container">
        <div className="monograph-grid">
          {/* Left 4fr Column: Editorial Portrait & Direct Facts */}
          <aside className="monograph-aside">
            <div className="monograph-portrait-block">
              <figure className="monograph-portrait-figure">
                <div className="monograph-portrait-frame">
                  <span className="crosshair crosshair--tl" aria-hidden="true" />
                  <span className="crosshair crosshair--tr" aria-hidden="true" />
                  <span className="crosshair crosshair--bl" aria-hidden="true" />
                  <span className="crosshair crosshair--br" aria-hidden="true" />
                  {profile.avatarPath && !imgFailed ? (
                    <img
                      src={profile.avatarPath}
                      alt={t(profile.fullName, lang)}
                      className="portrait-img"
                      onError={() => setImgFailed(true)}
                    />
                  ) : (
                    <div className="portrait-placeholder-letter">{profile.monogram}</div>
                  )}
                </div>
                <figcaption className="monograph-fig-caption">
                  {t(UI_COPY.poster.figCaption, lang)}
                </figcaption>
              </figure>

              <div className="monograph-dossier-list">
                <div className="dossier-head">{t(UI_COPY.poster.dossierHeading, lang)}</div>
                <div className="dossier-row">
                  <span>Email</span>
                  <span>{profile.email}</span>
                </div>
                <div className="dossier-row">
                  <span>{t(UI_COPY.cv.labels.phone, lang)}</span>
                  <span>{profile.phone}</span>
                </div>
                <div className="dossier-row">
                  <span>{t(UI_COPY.cv.labels.eduTitle, lang)}</span>
                  <span>FPT Univ · .NET</span>
                </div>
                <div className="dossier-row">
                  <span>{t(UI_COPY.cv.labels.address, lang)}</span>
                  <span>{t(profile.location, lang)}</span>
                </div>
              </div>
            </div>

            <div className="monograph-pillars">
              {profile.disciplines.map((d) => (
                <div key={d.num} className="monograph-pillar-row">
                  <div className="monograph-pillar-top">
                    <span className="spec-num">{d.num}</span>
                    <strong>{t(d.label, lang)}</strong>
                  </div>
                  <p>{t(d.focus, lang)}</p>
                </div>
              ))}
            </div>
          </aside>

          {/* Right 8fr Column: Editorial Statement + Clean Index Tables */}
          <div className="monograph-main">
            <div className="monograph-intro">
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                {t(UI_COPY.poster.indexEyebrow, lang)}
              </span>
              <p className="monograph-lead">{t(UI_COPY.poster.indexLead, lang)}</p>
            </div>

            {/* Table I — Experience Index */}
            <div className="index-block">
              <div className="index-block-head">
                <h2>{t(UI_COPY.poster.expHeading, lang)}</h2>
                <span className="mono">{t(UI_COPY.poster.expandHint, lang)}</span>
              </div>

              <div className="index-table">
                {cv.experience.map((item) => {
                  const isOpen = expandedId === item.id;
                  return (
                    <div key={item.id} className={`index-row ${isOpen ? 'is-expanded' : ''}`}>
                      <button
                        type="button"
                        className="index-row-btn"
                        aria-expanded={isOpen}
                        onClick={() => toggleRow(item.id)}
                      >
                        <span className="index-period">{t(item.period, lang)}</span>
                        <span className="index-role-col">
                          <strong className="index-role-title">{t(item.role, lang)}</strong>
                          <span className="index-role-org">
                            {t(item.organization, lang)} · {t(item.location, lang)}
                          </span>
                        </span>
                        <span className="index-toggle-icon" aria-hidden="true">
                          {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="index-row-detail">
                          <p className="index-detail-summary">{t(item.summary, lang)}</p>
                          <ul className="cv-bullets">
                            {(t(item.bullets, lang) || []).map((b, idx) => (
                              <li key={idx}>{b}</li>
                            ))}
                          </ul>
                          <div className="specs-tags-row">
                            {(t(item.tags, lang) || []).map((tag) => (
                              <span key={tag} className="spec-tag">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Table II — Education, Certifications & Community */}
            <div className="index-block">
              <div className="index-block-head">
                <h2>{t(UI_COPY.poster.credHeading, lang)}</h2>
                <span className="mono">2017 — 2023</span>
              </div>

              <div className="index-table">
                {cv.education.map((edu) => (
                  <div key={edu.id} className="index-row index-row--static">
                    <span className="index-period">{t(edu.period, lang)}</span>
                    <div className="index-role-col">
                      <strong className="index-role-title">{t(edu.degree, lang)}</strong>
                      <span className="index-role-org">{t(edu.institution, lang)}</span>
                    </div>
                    <span className="index-tag-label">{t(UI_COPY.cv.labels.eduTitle, lang)}</span>
                  </div>
                ))}

                {cv.certificates.map((cert, idx) => (
                  <div key={idx} className="index-row index-row--static">
                    <span className="index-period">{cert.year}</span>
                    <div className="index-role-col">
                      <strong className="index-role-title">{cert.name}</strong>
                      <span className="index-role-org">{cert.issuer} Specialization</span>
                    </div>
                    <span className="index-tag-label">{t(UI_COPY.cv.labels.certsTitle, lang)}</span>
                  </div>
                ))}

                {cv.activities.map((act) => (
                  <div key={act.id} className="index-row index-row--static">
                    <span className="index-period">{act.period}</span>
                    <div className="index-role-col">
                      <strong className="index-role-title">{t(act.organization, lang)}</strong>
                      <span className="index-role-org">{t(act.role, lang)}</span>
                    </div>
                    <span className="index-tag-label">{t(UI_COPY.cv.labels.actTitle, lang)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Strip to Open Full Printable A4 CV */}
            <div className="monograph-actions-bar">
              <button type="button" className="btn btn--primary" onClick={onOpenCv}>
                {t(UI_COPY.poster.openCvBtn, lang)}
                <ArrowUpRight size={15} />
              </button>

              {profile.cvAvailable && (
                <a href={profile.cvPath} download className="btn btn--outline">
                  <Download size={14} />
                  {t(UI_COPY.cv.downloadPdf, lang)}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
