import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { t, UI_COPY } from '../data/portfolioData';

function CvDocumentBody({ profile, cv, lang }) {
  const labels = UI_COPY.cv.labels;

  return (
    <div className="cv-sheet">
      {/* CV Top Identity Band */}
      <div className="cv-doc-header">
        <div className="cv-doc-id">
          <div className="cv-doc-id-top">
            {profile.avatarPath && (
              <div className="cv-doc-portrait">
                <img
                  src={profile.avatarPath}
                  alt={t(profile.fullName, lang)}
                  className="cv-doc-portrait-img"
                />
              </div>
            )}
            <div className="cv-doc-id-text">
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                CURRICULUM VITAE // {profile.monogram}
              </span>
              <h3 className="cv-doc-name">{t(profile.fullName, lang)}</h3>
              <p className="cv-doc-role">{t(profile.syntheticTitle, lang)}</p>
            </div>
          </div>
          <div className="specs-tags-row">
            {profile.disciplines.map((d) => (
              <span key={d.num} className="spec-tag">
                {d.num} · {t(d.label, lang)}
              </span>
            ))}
          </div>
        </div>

        <div className="cv-meta-list">
          <div className="cv-meta-row">
            <span className="cv-meta-k">{t(labels.dob, lang)}</span>
            <span className="cv-meta-v">{profile.dob}</span>
          </div>
          <div className="cv-meta-row">
            <span className="cv-meta-k">{t(labels.phone, lang)}</span>
            <span className="cv-meta-v">{profile.phone}</span>
          </div>
          <div className="cv-meta-row">
            <span className="cv-meta-k">{labels.email}</span>
            <span className="cv-meta-v">{profile.email}</span>
          </div>
          <div className="cv-meta-row">
            <span className="cv-meta-k">{labels.website}</span>
            <span className="cv-meta-v">
              <a
                href={profile.websiteUrl}
                target="_blank"
                rel="noreferrer"
                style={{ textDecoration: 'underline' }}
              >
                {profile.website}
              </a>
            </span>
          </div>
          <div className="cv-meta-row">
            <span className="cv-meta-k">{t(labels.address, lang)}</span>
            <span className="cv-meta-v">{t(profile.address, lang)}</span>
          </div>
        </div>
      </div>

      {/* 01 // Career Summary */}
      <div className="cv-row">
        <div className="cv-row-label">
          <span className="spec-num">{labels.summaryNum}</span>
          <h4>{t(labels.summaryTitle, lang)}</h4>
        </div>
        <div className="cv-row-body">
          <p className="cv-summary-text">{t(cv.summary, lang)}</p>
        </div>
      </div>

      {/* 02 // Work Experience */}
      <div className="cv-row">
        <div className="cv-row-label">
          <span className="spec-num">{labels.expNum}</span>
          <h4>{t(labels.expTitle, lang)}</h4>
        </div>
        <div className="cv-row-body cv-entries-stack">
          {cv.experience.map((item) => (
            <article key={item.id} className="cv-entry">
              <div className="cv-entry-head">
                <div>
                  <h5 className="cv-entry-role">{t(item.role, lang)}</h5>
                  <div className="cv-entry-org">
                    {t(item.organization, lang)} · {t(item.location, lang)}
                  </div>
                </div>
                <span className="cv-entry-period">{t(item.period, lang)}</span>
              </div>

              <p className="cv-entry-summary">{t(item.summary, lang)}</p>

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
            </article>
          ))}
        </div>
      </div>

      {/* 03 // Education */}
      <div className="cv-row">
        <div className="cv-row-label">
          <span className="spec-num">{labels.eduNum}</span>
          <h4>{t(labels.eduTitle, lang)}</h4>
        </div>
        <div className="cv-row-body cv-entries-stack">
          {cv.education.map((edu) => (
            <div key={edu.id} className="cv-edu-item">
              <div className="cv-entry-head">
                <div>
                  <h5 className="cv-entry-role">{t(edu.degree, lang)}</h5>
                  <div className="cv-entry-org">{t(edu.institution, lang)}</div>
                </div>
                <span className="cv-entry-period">{t(edu.period, lang)}</span>
              </div>
              <p className="cv-entry-summary">{t(edu.detail, lang)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 04 // Skills Matrix */}
      <div className="cv-row">
        <div className="cv-row-label">
          <span className="spec-num">{labels.skillsNum}</span>
          <h4>{t(labels.skillsTitle, lang)}</h4>
        </div>
        <div className="cv-row-body" style={{ padding: 0 }}>
          <div className="cv-skills-grid">
            {cv.skillGroups.map((group) => (
              <div key={group.num} className="cv-skill-box">
                <div className="cv-skill-head">
                  <span className="spec-num">{group.num}</span>
                  <h5>{t(group.title, lang)}</h5>
                </div>
                <div className="specs-tags-row">
                  {(t(group.items, lang) || []).map((skill) => (
                    <span key={skill} className="spec-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 05 // Certifications */}
      <div className="cv-row">
        <div className="cv-row-label">
          <span className="spec-num">{labels.certsNum}</span>
          <h4>{t(labels.certsTitle, lang)}</h4>
        </div>
        <div className="cv-row-body" style={{ padding: 0 }}>
          <div className="cv-cert-list">
            {cv.certificates.map((cert, idx) => (
              <div key={idx} className="cv-cert-row">
                <span className="cv-entry-period">{cert.year}</span>
                <span className="cv-cert-name">{cert.name}</span>
                <span className="spec-tag">{cert.issuer}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 06 // Community Activities */}
      <div className="cv-row">
        <div className="cv-row-label">
          <span className="spec-num">{labels.actNum}</span>
          <h4>{t(labels.actTitle, lang)}</h4>
        </div>
        <div className="cv-row-body cv-entries-stack">
          {cv.activities.map((act) => (
            <div key={act.id} className="cv-edu-item">
              <div className="cv-entry-head">
                <div>
                  <h5 className="cv-entry-role">{t(act.organization, lang)}</h5>
                  <div className="cv-entry-org">{t(act.role, lang)}</div>
                </div>
                <span className="cv-entry-period">{act.period}</span>
              </div>
              <p className="cv-entry-summary">{t(act.summary, lang)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 07 // Languages */}
      <div className="cv-row">
        <div className="cv-row-label">
          <span className="spec-num">{labels.langNum}</span>
          <h4>{t(labels.langTitle, lang)}</h4>
        </div>
        <div className="cv-row-body" style={{ padding: 0 }}>
          <div className="cv-lang-grid" style={{ borderBottom: 'none' }}>
            {cv.languages.map((l, idx) => (
              <div key={idx} className="cv-lang-cell">
                <span className="cv-entry-role" style={{ fontSize: 15 }}>
                  {t(l.name, lang)}
                </span>
                <span className="cv-entry-summary">{t(l.level, lang)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * CvSheet renders either:
 * - mode="modal": interactive full-height A4 CV viewer modal (hidden when closed; hidden on print)
 * - mode="print": clean A4 print-only DOM node so window.print() always outputs spotless A4 CV
 */
export default function CvSheet({ profile, cv, lang, mode = 'modal', open = false, onClose }) {
  useEffect(() => {
    if (mode !== 'modal' || !open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mode, open, onClose]);

  if (mode === 'print') {
    return (
      <div className="cv-print-only" aria-hidden="true">
        <CvDocumentBody profile={profile} cv={cv} lang={lang} />
      </div>
    );
  }

  if (!open) return null;

  return (
    <div
      className="cv-modal-backdrop no-print"
      role="dialog"
      aria-modal="true"
      aria-label={t(UI_COPY.cv.title, lang)}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div className="cv-modal-panel">
        <div className="cv-modal-bar">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            {t(UI_COPY.cv.eyebrow, lang)} // A4 EDITION
          </span>

          <div className="drawer-bar-actions">
            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={() => window.print()}
            >
              <Printer size={13} />
              {t(UI_COPY.cv.printPdf, lang)}
            </button>

            {profile.cvAvailable && (
              <a href={profile.cvPath} download className="btn btn--outline btn--sm">
                <Download size={13} />
                {t(UI_COPY.cv.downloadPdf, lang)}
              </a>
            )}

            <button
              type="button"
              className="drawer-close"
              onClick={onClose}
              aria-label="Close CV (ESC)"
              title="Close (ESC)"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="cv-modal-scroll">
          <CvDocumentBody profile={profile} cv={cv} lang={lang} />
        </div>
      </div>
    </div>
  );
}
