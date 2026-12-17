import { useState } from 'react';
import MeridianGlobe from './MeridianGlobe';

/**
 * ProjectPlate renders either a user-supplied screenshot (`coverImage`)
 * or a deterministic architectural vector SVG plate that adapts cleanly
 * across Warm Cream, Klein Chalk, and Dark Matte surfaces.
 */
export default function ProjectPlate({
  plateType = 'swiss-studio',
  coverImage = null,
  alt = '',
  code = '01',
  plateLabel = '',
  plateSub = '',
}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (coverImage && !imgFailed) {
    return (
      <img
        src={coverImage}
        alt={alt}
        className="project-plate-img"
        loading="lazy"
        onError={() => setImgFailed(true)}
      />
    );
  }

  if (plateType === 'meridian-globe') {
    return (
      <div className="plate-meridian-wrap" aria-label={alt || 'Meridian Celestial System Plate'}>
        <div className="plate-meridian-frame">
          <MeridianGlobe compact className="plate-meridian-svg" />
          <div className="plate-meridian-caption">
            <span className="plate-meridian-title">{plateLabel || 'Meridian.'}</span>
            <span className="plate-meridian-code">{plateSub || `SYSTEM // ${code}`}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 800 500"
      width="100%"
      height="100%"
      role="img"
      aria-label={alt || `Architectural vector plate ${plateType}`}
      style={{ display: 'block', background: 'var(--surface-base)' }}
    >
      {/* Subtle 40px master square grid */}
      <defs>
        <pattern id={`grid-${plateType}-${code}`} width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--rule)" strokeWidth="0.8" />
        </pattern>
      </defs>
      <rect width="800" height="500" fill="var(--surface-base)" />
      <rect width="800" height="500" fill={`url(#grid-${plateType}-${code})`} />

      {plateType === 'wasm-ide' && (
        <g>
          {/* 3-pane Chroma Technical Bento IDE Diagram */}
          <rect x="40" y="40" width="720" height="420" fill="var(--surface-elevated)" stroke="var(--ink)" strokeWidth="1.4" />
          {/* Header bar */}
          <line x1="40" y1="84" x2="760" y2="84" stroke="var(--rule-strong)" strokeWidth="1.2" />
          <circle cx="64" cy="62" r="5" fill="var(--accent)" />
          <text
            x="82"
            y="67"
            fill="var(--ink)"
            fontFamily="var(--font-mono)"
            fontSize="13"
            fontWeight="700"
            letterSpacing="1.5"
          >
            {plateLabel || 'CHROMA_PY'}
          </text>
          <text
            x="738"
            y="66"
            textAnchor="end"
            fill="var(--ink-muted)"
            fontFamily="var(--font-mono)"
            fontSize="11"
            letterSpacing="1.2"
          >
            {plateSub || 'CPYTHON 3.12 WASM // 344 TESTS'}
          </text>

          {/* Left Pane: Curriculum Exercise List */}
          <line x1="220" y1="84" x2="220" y2="460" stroke="var(--rule-strong)" strokeWidth="1.2" />
          <rect x="56" y="104" width="148" height="28" fill="var(--ink)" />
          <text x="130" y="122" textAnchor="middle" fill="var(--ink-inverse)" fontFamily="var(--font-mono)" fontSize="11" letterSpacing="1">
            59 TASKS · PYTHON
          </text>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i}>
              <rect
                x="56"
                y={148 + i * 44}
                width="148"
                height="32"
                fill={i === 1 ? 'var(--surface-alt)' : 'none'}
                stroke="var(--rule-strong)"
                strokeWidth="1"
              />
              <circle cx="72" cy={164 + i * 44} r="4" fill={i < 3 ? 'var(--accent)' : 'var(--rule-strong)'} />
              <line x1="88" y1={164 + i * 44} x2="188" y2={164 + i * 44} stroke="var(--ink-muted)" strokeWidth="1.5" />
            </g>
          ))}

          {/* Center Pane: Code Lines */}
          <line x1="520" y1="84" x2="520" y2="460" stroke="var(--rule-strong)" strokeWidth="1.2" />
          <text x="242" y="122" fill="var(--accent-secondary)" fontFamily="var(--font-mono)" fontSize="12" fontWeight="700">
            def solve(n: int) -&gt; int:
          </text>
          {[
            { w: 170, indent: 264, color: 'var(--ink)' },
            { w: 196, indent: 264, color: 'var(--ink-muted)' },
            { w: 128, indent: 286, color: 'var(--accent)' },
            { w: 152, indent: 286, color: 'var(--ink)' },
            { w: 96, indent: 264, color: 'var(--ink-muted)' },
            { w: 184, indent: 264, color: 'var(--ink)' },
            { w: 140, indent: 264, color: 'var(--accent-secondary)' },
          ].map((ln, idx) => (
            <g key={idx}>
              <text x="238" y={158 + idx * 36} fill="var(--rule-strong)" fontFamily="var(--font-mono)" fontSize="10">
                {String(idx + 2).padStart(2, '0')}
              </text>
              <line
                x1={ln.indent}
                y1={154 + idx * 36}
                x2={ln.indent + ln.w}
                y2={154 + idx * 36}
                stroke={ln.color}
                strokeWidth="3"
              />
            </g>
          ))}

          {/* Right Pane: Test Runner Output */}
          <rect x="540" y="104" width="200" height="36" fill="var(--accent)" />
          <text x="556" y="127" fill="var(--ink-inverse)" fontFamily="var(--font-mono)" fontSize="12" fontWeight="700" letterSpacing="1">
            [▶] RUN · 6/6 PASS
          </text>
          {[0, 1, 2, 3, 4].map((tIdx) => (
            <g key={tIdx}>
              <rect x="540" y={160 + tIdx * 52} width="200" height="38" fill="var(--surface-base)" stroke="var(--rule-strong)" strokeWidth="1" />
              <rect x="552" y={173 + tIdx * 52} width="12" height="12" fill="var(--accent-secondary)" />
              <text x="574" y={183 + tIdx * 52} fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="11">
                CASE 0{tIdx + 1} // OK
              </text>
            </g>
          ))}
        </g>
      )}

      {plateType === 'sketchbook-terrain' && (
        <g>
          {/* Open Sketchbook 480m World + Color Shrine Topographic Rings */}
          <rect x="40" y="40" width="720" height="420" fill="var(--surface-elevated)" stroke="var(--ink)" strokeWidth="1.2" />
          <line x1="40" y1="250" x2="760" y2="250" stroke="var(--rule)" strokeWidth="1" />
          <line x1="525" y1="40" x2="525" y2="460" stroke="var(--rule)" strokeWidth="1" />

          {/* Concentric Contour Rings around Shrine */}
          {[172, 138, 106, 74].map((r, i) => (
            <circle
              key={r}
              cx="525"
              cy="250"
              r={r}
              fill="none"
              stroke={i === 2 ? 'var(--accent)' : 'var(--rule-strong)'}
              strokeDasharray={i % 2 === 1 ? '4 6' : undefined}
              strokeWidth={i === 2 ? 2 : 1.1}
            />
          ))}

          {/* Radiating Sketchbook Cross-Hatch Compass Ticks */}
          {Array.from({ length: 12 }, (_, i) => {
            const ang = (i * Math.PI) / 6;
            const x1 = 525 + Math.cos(ang) * 44;
            const y1 = 250 + Math.sin(ang) * 44;
            const x2 = 525 + Math.cos(ang) * 172;
            const y2 = 250 + Math.sin(ang) * 172;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--rule)" strokeWidth="0.9" />;
          })}

          {/* Color Shrine Focal Core */}
          <circle cx="525" cy="250" r="42" fill="var(--surface-base)" stroke="var(--ink)" strokeWidth="1.6" />
          <circle cx="525" cy="250" r="22" fill="var(--accent)" />
          <circle cx="525" cy="250" r="6" fill="var(--ink-inverse)" />

          {/* 4 Town Markers at Quadrants */}
          {[
            [426, 151, 'T1'],
            [624, 151, 'T2'],
            [426, 349, 'T3'],
            [624, 349, 'T4'],
          ].map(([cx, cy, label]) => (
            <g key={label}>
              <rect x={cx - 10} y={cy - 10} width="20" height="20" fill="var(--surface-base)" stroke="var(--ink)" strokeWidth="1.2" />
              <text x={cx} y={cy + 4} textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="9" fontWeight="700">
                {label}
              </text>
            </g>
          ))}

          <text x="68" y="106" fill="var(--ink)" fontFamily="var(--font-display)" fontSize="34" fontWeight="700" letterSpacing="-1">
            {plateLabel || 'BRUSHWILD'}
          </text>
          <text x="68" y="138" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="11" letterSpacing="1.2">
            {plateSub || 'UNITY 6 URP // 480M WORLD'}
          </text>
          <text x="68" y="426" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="12" letterSpacing="1.2">
            12 COLOR SHRINES · 4 TOWNS
          </text>
        </g>
      )}

      {plateType === 'ticket-matrix' && (
        <g>
          {/* Perforated Architectural Ticket Silhouette + QR/HMAC Matrix */}
          <rect x="64" y="88" width="672" height="324" fill="var(--surface-elevated)" stroke="var(--ink)" strokeWidth="1.5" />
          {/* Tear-off Dashed Line */}
          <line x1="472" y1="88" x2="472" y2="412" stroke="var(--ink)" strokeDasharray="6 6" strokeWidth="1.4" />
          <circle cx="472" cy="88" r="14" fill="var(--surface-base)" stroke="var(--ink)" strokeWidth="1.5" />
          <circle cx="472" cy="412" r="14" fill="var(--surface-base)" stroke="var(--ink)" strokeWidth="1.5" />

          {/* Left Section */}
          <rect x="96" y="122" width="128" height="24" fill="var(--accent)" />
          <text x="108" y="138" fill="var(--ink-inverse)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="700" letterSpacing="1.2">
            E-TICKET // QR
          </text>
          <text x="96" y="214" fill="var(--ink)" fontFamily="var(--font-display)" fontSize="54" fontWeight="700" letterSpacing="-2">
            {plateLabel || 'GAME ON'}
          </text>
          <line x1="96" y1="246" x2="436" y2="246" stroke="var(--rule-strong)" strokeWidth="1" />
          <text x="96" y="284" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="13" letterSpacing="1.4">
            {plateSub || 'PAYOS VIETQR // HMAC-SHA256'}
          </text>
          <text x="96" y="366" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="12" letterSpacing="1">
            3D VOXEL STAGES · TICKET &amp; CHECK-IN
          </text>

          {/* Right Stub: 6x6 Deterministic QR Matrix */}
          <rect x="524" y="142" width="160" height="160" fill="var(--surface-base)" stroke="var(--ink)" strokeWidth="1.2" />
          {[0, 1, 2, 3, 4, 5].map((r) =>
            [0, 1, 2, 3, 4, 5].map((c) => {
              const filled =
                (r < 2 && c < 2) ||
                (r < 2 && c > 3) ||
                (r > 3 && c < 2) ||
                (r + c) % 2 === 0 ||
                (r === 3 && c === 4);
              if (!filled) return null;
              const isAccent = r === 2 && c === 2;
              return (
                <rect
                  key={`${r}-${c}`}
                  x={538 + c * 22}
                  y={156 + r * 22}
                  width="18"
                  height="18"
                  fill={isAccent ? 'var(--accent)' : 'var(--ink)'}
                />
              );
            }),
          )}
          <text x="604" y="352" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="12" fontWeight="700" letterSpacing="1.5">
            VALIDATED PASS
          </text>
        </g>
      )}

      {plateType === 'editorial-stamp' && (
        <g>
          {/* Minimalist Stationery Print Frame + Indigo Stamp Accents */}
          <rect x="88" y="56" width="624" height="388" fill="var(--surface-elevated)" stroke="var(--ink)" strokeWidth="1.4" />
          {/* Inner Postage Border */}
          <rect x="108" y="76" width="584" height="348" fill="none" stroke="var(--rule-strong)" strokeDasharray="4 6" strokeWidth="1.2" />

          {/* Studio Print Card Center */}
          <rect x="148" y="116" width="236" height="268" fill="var(--surface-alt)" stroke="var(--ink)" strokeWidth="1.4" />
          <rect x="180" y="148" width="172" height="172" fill="var(--accent-secondary)" />
          <circle cx="266" cy="234" r="46" fill="var(--surface-elevated)" />
          <rect x="252" y="220" width="28" height="28" fill="var(--accent)" />
          <text x="180" y="358" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="11" letterSpacing="1.4">
            EDITION // #10066C
          </text>

          {/* Editorial Typography Right */}
          <rect x="424" y="128" width="184" height="24" fill="var(--accent)" />
          <text x="516" y="144" textAnchor="middle" fill="var(--ink-inverse)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="700" letterSpacing="1">
            EDITION · 24 PLATES
          </text>
          <text x="424" y="216" fill="var(--ink)" fontFamily="var(--font-display)" fontSize="48" fontWeight="700" letterSpacing="-1.5">
            {plateLabel || 'MỰC GIẤY'}
          </text>
          <text x="424" y="252" fill="var(--ink-muted)" fontFamily="var(--font-mono)" fontSize="13" letterSpacing="1.3">
            {plateSub || 'DJANGO 6.1 MTV // HTMX'}
          </text>

          {/* Coupon Ticket Box */}
          <rect x="424" y="308" width="232" height="58" fill="var(--surface-base)" stroke="var(--ink)" strokeDasharray="5 4" strokeWidth="1.2" />
          <text x="540" y="342" textAnchor="middle" fill="var(--ink)" fontFamily="var(--font-mono)" fontSize="14" fontWeight="700" letterSpacing="2">
            GRID · SLIDE CART
          </text>
        </g>
      )}

      {plateType === 'swiss-studio' && (
        <g>
          {/* Cutting Mat outer ruler */}
          <rect x="32" y="32" width="736" height="436" fill="none" stroke="var(--rule-strong)" strokeWidth="1.2" />
          {/* Vermilion Swiss Supergraphic quarter arc */}
          <path d="M 400 32 A 368 368 0 0 0 768 400 L 768 256 A 224 224 0 0 1 544 32 Z" fill="var(--accent)" />
          {/* Left Typographic Grid Block */}
          <line x1="32" y1="250" x2="768" y2="250" stroke="var(--rule-strong)" strokeWidth="1" />
          <line x1="400" y1="32" x2="400" y2="468" stroke="var(--rule-strong)" strokeWidth="1" />
          <rect x="64" y="64" width="12" height="12" fill="var(--ink)" />
          <text
            x="64"
            y="148"
            fill="var(--ink)"
            fontFamily="var(--font-display)"
            fontSize="54"
            fontWeight="700"
            letterSpacing="-2"
          >
            {plateLabel || 'GRID'}
          </text>
          <text
            x="64"
            y="206"
            fill="var(--ink)"
            fontFamily="var(--font-display)"
            fontSize="54"
            fontWeight="700"
            letterSpacing="-2"
          >
            STUDIO
          </text>
          <text
            x="64"
            y="436"
            fill="var(--ink-muted)"
            fontFamily="var(--font-mono)"
            fontSize="13"
            letterSpacing="1.5"
          >
            {plateSub || '5120 × 2880 // MASTER SQUARE SNAP'}
          </text>
        </g>
      )}

      {plateType === 'klein-grid' && (
        <g>
          {/* Modular 4-column Swiss frame */}
          <rect x="40" y="40" width="720" height="420" fill="var(--surface-elevated)" stroke="var(--rule-strong)" strokeWidth="1.2" />
          <line x1="220" y1="40" x2="220" y2="460" stroke="var(--rule)" strokeWidth="1" />
          <line x1="400" y1="40" x2="400" y2="460" stroke="var(--rule)" strokeWidth="1" />
          <line x1="580" y1="40" x2="580" y2="460" stroke="var(--rule)" strokeWidth="1" />
          <line x1="40" y1="180" x2="760" y2="180" stroke="var(--rule-strong)" strokeWidth="1" />
          {/* Klein Blue geometric proportions */}
          <rect x="40" y="40" width="180" height="140" fill="var(--accent-secondary)" />
          <rect x="400" y="180" width="180" height="280" fill="var(--ink)" />
          <rect x="580" y="320" width="180" height="140" fill="var(--accent)" />
          <circle cx="310" cy="320" r="64" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
          <circle cx="310" cy="320" r="8" fill="var(--accent)" />
          <text
            x="244"
            y="122"
            fill="var(--ink)"
            fontFamily="var(--font-display)"
            fontSize="36"
            fontWeight="700"
            letterSpacing="-1"
          >
            {plateLabel || 'UNIGRID 02'}
          </text>
          {plateSub && (
            <text
              x="244"
              y="152"
              fill="var(--ink-muted)"
              fontFamily="var(--font-mono)"
              fontSize="12"
              letterSpacing="1.2"
            >
              {plateSub}
            </text>
          )}
        </g>
      )}

      {plateType === 'bento-console' && (
        <g>
          {/* Dieter Rams / Field Console Bento Modules */}
          <rect x="48" y="48" width="440" height="248" fill="var(--surface-elevated)" stroke="var(--ink)" strokeWidth="1.4" />
          <rect x="504" y="48" width="248" height="248" fill="var(--ink)" />
          <rect x="48" y="312" width="220" height="140" fill="var(--accent)" />
          <rect x="284" y="312" width="468" height="140" fill="var(--surface-elevated)" stroke="var(--rule-strong)" strokeWidth="1.2" />
          {/* Speaker dot matrix inside console */}
          {[0, 1, 2, 3, 4, 5].map((row) =>
            [0, 1, 2, 3, 4, 5].map((col) => (
              <circle
                key={`${row}-${col}`}
                cx={552 + col * 30}
                cy={96 + row * 30}
                r={row + col === 5 ? 6 : 3.5}
                fill={row + col === 5 ? 'var(--accent)' : 'var(--surface-base)'}
                opacity={0.85}
              />
            )),
          )}
          <line x1="80" y1="168" x2="456" y2="168" stroke="var(--rule-strong)" strokeWidth="1" />
          <circle cx="110" cy="112" r="24" fill="none" stroke="var(--accent)" strokeWidth="2" />
          <circle cx="110" cy="112" r="6" fill="var(--ink)" />
          <text
            x="316"
            y="388"
            fill="var(--ink)"
            fontFamily="var(--font-mono)"
            fontSize="16"
            letterSpacing="2"
          >
            {plateSub || 'MODULAR WORKBENCH // 03'}
          </text>
        </g>
      )}

      {plateType === 'din-modular' && (
        <g>
          {/* DIN 476 A-Series Recursive Subdivision */}
          <rect x="60" y="40" width="680" height="420" fill="var(--surface-elevated)" stroke="var(--ink)" strokeWidth="1.4" />
          <line x1="400" y1="40" x2="400" y2="460" stroke="var(--ink)" strokeWidth="1.2" />
          <line x1="400" y1="250" x2="740" y2="250" stroke="var(--ink)" strokeWidth="1.2" />
          <line x1="570" y1="250" x2="570" y2="460" stroke="var(--ink)" strokeWidth="1.2" />
          <line x1="570" y1="355" x2="740" y2="355" stroke="var(--ink)" strokeWidth="1.2" />
          <rect x="401" y="41" width="338" height="208" fill="var(--surface-alt)" />
          <rect x="571" y="251" width="168" height="103" fill="var(--accent-secondary)" />
          <rect x="571" y="356" width="84" height="103" fill="var(--accent)" />
          <text
            x="88"
            y="108"
            fill="var(--ink)"
            fontFamily="var(--font-display)"
            fontSize="44"
            fontWeight="700"
            letterSpacing="-1.5"
          >
            {plateLabel || 'DIN 476'}
          </text>
          <text
            x="88"
            y="142"
            fill="var(--ink-muted)"
            fontFamily="var(--font-mono)"
            fontSize="13"
            letterSpacing="1"
          >
            {plateSub || '1 : √2 RATIO SYSTEM'}
          </text>
        </g>
      )}

      {plateType === 'horology-dial' && (
        <g>
          {/* Swiss Horology Precision Dial */}
          <rect x="40" y="40" width="720" height="420" fill="none" stroke="var(--rule-strong)" strokeWidth="1.2" />
          <line x1="40" y1="250" x2="760" y2="250" stroke="var(--rule)" strokeWidth="1" />
          <line x1="460" y1="40" x2="460" y2="460" stroke="var(--rule)" strokeWidth="1" />
          <circle cx="460" cy="250" r="168" fill="var(--surface-elevated)" stroke="var(--ink)" strokeWidth="1.5" />
          <circle cx="460" cy="250" r="132" fill="none" stroke="var(--rule-strong)" strokeDasharray="3 6" strokeWidth="1.2" />
          <circle cx="460" cy="250" r="68" fill="var(--surface-alt)" stroke="var(--ink)" strokeWidth="1.2" />
          {/* Precision Indicator Needle */}
          <line x1="460" y1="250" x2="578" y2="132" stroke="var(--accent)" strokeWidth="3" />
          <circle cx="460" cy="250" r="10" fill="var(--ink)" />
          <circle cx="460" cy="250" r="4" fill="var(--accent)" />
          <text
            x="72"
            y="104"
            fill="var(--ink)"
            fontFamily="var(--font-display)"
            fontSize="36"
            fontWeight="700"
            letterSpacing="-1"
          >
            {plateLabel || 'HOROLOGY'}
          </text>
          <text
            x="72"
            y="136"
            fill="var(--ink-muted)"
            fontFamily="var(--font-mono)"
            fontSize="12"
            letterSpacing="1.3"
          >
            {plateSub || `INDIE EDITION // ${code}`}
          </text>
        </g>
      )}

      {/* Corner Spec Marker */}
      <rect x="748" y="16" width="36" height="20" fill="var(--ink)" />
      <text
        x="766"
        y="30"
        textAnchor="middle"
        fill="var(--ink-inverse)"
        fontFamily="var(--font-mono)"
        fontSize="10"
        fontWeight="600"
      >
        {code}
      </text>
    </svg>
  );
}
