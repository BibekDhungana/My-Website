import assert from "node:assert/strict";
import { test } from "node:test";
import {
  analyse,
  divergenceSpeed,
  flutterSpeed,
  step,
  type Section,
  type State,
} from "./flutter.ts";

const section: Section = {
  mu: 20,
  xAlpha: 0.1,
  rAlpha2: 0.25,
  a: -0.2,
  sigma: 0.4,
};

test("in still air only structural damping acts on the modes", () => {
  const oscillatory = analyse(section, 0).roots.filter(
    (r) => Math.abs(r.im) > 0.1
  );
  assert.equal(oscillatory.length, 4);
  for (const { re, im } of oscillatory) {
    const ratio = -re / Math.hypot(re, im);
    assert.ok(ratio > 0.005 && ratio < 0.02, `${ratio}`);
  }
});

test("flutter speed separates decaying from growing response", () => {
  const speed = flutterSpeed(section)!;
  assert.ok(speed > 1 && speed < divergenceSpeed(section), `${speed}`);

  // Time marching is independent of the characteristic polynomial.
  const amplitude = (u: number) => {
    let state: State = [0, 0.05, 0, 0, 0, 0];
    let peak = 0;
    for (let i = 0; i < 20000; i++) {
      state = step(section, u, state, 0.05);
      if (i > 18000) peak = Math.max(peak, Math.abs(state[1]));
    }
    return peak;
  };
  assert.ok(amplitude(speed * 0.9) < 0.01);
  assert.ok(amplitude(speed * 1.1) > 0.5);
});

test("low speeds are damped, including near frequency coalescence", () => {
  for (const xAlpha of [0.1, 0.2, 0.3]) {
    assert.equal(analyse({ ...section, xAlpha }, 0.3).status, "stable");
  }
  // Without structural damping this case has a weakly growing "hump" mode.
  const close = { ...section, xAlpha: 0.04, sigma: 1.05 };
  assert.equal(analyse(close, 0.2).status, "stable");
});

test("moving the centre of mass aft lowers the flutter speed", () => {
  const aft = flutterSpeed({ ...section, xAlpha: 0.2 })!;
  assert.ok(aft < flutterSpeed(section)!);
});

test("a static root crosses zero at the analytic divergence speed", () => {
  // Centre of mass on the elastic axis keeps this case free of flutter first.
  const balanced = { ...section, xAlpha: -0.1, a: 0.2, sigma: 1.2 };
  const speed = divergenceSpeed(balanced);
  const hasStaticGrowth = (u: number) =>
    analyse(balanced, u).roots.some(
      (r) => r.re > 1e-7 && Math.abs(r.im) < 1e-5
    );
  assert.equal(hasStaticGrowth(speed * 0.99), false);
  assert.equal(hasStaticGrowth(speed * 1.01), true);
});
