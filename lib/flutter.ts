/**
 * Flutter of a two-degree-of-freedom typical section (plunge h/b and pitch α).
 *
 * Aerodynamics are unsteady thin-airfoil theory, with R. T. Jones' two-lag
 * approximation of Wagner's function for the wake. Time is scaled by the
 * uncoupled pitch frequency ωα and speed is the reduced velocity
 * U* = U / (b ωα).
 */

export type Section = {
  /** Mass ratio m / (π ρ b²). */
  mu: number;
  /** Centre of mass offset aft of the elastic axis, in semi-chords. */
  xAlpha: number;
  /** Radius of gyration about the elastic axis, squared, in semi-chords. */
  rAlpha2: number;
  /** Elastic axis position aft of mid-chord, in semi-chords. */
  a: number;
  /** Uncoupled frequency ratio ωh / ωα. */
  sigma: number;
};

export type Complex = { re: number; im: number };

/** Fraction of critical damping in each uncoupled structural mode. */
const ZETA = 0.01;

// Wagner's function: φ(s) ≈ 1 − A1 e^(−B1 s) − A2 e^(−B2 s).
const A1 = 0.165;
const A2 = 0.335;
const B1 = 0.0455;
const B2 = 0.3;

const massMatrix = ({ mu, xAlpha, rAlpha2, a }: Section) => {
  const coupling = xAlpha - a / mu;
  return [1 + 1 / mu, coupling, rAlpha2 + (1 / 8 + a * a) / mu] as const;
};

// Polynomials are coefficient arrays, highest power first.
const multiply = (p: number[], q: number[]) => {
  const out = new Array<number>(p.length + q.length - 1).fill(0);
  p.forEach((x, i) => q.forEach((y, j) => (out[i + j] += x * y)));
  return out;
};

const add = (p: number[], q: number[]) => {
  const n = Math.max(p.length, q.length);
  return Array.from(
    { length: n },
    (_, i) => (p[i - n + p.length] ?? 0) + (q[i - n + q.length] ?? 0)
  );
};

/** Sixth-order characteristic polynomial of the aeroelastic system. */
export function characteristicPolynomial(section: Section, u: number) {
  const { mu, rAlpha2, a, sigma } = section;
  const [m11, m12, m22] = massMatrix(section);
  // Structure plus apparent-mass aerodynamics.
  const s11 = [m11, 2 * ZETA * sigma, sigma * sigma];
  const s12 = [m12, u / mu, 0];
  const s21 = [m12, 0, 0];
  const s22 = [m22, (u * (0.5 - a)) / mu + 2 * ZETA * rAlpha2, rAlpha2];
  // Circulatory lift is the rank-one term v·rᵀ scaled by Theodorsen's N/D.
  const v1 = (2 * u) / mu;
  const v2 = (-2 * u * (a + 0.5)) / mu;
  const r1 = [1, 0];
  const r2 = [0.5 - a, u];
  const lagD = multiply([1, B1 * u], [1, B2 * u]);
  const lagN = add(
    lagD.map((c) => (1 - A1 - A2) * c),
    add([A1 * B1 * u, A1 * B1 * B2 * u * u], [A2 * B2 * u, A2 * B1 * B2 * u * u])
  );

  const structural = add(
    multiply(s11, s22),
    multiply(s12, s21).map((c) => -c)
  );
  const circulatory = add(
    multiply(
      r1,
      add(
        s22.map((c) => c * v1),
        s12.map((c) => -c * v2)
      )
    ),
    multiply(
      r2,
      add(
        s11.map((c) => c * v2),
        s21.map((c) => -c * v1)
      )
    )
  );
  return add(multiply(lagD, structural), multiply(lagN, circulatory));
}

/** All roots of a polynomial (Durand–Kerner iteration). */
export function roots(coefficients: number[]): Complex[] {
  const monic = coefficients.map((c) => c / coefficients[0]);
  const degree = monic.length - 1;
  const z: Complex[] = Array.from({ length: degree }, (_, k) => {
    const angle = (2 * Math.PI * k) / degree + 0.4;
    return { re: Math.cos(angle), im: Math.sin(angle) };
  });

  for (let iteration = 0; iteration < 300; iteration++) {
    let change = 0;
    for (let i = 0; i < degree; i++) {
      let pr = 1;
      let pi = 0;
      for (let k = 1; k <= degree; k++) {
        [pr, pi] = [
          pr * z[i].re - pi * z[i].im + monic[k],
          pr * z[i].im + pi * z[i].re,
        ];
      }
      let qr = 1;
      let qi = 0;
      for (let j = 0; j < degree; j++) {
        if (j === i) continue;
        const dr = z[i].re - z[j].re;
        const di = z[i].im - z[j].im;
        [qr, qi] = [qr * dr - qi * di, qr * di + qi * dr];
      }
      const m = qr * qr + qi * qi || 1e-30;
      const stepRe = (pr * qr + pi * qi) / m;
      const stepIm = (pi * qr - pr * qi) / m;
      z[i] = { re: z[i].re - stepRe, im: z[i].im - stepIm };
      change = Math.max(change, Math.hypot(stepRe, stepIm));
    }
    if (change < 1e-12) break;
  }
  return z;
}

export type Stability = "stable" | "flutter" | "divergence";

export function analyse(section: Section, u: number) {
  const all = roots(characteristicPolynomial(section, u));
  const unstable = all.filter((r) => r.re > 1e-6);
  const status: Stability = unstable.some((r) => Math.abs(r.im) > 1e-4)
    ? "flutter"
    : unstable.length
      ? "divergence"
      : "stable";
  return { roots: all, status };
}

/** Lowest reduced velocity at which an oscillatory mode grows, if any. */
export function flutterSpeed(section: Section, uMax = 6): number | null {
  const step = 0.05;
  for (let i = 1; i * step <= uMax; i++) {
    if (analyse(section, i * step).status !== "flutter") continue;
    let low = (i - 1) * step;
    let high = i * step;
    for (let k = 0; k < 25; k++) {
      const mid = (low + high) / 2;
      if (analyse(section, mid).status === "flutter") high = mid;
      else low = mid;
    }
    return high;
  }
  return null;
}

/** Static divergence speed; infinite if the elastic axis is ahead of c/4. */
export function divergenceSpeed({ mu, rAlpha2, a }: Section) {
  return a > -0.5 ? Math.sqrt((mu * rAlpha2) / (2 * (a + 0.5))) : Infinity;
}

/** [h/b, α, d(h/b)/dτ, dα/dτ, wake lag 1, wake lag 2] */
export type State = [number, number, number, number, number, number];

/** Advances the free response by dt using fourth-order Runge–Kutta. */
export function step(
  section: Section,
  u: number,
  state: State,
  dt: number
): State {
  const { mu, rAlpha2, a, sigma } = section;
  const [m11, m12, m22] = massMatrix(section);
  const det = m11 * m22 - m12 * m12;
  const derivative = ([h, alpha, hd, ad, z1, z2]: State): State => {
    const downwash = hd + u * alpha + (0.5 - a) * ad;
    const effective =
      (1 - A1 - A2) * downwash + u * (A1 * B1 * z1 + A2 * B2 * z2);
    const f0 =
      -(sigma * sigma * h) -
      2 * ZETA * sigma * hd -
      (u * ad) / mu -
      (2 * u * effective) / mu;
    const f1 =
      -(rAlpha2 * alpha) -
      2 * ZETA * rAlpha2 * ad -
      (u * (0.5 - a) * ad) / mu +
      (2 * u * (a + 0.5) * effective) / mu;
    return [
      hd,
      ad,
      (m22 * f0 - m12 * f1) / det,
      (m11 * f1 - m12 * f0) / det,
      downwash - B1 * u * z1,
      downwash - B2 * u * z2,
    ];
  };
  const offset = (k: State, scale: number) =>
    state.map((v, i) => v + k[i] * scale) as State;
  const k1 = derivative(state);
  const k2 = derivative(offset(k1, dt / 2));
  const k3 = derivative(offset(k2, dt / 2));
  const k4 = derivative(offset(k3, dt));
  return state.map(
    (v, i) => v + (dt / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i])
  ) as State;
}
