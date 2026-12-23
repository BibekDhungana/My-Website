/**
 * Two-dimensional potential flow past a Joukowski airfoil.
 *
 * The airfoil is the image of a circle under z = ζ + 1/ζ, with circulation set
 * by the Kutta condition. Inviscid and incompressible: it predicts neither drag
 * nor stall. Lengths are in units of the mapping constant and the free-stream
 * speed is 1.
 */

export type Vec = [number, number];

export type Airfoil = {
  /** Angle of attack in radians. */
  alpha: number;
  /** Leftward shift of the circle centre; controls thickness. */
  thickness: number;
  /** Upward shift of the circle centre; controls camber. */
  camber: number;
};

const mul = ([a, b]: Vec, [c, d]: Vec): Vec => [a * c - b * d, a * d + b * c];

const div = ([a, b]: Vec, [c, d]: Vec): Vec => {
  const m = c * c + d * d;
  return [(a * c + b * d) / m, (b * c - a * d) / m];
};

const sqrt = ([a, b]: Vec): Vec => {
  const r = Math.hypot(a, b);
  const im = Math.sqrt(Math.max(0, (r - a) / 2));
  return [Math.sqrt(Math.max(0, (r + a) / 2)), b < 0 ? -im : im];
};

export const rotate = ([x, y]: Vec, angle: number): Vec =>
  mul([x, y], [Math.cos(angle), Math.sin(angle)]);

export function circle({ alpha, thickness, camber }: Airfoil) {
  const radius = Math.hypot(1 + thickness, camber);
  const beta = Math.asin(camber / radius);
  const gamma = 4 * Math.PI * radius * Math.sin(alpha + beta);
  return { centre: [-thickness, camber] as Vec, radius, beta, gamma };
}

/** Velocity in the airfoil frame at the point that maps from ζ. */
function velocityFromZeta(zeta: Vec, foil: Airfoil): Vec {
  const { centre, radius, gamma } = circle(foil);
  const d: Vec = [zeta[0] - centre[0], zeta[1] - centre[1]];
  const cos = Math.cos(foil.alpha);
  const sin = Math.sin(foil.alpha);
  const doublet = div([radius * radius * cos, radius * radius * sin], mul(d, d));
  const vortex = div([0, gamma / (2 * Math.PI)], d);
  const dW: Vec = [cos - doublet[0] + vortex[0], -sin - doublet[1] + vortex[1]];
  const inverseSquare = div([1, 0], mul(zeta, zeta));
  const dz: Vec = [1 - inverseSquare[0], -inverseSquare[1]];
  if (Math.hypot(dz[0], dz[1]) < 1e-6) return [0, 0];
  const [u, minusV] = div(dW, dz);
  return [u, -minusV];
}

/** Velocity at z in the airfoil frame, or null if z is inside the airfoil. */
export function velocityAt(z: Vec, foil: Airfoil): Vec | null {
  const { centre, radius } = circle(foil);
  const root = sqrt([z[0] * z[0] - z[1] * z[1] - 4, 2 * z[0] * z[1]]);
  const a: Vec = [(z[0] + root[0]) / 2, (z[1] + root[1]) / 2];
  const b: Vec = [(z[0] - root[0]) / 2, (z[1] - root[1]) / 2];
  const da = Math.hypot(a[0] - centre[0], a[1] - centre[1]);
  const db = Math.hypot(b[0] - centre[0], b[1] - centre[1]);
  // Only one of the two inverse images lies outside the generating circle.
  if (Math.max(da, db) <= radius) return null;
  return velocityFromZeta(da > db ? a : b, foil);
}

export type SurfacePoint = { z: Vec; cp: number };

/** Surface points and pressure coefficient, each side ordered around the foil. */
export function surface(foil: Airfoil, samples = 80) {
  const { centre, radius, beta } = circle(foil);
  const side = (from: number, to: number): SurfacePoint[] =>
    Array.from({ length: samples }, (_, i) => {
      // Half-step offset avoids the singular map exactly at the trailing edge.
      const theta = from + ((to - from) * (i + 0.5)) / samples;
      const zeta: Vec = [
        centre[0] + radius * Math.cos(theta),
        centre[1] + radius * Math.sin(theta),
      ];
      const inverse = div([1, 0], zeta);
      const [u, v] = velocityFromZeta(zeta, foil);
      return {
        z: [zeta[0] + inverse[0], zeta[1] + inverse[1]],
        cp: 1 - (u * u + v * v),
      };
    });
  return {
    upper: side(-beta, Math.PI + beta),
    lower: side(Math.PI + beta, 2 * Math.PI - beta),
  };
}

export function liftCoefficient(foil: Airfoil) {
  const { upper, lower } = surface(foil, 200);
  const xs = [...upper, ...lower].map((p) => p.z[0]);
  const chord = Math.max(...xs) - Math.min(...xs);
  return (2 * circle(foil).gamma) / chord;
}

export type Streamline = { points: Vec[]; speeds: number[] };

/**
 * Traces a streamline in the wind-tunnel frame (free stream along +x, airfoil
 * pitched). Points are equally spaced in time.
 */
export function streamline(
  start: Vec,
  foil: Airfoil,
  { dt = 0.05, maxSteps = 500, xMax = 4.5 } = {}
): Streamline {
  const velocity = (p: Vec): Vec | null => {
    const v = velocityAt(rotate(p, foil.alpha), foil);
    return v && rotate(v, -foil.alpha);
  };
  const points: Vec[] = [];
  const speeds: number[] = [];
  let p = start;
  for (let i = 0; i < maxSteps && p[0] <= xMax; i++) {
    const v = velocity(p);
    if (!v) break;
    points.push(p);
    speeds.push(Math.hypot(v[0], v[1]));
    const mid = velocity([p[0] + (v[0] * dt) / 2, p[1] + (v[1] * dt) / 2]);
    if (!mid) break;
    p = [p[0] + mid[0] * dt, p[1] + mid[1] * dt];
  }
  return { points, speeds };
}
