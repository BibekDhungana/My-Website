import assert from "node:assert/strict";
import { test } from "node:test";
import { liftCoefficient, streamline, surface, velocityAt, rotate } from "./aero.ts";

const flat = { alpha: (5 * Math.PI) / 180, thickness: 0, camber: 0 };
const cambered = { alpha: 0, thickness: 0.1, camber: 0.08 };

test("flat plate lift matches thin-airfoil theory, 2π sin α", () => {
  const expected = 2 * Math.PI * Math.sin(flat.alpha);
  assert.ok(Math.abs(liftCoefficient(flat) - expected) < 1e-3);
});

test("symmetric section has no lift at zero incidence; camber adds lift", () => {
  const symmetric = { alpha: 0, thickness: 0.1, camber: 0 };
  assert.ok(Math.abs(liftCoefficient(symmetric)) < 1e-9);
  assert.ok(liftCoefficient(cambered) > 0.4);
});

test("integrated surface pressure reproduces the Kutta–Joukowski lift", () => {
  const foil = { alpha: 0.1, thickness: 0.1, camber: 0.05 };
  const { upper, lower } = surface(foil, 2000);
  const loop = [...upper, ...lower];
  // Force = -∮ Cp n ds, projected perpendicular to the free stream.
  let fx = 0;
  let fy = 0;
  loop.forEach((point, i) => {
    const next = loop[(i + 1) % loop.length];
    const cp = (point.cp + next.cp) / 2;
    fx -= cp * (next.z[1] - point.z[1]);
    fy += cp * (next.z[0] - point.z[0]);
  });
  const xs = loop.map((p) => p.z[0]);
  const chord = Math.max(...xs) - Math.min(...xs);
  const lift = rotate([fx, fy], -foil.alpha)[1] / chord;
  assert.ok(Math.abs(lift - liftCoefficient(foil)) < 0.02, `${lift}`);
});

test("flow is undisturbed far away and undefined inside the airfoil", () => {
  const [u, v] = velocityAt([200, 150], cambered)!;
  assert.ok(Math.abs(u - 1) < 0.01 && Math.abs(v) < 0.01);
  assert.equal(velocityAt([0, 0.05], cambered), null);
});

test("streamlines pass around the airfoil without entering it", () => {
  const foil = { alpha: 0.15, thickness: 0.1, camber: 0.05 };
  for (let y = -2; y <= 2; y += 0.25) {
    const { points } = streamline([-4.5, y + 0.01], foil);
    assert.ok(points.at(-1)![0] > 2.5, `seed y=${y} stopped early`);
  }
});
