import { useMemo } from 'react';

const DEG = Math.PI / 180;

/**
 * Projects a 3D spherical point (lat, lon in degrees) onto 2D SVG coordinates
 * with Euler tilt + roll matching the Meridian celestial wireframe aesthetic.
 */
function projectSpherePoint(latDeg, lonDeg, cx, cy, r, tiltDeg, rollDeg, yawDeg) {
  const lat = latDeg * DEG;
  const lon = (lonDeg + yawDeg) * DEG;
  const tilt = tiltDeg * DEG;
  const roll = rollDeg * DEG;

  const cosLat = Math.cos(lat);
  const x0 = cosLat * Math.sin(lon);
  const y0 = Math.sin(lat);
  const z0 = cosLat * Math.cos(lon);

  const y1 = y0 * Math.cos(tilt) - z0 * Math.sin(tilt);
  const z1 = y0 * Math.sin(tilt) + z0 * Math.cos(tilt);
  const x1 = x0;

  const xr = x1 * Math.cos(roll) - y1 * Math.sin(roll);
  const yr = x1 * Math.sin(roll) + y1 * Math.cos(roll);

  return {
    x: cx + xr * r,
    y: cy - yr * r,
    z: z1,
  };
}

function buildHemispherePaths(samples) {
  const frontSegs = [];
  const backSegs = [];
  let curFront = [];
  let curBack = [];

  for (const pt of samples) {
    const coords = `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    if (pt.z >= 0) {
      if (curBack.length > 1) {
        backSegs.push(`M${curBack.join('L')}`);
      }
      curBack = [];
      curFront.push(coords);
    } else {
      if (curFront.length > 1) {
        frontSegs.push(`M${curFront.join('L')}`);
      }
      curFront = [];
      curBack.push(coords);
    }
  }
  if (curFront.length > 1) frontSegs.push(`M${curFront.join('L')}`);
  if (curBack.length > 1) backSegs.push(`M${curBack.join('L')}`);

  return {
    front: frontSegs.join(' '),
    back: backSegs.join(' '),
  };
}

export default function MeridianGlobe({
  tiltDeg = 35,
  yawDeg = -16,
  highlightLat = 15,
  compact = false,
  className = '',
}) {
  const geometry = useMemo(() => {
    const cx = 320;
    const cy = 320;
    const r = 246;
    const rollDeg = -13;

    const frontParallels = [];
    const backParallels = [];
    const frontMeridians = [];
    const backMeridians = [];
    let highlightFront = '';

    for (let lat = -75; lat <= 75; lat += 15) {
      const pts = [];
      for (let lon = 0; lon <= 360; lon += 5) {
        pts.push(projectSpherePoint(lat, lon, cx, cy, r, tiltDeg, rollDeg, yawDeg));
      }
      const { front, back } = buildHemispherePaths(pts);
      if (lat === highlightLat) {
        if (front) highlightFront = front;
        if (back) backParallels.push(back);
      } else {
        if (front) frontParallels.push(front);
        if (back) backParallels.push(back);
      }
    }

    for (let lon = 0; lon < 360; lon += 15) {
      const pts = [];
      for (let lat = -90; lat <= 90; lat += 5) {
        pts.push(projectSpherePoint(lat, lon, cx, cy, r, tiltDeg, rollDeg, yawDeg));
      }
      const { front, back } = buildHemispherePaths(pts);
      if (front) frontMeridians.push(front);
      if (back) backMeridians.push(back);
    }

    return {
      cx,
      cy,
      r,
      frontParallels: frontParallels.join(' '),
      backParallels: backParallels.join(' '),
      frontMeridians: frontMeridians.join(' '),
      backMeridians: backMeridians.join(' '),
      highlightFront,
    };
  }, [tiltDeg, yawDeg, highlightLat]);

  return (
    <svg
      viewBox="0 0 640 640"
      className={`meridian-globe-svg ${className}`}
      role="img"
      aria-label="Interactive 3D Meridian Wireframe Globe"
    >
      <line x1="20" y1="320" x2="620" y2="320" stroke="var(--rule)" strokeWidth="0.9" />
      <line x1="320" y1="20" x2="320" y2="620" stroke="var(--rule)" strokeWidth="0.9" />

      <circle
        cx={geometry.cx}
        cy={geometry.cy}
        r={geometry.r + 18}
        fill="none"
        stroke="var(--ink-muted)"
        strokeWidth="0.9"
        strokeDasharray="2 5"
        opacity="0.55"
      />

      <circle
        cx={geometry.cx}
        cy={geometry.cy}
        r={geometry.r}
        fill="none"
        stroke="var(--ink)"
        strokeWidth="1.2"
        opacity="0.72"
      />

      <path
        d={geometry.backParallels}
        fill="none"
        stroke="var(--ink)"
        strokeWidth="0.75"
        opacity="0.20"
      />
      <path
        d={geometry.backMeridians}
        fill="none"
        stroke="var(--ink)"
        strokeWidth="0.75"
        opacity="0.20"
      />

      <path
        d={geometry.frontParallels}
        fill="none"
        stroke="var(--ink)"
        strokeWidth="0.9"
        opacity="0.56"
      />
      <path
        d={geometry.frontMeridians}
        fill="none"
        stroke="var(--ink)"
        strokeWidth="0.9"
        opacity="0.56"
      />

      {geometry.highlightFront && (
        <path
          d={geometry.highlightFront}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      )}

      {!compact && (
        <g
          fill="var(--ink-soft)"
          fontFamily="var(--font-mono)"
          fontSize="11"
          fontWeight="500"
          letterSpacing="0.06em"
        >
          <text x="320" y="34" textAnchor="middle">
            000° N
          </text>
          <text x="614" y="324" textAnchor="end">
            090° E
          </text>
          <text x="320" y="614" textAnchor="middle">
            180° S
          </text>
          <text x="26" y="324" textAnchor="start">
            270° W
          </text>
        </g>
      )}
    </svg>
  );
}
