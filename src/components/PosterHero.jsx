import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { t, UI_COPY } from '../data/portfolioData';
import MeridianGlobe from './MeridianGlobe';

const X_TICKS = Array.from({ length: 13 }, (_, i) => i); // 0..12
const Y_TICKS = Array.from({ length: 8 }, (_, i) => 7 - i); // 7..0
const X_SUBTICKS = Array.from({ length: 49 }, (_, i) => i); // 48 quarter-intervals
const Y_SUBTICKS = Array.from({ length: 29 }, (_, i) => i); // 28 quarter-intervals

const PILLAR_ORBITS = [
  { tilt: 35, yaw: -16, lat: 15 },
  { tilt: 20, yaw: 44, lat: 0 },
  { tilt: -16, yaw: 112, lat: -15 },
  { tilt: 46, yaw: -74, lat: 30 },
];

const PILLAR_CATEGORIES = ['teaching', 'engineering', 'design', 'gamedev'];

function RulerSubticksX({ edge = 'top' }) {
  return (
    <svg
      className={`ruler-subticks-x ruler-subticks-x--${edge}`}
      viewBox="0 0 1200 10"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {X_SUBTICKS.map((i) => {
        const x = i * 25;
        const isMajor = i % 4 === 0;
        const len = isMajor ? 8 : i % 2 === 0 ? 5.5 : 3.5;
        const y1 = edge === 'top' ? 10 : 0;
        const y2 = edge === 'top' ? 10 - len : len;
        return (
          <line
            key={i}
            x1={x}
            y1={y1}
            x2={x}
            y2={y2}
            stroke="var(--ink)"
            strokeWidth={isMajor ? 1 : 0.7}
            opacity={isMajor ? 0.55 : 0.3}
            vectorEffect="non-scaling-stroke"
          />
        );
      })}
    </svg>
  );
}

function RulerSubticksY({ edge = 'left' }) {
  return (
    <svg
      className={`ruler-subticks-y ruler-subticks-y--${edge}`}
      viewBox="0 0 10 700"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {Y_SUBTICKS.map((i) => {
        const y = i * 25;
        const isMajor = i % 4 === 0;
        const len = isMajor ? 8 : i % 2 === 0 ? 5.5 : 3.5;
        const x1 = edge === 'left' ? 10 : 0;
        const x2 = edge === 'left' ? 10 - len : len;
        return (
          <line
            key={i}
            x1={x1}
            y1={y}
            x2={x2}
            y2={y}
            stroke="var(--ink)"
            strokeWidth={isMajor ? 1 : 0.7}
            opacity={isMajor ? 0.55 : 0.3}
            vectorEffect="non-scaling-stroke"
          />
        );
      })}
    </svg>
  );
}

function formatBearing(deg) {
  const norm = ((Math.round(deg) % 360) + 360) % 360;
  return `${String(norm).padStart(3, '0')}°`;
}

/**
 * PosterHero renders the 12×7 Calibrated Cutting Mat Frame + Interactive 3D Meridian Globe:
 * - #1 Live Drafting Crosshair & Telemetry HUD inside the 12×7 × 4×4 frame
 * - #2 Draggable 3D Meridian Globe with inertia + 4-Pillar Focus Orbit selector
 */
export default function PosterHero({ profile, lang, onOpenCv, onSelectDiscipline }) {
  const frameRef = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  // #1 Live Drafting Crosshair state
  const [draftCursor, setDraftCursor] = useState({ active: false, nx: 0.5, ny: 0.5 });

  // #2 4-Pillar Focus & Interactive Globe physics state
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [isDraggingGlobe, setIsDraggingGlobe] = useState(false);
  const [globeAngles, setGlobeAngles] = useState(() => ({
    tilt: PILLAR_ORBITS[0].tilt,
    yaw: PILLAR_ORBITS[0].yaw,
  }));

  const physicsRef = useRef({
    tilt: PILLAR_ORBITS[0].tilt,
    yaw: PILLAR_ORBITS[0].yaw,
    targetTilt: null,
    targetYaw: null,
    vx: 0,
    vy: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Animation loop for smooth pillar easing, drag inertia, and subtle idle rotation
  useEffect(() => {
    let rafId = 0;

    const tick = () => {
      const p = physicsRef.current;
      let changed = false;

      if (!p.dragging) {
        if (p.targetTilt !== null && p.targetYaw !== null) {
          const dt = p.targetTilt - p.tilt;
          const dy = p.targetYaw - p.yaw;
          p.tilt += dt * 0.12;
          p.yaw += dy * 0.12;
          changed = Math.abs(dt) > 0.05 || Math.abs(dy) > 0.05;
          if (!changed) {
            p.tilt = p.targetTilt;
            p.yaw = p.targetYaw;
            p.targetTilt = null;
            p.targetYaw = null;
          }
        } else {
          if (Math.abs(p.vx) > 0.02 || Math.abs(p.vy) > 0.02) {
            p.yaw += p.vx;
            p.tilt = Math.max(-68, Math.min(68, p.tilt + p.vy));
            p.vx *= 0.92;
            p.vy *= 0.92;
            changed = true;
          } else if (!reducedMotion) {
            p.yaw += 0.08;
            changed = true;
          }
        }
      }

      if (changed) {
        setGlobeAngles({ tilt: p.tilt, yaw: p.yaw });
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  const handleSelectPillar = (idx) => {
    setActivePillarIdx(idx);
    const preset = PILLAR_ORBITS[idx] || PILLAR_ORBITS[0];
    const p = physicsRef.current;
    p.vx = 0;
    p.vy = 0;
    p.targetTilt = preset.tilt;
    p.targetYaw = preset.yaw;
    if (reducedMotion) {
      p.tilt = preset.tilt;
      p.yaw = preset.yaw;
      p.targetTilt = null;
      p.targetYaw = null;
      setGlobeAngles({ tilt: preset.tilt, yaw: preset.yaw });
    }
    const targetCategory = PILLAR_CATEGORIES[idx];
    if (targetCategory) {
      onSelectDiscipline?.(targetCategory);
    }
  };

  // Frame pointer tracking (#1 Live Drafting Crosshair)
  const handleFramePointerMove = (e) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    setDraftCursor({ active: true, nx, ny });
  };

  const handleFramePointerLeave = () => {
    setDraftCursor((prev) => (prev.active ? { ...prev, active: false } : prev));
  };

  // Globe drag handlers (#2 Drag-to-rotate)
  const handleGlobePointerDown = (e) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const p = physicsRef.current;
    p.dragging = true;
    p.targetTilt = null;
    p.targetYaw = null;
    p.vx = 0;
    p.vy = 0;
    p.lastX = e.clientX;
    p.lastY = e.clientY;
    setIsDraggingGlobe(true);
  };

  const handleGlobePointerMove = (e) => {
    const p = physicsRef.current;
    if (!p.dragging) return;
    const dx = e.clientX - p.lastX;
    const dy = e.clientY - p.lastY;
    p.lastX = e.clientX;
    p.lastY = e.clientY;
    p.yaw += dx * 0.45;
    p.tilt = Math.max(-68, Math.min(68, p.tilt + dy * 0.35));
    p.vx = dx * 0.25;
    p.vy = dy * 0.18;
    setGlobeAngles({ tilt: p.tilt, yaw: p.yaw });
  };

  const handleGlobePointerUp = (e) => {
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    physicsRef.current.dragging = false;
    setIsDraggingGlobe(false);
  };

  const activeOrbit = PILLAR_ORBITS[activePillarIdx] || PILLAR_ORBITS[0];

  const coordX = (draftCursor.active ? draftCursor.nx * 12 : 6).toFixed(2).padStart(5, '0');
  const coordY = (draftCursor.active ? (1 - draftCursor.ny) * 7 : 3.5).toFixed(2).padStart(5, '0');
  const yawText = formatBearing(globeAngles.yaw);

  return (
    <section className="meridian-hero no-print">
      {/* Diagonal Window Sunlight & Organic Shadow Veil */}
      <div className="meridian-light-veil" aria-hidden="true" />

      <div className="grid-container">
        <div className="meridian-ruler-outer">
          {/* Corner Calibration Crosshairs (Top-Left in Signature Accent) */}
          <span className="crosshair crosshair--accent crosshair--tl" aria-hidden="true" />
          <span className="crosshair crosshair--tr" aria-hidden="true" />
          <span className="crosshair crosshair--bl" aria-hidden="true" />
          <span className="crosshair crosshair--br" aria-hidden="true" />

          {/* Top Horizontal Ruler (0..12 + Quarter Ticks + Live Cursor Marker) */}
          <div className="meridian-ruler-band-x" aria-hidden="true">
            <span />
            <div className="ruler-axis-x-wrap">
              <div className="ruler-axis-x">
                {X_TICKS.map((n) => (
                  <span
                    key={n}
                    className={`ruler-tick-x ${n % 2 === 1 ? 'ruler-tick-x--odd' : ''}`}
                    style={{ '--pos': n / 12 }}
                  >
                    {n}
                  </span>
                ))}
                {draftCursor.active && (
                  <span
                    className="ruler-cursor-x"
                    style={{ left: `${(draftCursor.nx * 100).toFixed(2)}%` }}
                  />
                )}
              </div>
              <RulerSubticksX edge="top" />
            </div>
            <span />
          </div>

          <div className="meridian-ruler-mid">
            {/* Left Vertical Ruler (7..0 + Quarter Ticks + Live Cursor Marker) */}
            <div className="ruler-axis-y-wrap ruler-axis-y-wrap--left" aria-hidden="true">
              <div className="ruler-axis-y ruler-axis-y--left">
                {Y_TICKS.map((n) => (
                  <span
                    key={n}
                    className="ruler-tick-y"
                    style={{ '--pos': (7 - n) / 7 }}
                  >
                    {n}
                  </span>
                ))}
                {draftCursor.active && (
                  <span
                    className="ruler-cursor-y"
                    style={{ top: `${(draftCursor.ny * 100).toFixed(2)}%` }}
                  />
                )}
              </div>
              <RulerSubticksY edge="left" />
            </div>

            {/* Inner Calibrated 12×7 Cutting Mat Frame */}
            <div
              ref={frameRef}
              className="meridian-ruler-frame"
              onPointerMove={handleFramePointerMove}
              onPointerLeave={handleFramePointerLeave}
            >
              {/* Vertical Architectural Cutting Mat Stamp */}
              <div className="cutting-mat-stamp" aria-hidden="true">
                <span>DUC TRUNG · ARCHIVE</span>
                <span>PORTFOLIO EDITION · 2026</span>
              </div>

              {/* Clean 12×7 + 4×4 Subdivided Architectural Cutting Mat Layer */}
              <svg
                className="hero-cutting-mat-layer"
                viewBox="0 0 1200 700"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                {X_SUBTICKS.slice(1, -1).map((i) =>
                  i % 4 === 0 ? null : (
                    <line
                      key={`vx-${i}`}
                      x1={i * 25}
                      y1="0"
                      x2={i * 25}
                      y2="700"
                      stroke="var(--ink)"
                      strokeWidth="0.6"
                      opacity="0.06"
                      vectorEffect="non-scaling-stroke"
                    />
                  ),
                )}
                {Y_SUBTICKS.slice(1, -1).map((i) =>
                  i % 4 === 0 ? null : (
                    <line
                      key={`hy-${i}`}
                      x1="0"
                      y1={i * 25}
                      x2="1200"
                      y2={i * 25}
                      stroke="var(--ink)"
                      strokeWidth="0.6"
                      opacity="0.06"
                      vectorEffect="non-scaling-stroke"
                    />
                  ),
                )}

                {X_TICKS.slice(1, -1).map((n) => (
                  <line
                    key={`mx-${n}`}
                    x1={n * 100}
                    y1="0"
                    x2={n * 100}
                    y2="700"
                    stroke="var(--ink)"
                    strokeWidth="0.9"
                    opacity="0.18"
                    vectorEffect="non-scaling-stroke"
                  />
                ))}
                {Y_TICKS.slice(1, -1).map((n) => (
                  <line
                    key={`my-${n}`}
                    x1="0"
                    y1={n * 100}
                    x2="1200"
                    y2={n * 100}
                    stroke="var(--ink)"
                    strokeWidth="0.9"
                    opacity="0.18"
                    vectorEffect="non-scaling-stroke"
                  />
                ))}
              </svg>

              {/* #1 Live Drafting Crosshair Guides */}
              {draftCursor.active && (
                <div className="drafting-guides" aria-hidden="true">
                  <div
                    className="drafting-guide-x"
                    style={{ left: `${(draftCursor.nx * 100).toFixed(2)}%` }}
                  />
                  <div
                    className="drafting-guide-y"
                    style={{ top: `${(draftCursor.ny * 100).toFixed(2)}%` }}
                  />
                  <div
                    className="drafting-reticle"
                    style={{
                      left: `${(draftCursor.nx * 100).toFixed(2)}%`,
                      top: `${(draftCursor.ny * 100).toFixed(2)}%`,
                    }}
                  />
                </div>
              )}

              {/* Top Spec Bar Inside Chart */}
              <div className="meridian-chart-bar">
                <span className="eyebrow">
                  <span className="eyebrow-dot" />
                  {t(UI_COPY.poster.heroMetaLeft, lang)}
                </span>

                <div className="poster-meta-right">
                  <span className="status-pill">
                    <span className="status-square" />
                    {t(profile.availability.label, lang)}
                  </span>
                </div>
              </div>

              {/* Asymmetric Celestial Grid: Space Grotesk Identity + Interactive 3D Meridian Globe */}
              <div className="meridian-stage-grid">
                <div className="meridian-copy-col">
                  <span className="eyebrow" style={{ color: 'var(--accent)' }}>
                    {t(profile.syntheticTitle, lang)}
                  </span>

                  <h1 className="meridian-display-title">
                    {t(UI_COPY.poster.heroLine1, lang)}
                    <br />
                    {t(UI_COPY.poster.heroLine2, lang)}
                  </h1>

                  {/* Interactive 4-Pillar Focus Pills */}
                  <div className="poster-numerals-row" role="group" aria-label="4 Core Disciplines">
                    {profile.disciplines.map((d, idx) => {
                      const isActive = idx === activePillarIdx;
                      return (
                        <button
                          key={d.num}
                          type="button"
                          aria-pressed={isActive}
                          className={`poster-num-chip ${isActive ? 'is-active' : ''}`}
                          onClick={() => handleSelectPillar(idx)}
                        >
                          <em>{d.num}</em> {t(d.label, lang)}
                        </button>
                      );
                    })}
                  </div>

                  <div className="meridian-cta-row">
                    <button type="button" className="btn btn--primary" onClick={onOpenCv}>
                      {t(UI_COPY.poster.openCvBtn, lang)}
                      <ArrowUpRight size={15} />
                    </button>

                    {profile.cvAvailable && (
                      <a href={profile.cvPath} download className="btn btn--outline">
                        {t(UI_COPY.cv.downloadPdf, lang)}
                        <Download size={14} />
                      </a>
                    )}

                    <a href="#work" className="btn btn--ghost">
                      {t(UI_COPY.poster.viewWorksBtn, lang)}
                      <ArrowDown size={14} />
                    </a>
                  </div>
                </div>

                <div className="meridian-globe-col">
                  <div
                    className={`meridian-globe-wrap ${isDraggingGlobe ? 'is-dragging' : ''}`}
                    onPointerDown={handleGlobePointerDown}
                    onPointerMove={handleGlobePointerMove}
                    onPointerUp={handleGlobePointerUp}
                    onPointerCancel={handleGlobePointerUp}
                  >
                    <MeridianGlobe
                      tiltDeg={globeAngles.tilt}
                      yawDeg={globeAngles.yaw}
                      highlightLat={activeOrbit.lat}
                    />
                  </div>
                  <span className="globe-hint mono">
                    {lang === 'en'
                      ? 'DRAG GLOBE TO ROTATE · SELECT 01–04'
                      : 'KÉO ĐỊA CẦU ĐỂ XOAY · CHỌN 01–04'}
                  </span>
                </div>
              </div>

              {/* Bottom Architectural Telemetry Bar */}
              <div className="meridian-chart-foot">
                <span className="eyebrow">
                  <span className="eyebrow-dot" />
                  {profile.celestialCode}
                </span>
                <span className="mono telemetry-readout">
                  <span className="telemetry-xy">
                    X: {coordX} · Y: {coordY} ·{' '}
                  </span>
                  YAW: {yawText}
                </span>
              </div>
            </div>

            {/* Right Vertical Ruler (7..0 + Quarter Ticks) */}
            <div className="ruler-axis-y-wrap ruler-axis-y-wrap--right" aria-hidden="true">
              <RulerSubticksY edge="right" />
              <div className="ruler-axis-y ruler-axis-y--right">
                {Y_TICKS.map((n) => (
                  <span
                    key={n}
                    className="ruler-tick-y"
                    style={{ '--pos': (7 - n) / 7 }}
                  >
                    {n}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Horizontal Ruler (0..12 + Quarter Ticks) */}
          <div className="meridian-ruler-band-x" aria-hidden="true">
            <span />
            <div className="ruler-axis-x-wrap">
              <RulerSubticksX edge="bottom" />
              <div className="ruler-axis-x">
                {X_TICKS.map((n) => (
                  <span
                    key={n}
                    className={`ruler-tick-x ${n % 2 === 1 ? 'ruler-tick-x--odd' : ''}`}
                    style={{ '--pos': n / 12 }}
                  >
                    {n}
                  </span>
                ))}
              </div>
            </div>
            <span />
          </div>
        </div>
      </div>
    </section>
  );
}
