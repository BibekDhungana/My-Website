"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play, Zap } from "lucide-react";
import {
  analyse,
  divergenceSpeed,
  flutterSpeed,
  step,
  type Section,
  type State,
} from "@/lib/flutter";

const FIXED = { a: -0.2, rAlpha2: 0.25 };
const U_MAX = 4;
const KICK: State = [0, 0.06, 0, 0, 0, 0];

const STATUS = {
  stable: { label: "Stable: disturbances die out", colour: "text-accent" },
  flutter: { label: "Flutter: oscillation grows", colour: "text-signal" },
  divergence: { label: "Divergence: the wing twists off", colour: "text-signal" },
};

const Slider = ({
  label,
  value,
  min,
  max,
  step: increment,
  onChange,
}: {
  label: React.ReactNode;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}) => (
  <label className="block">
    <span className="mb-1 flex justify-between text-sm">
      <span className="text-muted">{label}</span>
      <span className="font-mono">{value}</span>
    </span>
    <input
      type="range"
      className="w-full"
      value={value}
      min={min}
      max={max}
      step={increment}
      onChange={(event) => onChange(Number(event.target.value))}
    />
  </label>
);

type Branch = { u: number; re: number; im: number }[];

/** Follows the two structural modes as airspeed increases. */
function trackModes(section: Section): [Branch, Branch] {
  const branches: [Branch, Branch] = [[], []];
  let previous = [
    { re: 0, im: section.sigma },
    { re: 0, im: 1 },
  ];
  for (let i = 1; i <= 80; i++) {
    const u = (U_MAX * i) / 80;
    const candidates = analyse(section, u).roots.filter((r) => r.im > -1e-6);
    previous = previous.map((last, mode) => {
      const distance = (r: { re: number; im: number }) =>
        Math.hypot(r.re - last.re, r.im - last.im);
      const [best] = candidates.sort((a, b) => distance(a) - distance(b));
      if (!best) return last;
      candidates.shift();
      branches[mode].push({ u, ...best });
      return best;
    });
  }
  return branches;
}

const ModePlot = ({
  branches,
  value,
  title,
  speed,
  marker,
}: {
  branches: [Branch, Branch];
  value: "re" | "im";
  title: string;
  speed: number;
  marker: number | null;
}) => {
  const width = 320;
  const height = 150;
  const values = branches.flat().map((p) => p[value]);
  const low = value === "re" ? Math.max(-0.6, Math.min(...values)) : 0;
  const high =
    value === "re"
      ? Math.max(0.2, Math.min(0.6, Math.max(...values)))
      : Math.max(1.2, ...values);
  const x = (u: number) => 32 + (u / U_MAX) * (width - 40);
  const y = (v: number) =>
    8 + ((high - Math.max(low, Math.min(high, v))) / (high - low)) * (height - 28);

  return (
    <figure className="min-w-0">
      <figcaption className="mb-1 text-sm text-muted">{title}</figcaption>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`${title} against reduced airspeed for the two modes`}
        className="w-full font-mono text-[9px]"
      >
        {[low, ...(value === "re" ? [0] : []), high].map((tick) => (
          <g key={tick}>
            <line x1="32" x2={width - 8} y1={y(tick)} y2={y(tick)} className="stroke-line" />
            <text x="27" y={y(tick) + 3} textAnchor="end" className="fill-muted">
              {Number(tick.toFixed(1))}
            </text>
          </g>
        ))}
        {[0, 1, 2, 3, 4].map((u) => (
          <text key={u} x={x(u)} y={height - 6} textAnchor="middle" className="fill-muted">
            {u}
          </text>
        ))}
        {branches.map((branch, mode) => (
          <polyline
            key={mode}
            // Leave strongly damped points off the plot instead of flattening them.
            points={branch
              .filter((p) => p[value] >= low && p[value] <= high)
              .map((p) => `${x(p.u)},${y(p[value])}`)
              .join(" ")}
            fill="none"
            strokeWidth="2"
            className={mode === 0 ? "stroke-accent" : "stroke-fg/60"}
          />
        ))}
        {marker !== null && marker <= U_MAX && (
          <line x1={x(marker)} x2={x(marker)} y1="8" y2={height - 20} strokeDasharray="3 3" className="stroke-signal" />
        )}
        <line x1={x(speed)} x2={x(speed)} y1="8" y2={height - 20} strokeWidth="1.5" className="stroke-fg" />
      </svg>
    </figure>
  );
};

const FlutterLab = () => {
  const [speed, setSpeed] = useState(1.5);
  const [xAlpha, setXAlpha] = useState(0.1);
  const [sigma, setSigma] = useState(0.4);
  const [mu, setMu] = useState(20);
  const [playing, setPlaying] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<State>(KICK);
  const historyRef = useRef<[number, number][]>([]);

  const section = useMemo(
    () => ({ ...FIXED, xAlpha, sigma, mu }),
    [xAlpha, sigma, mu]
  );
  const flutterAt = useMemo(() => flutterSpeed(section, U_MAX), [section]);
  const divergesAt = divergenceSpeed(section);
  const branches = useMemo(() => trackModes(section), [section]);
  const status = STATUS[analyse(section, speed).status];

  useEffect(() => {
    // Motion is opt-in for people who ask their system to reduce it.
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const frame = requestAnimationFrame(() => setPlaying(!query.matches));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    let frame = 0;
    let last = 0;
    let visible = true;

    const advance = (tau: number) => {
      const dt = 0.05;
      for (let t = 0; t < tau; t += dt) {
        stateRef.current = step(section, speed, stateRef.current, dt);
        const [h, alpha] = stateRef.current;
        const size = Math.max(Math.abs(h), Math.abs(alpha));
        // Restart once the motion leaves the linear range or has died away.
        const settled =
          size < 0.002 &&
          Math.hypot(stateRef.current[2], stateRef.current[3]) < 0.002;
        if (size > 0.6 || settled) {
          stateRef.current = KICK;
        }
      }
      historyRef.current.push([stateRef.current[0], stateRef.current[1]]);
      if (historyRef.current.length > 240) historyRef.current.shift();
    };

    const draw = () => {
      const { width, height } = canvas;
      const unit = height / 100;
      context.clearRect(0, 0, width, height);
      const [h, alpha] = stateRef.current;

      // Airflow direction.
      context.strokeStyle = "rgba(98, 204, 255, 0.25)";
      context.lineWidth = unit * 0.5;
      context.setLineDash([unit * 4, unit * 5]);
      context.lineDashOffset = -performance.now() * 0.02 * speed * unit * 0.3;
      for (const row of [12, 26, 40, 54]) {
        context.beginPath();
        context.moveTo(0, row * unit);
        context.lineTo(width, row * unit);
        context.stroke();
      }
      context.setLineDash([]);

      // Section: semi-chord b, pitching about the elastic axis.
      const b = Math.min(width * 0.22, unit * 36);
      context.save();
      context.translate(width / 2 + FIXED.a * b, 33 * unit + h * b * 0.6);
      context.rotate(alpha);
      context.beginPath();
      const lead = -(1 + FIXED.a) * b;
      const chord = 2 * b;
      const thickness = (s: number) =>
        0.6 * (0.2969 * Math.sqrt(s) - 0.126 * s - 0.3516 * s * s +
          0.2843 * s ** 3 - 0.1036 * s ** 4) * chord;
      // Cosine spacing keeps the leading edge round.
      const stations = Array.from(
        { length: 41 },
        (_, i) => (1 - Math.cos((Math.PI * i) / 40)) / 2
      );
      for (const s of stations) {
        context.lineTo(lead + s * chord, -thickness(s));
      }
      for (const s of stations.reverse()) {
        context.lineTo(lead + s * chord, thickness(s));
      }
      context.closePath();
      context.fillStyle = "#13203a";
      context.fill();
      context.strokeStyle = "#62ccff";
      context.lineWidth = unit * 0.8;
      context.stroke();
      context.fillStyle = "#eaf0fa";
      context.beginPath();
      context.arc(0, 0, unit * 1.3, 0, 2 * Math.PI);
      context.fill();
      context.fillStyle = "#ffbe55";
      context.beginPath();
      context.arc(xAlpha * b, 0, unit * 1.3, 0, 2 * Math.PI);
      context.fill();
      context.restore();

      // Time history of pitch and plunge.
      const trace = (index: 0 | 1, colour: string) => {
        context.strokeStyle = colour;
        context.lineWidth = unit * 0.6;
        context.beginPath();
        historyRef.current.forEach((sample, i) => {
          const px = (i / 239) * width;
          const py = 82 * unit + Math.max(-1, Math.min(1, sample[index] / 0.6)) * 16 * unit;
          if (i) context.lineTo(px, py);
          else context.moveTo(px, py);
        });
        context.stroke();
      };
      context.strokeStyle = "#213252";
      context.lineWidth = unit * 0.3;
      context.beginPath();
      context.moveTo(0, 82 * unit);
      context.lineTo(width, 82 * unit);
      context.stroke();
      trace(0, "#eaf0fa99");
      trace(1, "#62ccff");
    };

    const tick = (now: number) => {
      advance(Math.min(now - (last || now), 50) * 0.008);
      last = now;
      draw();
      frame = requestAnimationFrame(tick);
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.clientWidth * ratio;
      canvas.height = canvas.clientHeight * ratio;
      draw();
    });
    resize.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      last = 0;
      if (playing && visible) frame = requestAnimationFrame(tick);
    });
    visibility.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
    };
  }, [section, speed, xAlpha, playing]);

  return (
    <div className="card overflow-hidden">
      <div className="grid lg:grid-cols-[1fr_20rem]">
        <div className="relative min-w-0 bg-ink">
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={`Animated airfoil section pitching and plunging. ${status.label}.`}
            className="block aspect-[4/3] h-full w-full sm:aspect-[16/10]"
          />
          <p className="absolute top-3 left-3 flex gap-3 font-mono text-xs text-muted">
            <span>● elastic axis</span>
            <span className="text-signal">● centre of mass</span>
          </p>
          <p className="absolute bottom-3 left-3 flex gap-3 font-mono text-xs text-muted">
            <span className="text-accent">— pitch α</span>
            <span>— plunge h/b</span>
          </p>
          <div className="absolute right-3 bottom-3 flex gap-2">
            <button
              type="button"
              className="btn bg-surface !p-2"
              onClick={() => {
                stateRef.current = KICK;
                historyRef.current = [];
                setPlaying(true);
              }}
              aria-label="Disturb the section again"
            >
              <Zap className="h-4 w-4" aria-hidden />
            </button>
            <button
              type="button"
              className="btn bg-surface !p-2"
              onClick={() => setPlaying(!playing)}
              aria-label={playing ? "Pause animation" : "Play animation"}
            >
              {playing ? (
                <Pause className="h-4 w-4" aria-hidden />
              ) : (
                <Play className="h-4 w-4" aria-hidden />
              )}
            </button>
          </div>
        </div>

        <div className="space-y-5 border-t border-line p-5 lg:border-t-0 lg:border-l">
          <p role="status" className={`font-semibold ${status.colour}`}>
            {status.label}
          </p>
          <Slider label="Airspeed U*" value={speed} min={0} max={U_MAX} step={0.05} onChange={setSpeed} />
          <Slider
            label={<>Centre of mass offset x<sub>α</sub></>}
            value={xAlpha}
            min={-0.05}
            max={0.3}
            step={0.01}
            onChange={setXAlpha}
          />
          <Slider
            label={<>Frequency ratio ω<sub>h</sub>/ω<sub>α</sub></>}
            value={sigma}
            min={0.2}
            max={1.4}
            step={0.05}
            onChange={setSigma}
          />
          <Slider label="Mass ratio μ" value={mu} min={5} max={80} step={1} onChange={setMu} />
          <dl className="grid grid-cols-2 gap-3 border-t border-line pt-4 font-mono">
            <div>
              <dt className="text-xs text-muted">Flutter speed</dt>
              <dd className="text-xl text-signal">
                {flutterAt === null ? `> ${U_MAX}` : flutterAt.toFixed(2)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Divergence speed</dt>
              <dd className="text-xl">{divergesAt.toFixed(2)}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="grid gap-6 border-t border-line p-5 md:grid-cols-2">
        <ModePlot branches={branches} value="re" title="Growth rate (V–g)" speed={speed} marker={flutterAt} />
        <ModePlot branches={branches} value="im" title="Frequency ω/ωα (V–f)" speed={speed} marker={flutterAt} />
      </div>
      <p className="border-t border-line px-5 py-4 text-sm text-muted">
        Two-degree-of-freedom typical section with Theodorsen aerodynamics
        (R. T. Jones’ approximation of Wagner’s function), elastic axis at a ={" "}
        {FIXED.a}, r<sub>α</sub>² = {FIXED.rAlpha2} and 1% structural damping. A
        linear teaching model, not a design tool.
      </p>
    </div>
  );
};

export default FlutterLab;
