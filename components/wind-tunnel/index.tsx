"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import {
  liftCoefficient,
  rotate,
  streamline,
  surface,
  type Airfoil,
  type Vec,
} from "@/lib/aero";

const DEFAULTS = { angle: 6, thickness: 0.1, camber: 0.05 };
const HALF_HEIGHT = 2.3;

const motionQuery = "(prefers-reduced-motion: reduce)";

const usePrefersReducedMotion = () =>
  useSyncExternalStore(
    (notify) => {
      const query = window.matchMedia(motionQuery);
      query.addEventListener("change", notify);
      return () => query.removeEventListener("change", notify);
    },
    () => window.matchMedia(motionQuery).matches,
    () => false
  );

/** Colour by local speed: slow flow is dim and warm, fast flow bright cyan. */
const speedColour = (speed: number, alpha: number) => {
  const t = Math.max(0, Math.min(1, (speed - 0.6) / 0.8));
  const mix = (a: number, b: number) => Math.round(a + (b - a) * t);
  return `rgba(${mix(255, 98)}, ${mix(176, 222)}, ${mix(96, 255)}, ${alpha})`;
};

const Slider = ({
  label,
  value,
  display,
  ...input
}: {
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}) => (
  <label className="block">
    <span className="mb-1 flex justify-between text-sm">
      <span className="text-muted">{label}</span>
      <span className="font-mono">{display}</span>
    </span>
    <input
      type="range"
      className="w-full"
      value={value}
      min={input.min}
      max={input.max}
      step={input.step}
      onChange={(event) => input.onChange(Number(event.target.value))}
    />
  </label>
);

const PressureChart = ({ foil }: { foil: Airfoil }) => {
  const { upper, lower } = useMemo(() => surface(foil, 100), [foil]);
  const xs = [...upper, ...lower].map((p) => p.z[0]);
  const min = Math.min(...xs);
  const chord = Math.max(...xs) - min;
  const peak = Math.max(
    1.2,
    Math.ceil(Math.max(...[...upper, ...lower].map((p) => -p.cp)))
  );
  const width = 280;
  const height = 130;
  const x = (value: number) => 30 + ((value - min) / chord) * (width - 36);
  const y = (cp: number) => 8 + ((peak + cp) / (peak + 1)) * (height - 16);
  const path = (side: typeof upper) =>
    side
      .map(
        (p, i) =>
          `${i ? "L" : "M"}${x(p.z[0]).toFixed(1)} ${y(Math.min(1, p.cp)).toFixed(1)}`
      )
      .join("");

  return (
    <figure>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="Pressure coefficient along the upper and lower surfaces"
        className="w-full font-mono text-[9px]"
      >
        {[-peak, 0, 1].map((cp) => (
          <g key={cp}>
            <line x1="30" x2={width - 6} y1={y(cp)} y2={y(cp)} className="stroke-line" />
            <text x="24" y={y(cp) + 3} textAnchor="end" className="fill-muted">
              {cp}
            </text>
          </g>
        ))}
        <path d={path(upper)} fill="none" strokeWidth="1.8" className="stroke-accent" />
        <path d={path(lower)} fill="none" strokeWidth="1.8" className="stroke-signal" />
      </svg>
      <figcaption className="flex justify-between text-xs text-muted">
        <span>
          C<sub>p</sub> along the chord
        </span>
        <span>
          <span className="text-accent">upper</span> ·{" "}
          <span className="text-signal">lower</span>
        </span>
      </figcaption>
    </figure>
  );
};

const WindTunnel = () => {
  const [angle, setAngle] = useState(DEFAULTS.angle);
  const [thickness, setThickness] = useState(DEFAULTS.thickness);
  const [camber, setCamber] = useState(DEFAULTS.camber);
  const [playChoice, setPlayChoice] = useState<boolean | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const playing = playChoice ?? !reducedMotion;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timeRef = useRef(0);

  const foil = useMemo(
    () => ({ alpha: (angle * Math.PI) / 180, thickness, camber }),
    [angle, thickness, camber]
  );
  const cl = useMemo(() => liftCoefficient(foil), [foil]);
  const lines = useMemo(
    () =>
      Array.from({ length: 25 }, (_, i) =>
        streamline([-4.6, -2.64 + i * 0.22 + 0.01], foil, { xMax: 4.6 })
      ),
    [foil]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const background = document.createElement("canvas");
    let frame = 0;
    let last = 0;
    let visible = true;

    const toScreen = ([x, y]: Vec): Vec => {
      const scale = canvas.height / (2 * HALF_HEIGHT);
      return [canvas.width / 2 + x * scale, canvas.height / 2 - y * scale];
    };

    // Streamlines and airfoil only change with the inputs, so cache them.
    const paintBackground = () => {
      const bg = background.getContext("2d")!;
      background.width = canvas.width;
      background.height = canvas.height;
      bg.lineWidth = Math.max(1, canvas.height / 420);
      for (const { points, speeds } of lines) {
        for (let i = 3; i < points.length; i += 3) {
          bg.strokeStyle = speedColour(speeds[i], 0.28);
          bg.beginPath();
          bg.moveTo(...toScreen(points[i - 3]));
          bg.lineTo(...toScreen(points[i]));
          bg.stroke();
        }
      }

      const { upper, lower } = surface(foil, 80);
      const outline = [...upper, ...lower].map((p) => ({
        at: toScreen(rotate(p.z, -foil.alpha)),
        cp: p.cp,
      }));
      bg.beginPath();
      outline.forEach(({ at }, i) =>
        i ? bg.lineTo(...at) : bg.moveTo(...at)
      );
      bg.closePath();
      bg.fillStyle = "#13203a";
      bg.fill();
      bg.lineWidth = Math.max(2, canvas.height / 160);
      bg.lineCap = "round";
      outline.forEach((point, i) => {
        const next = outline[(i + 1) % outline.length];
        bg.strokeStyle = point.cp < 0 ? "#62ccff" : "#ffbe55";
        bg.beginPath();
        bg.moveTo(...point.at);
        bg.lineTo(...next.at);
        bg.stroke();
      });
    };

    const draw = () => {
      // The canvas has no size while its page is hidden during navigation.
      if (!background.width || !background.height) return;
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(background, 0, 0);
      context.lineWidth = Math.max(1.5, canvas.height / 220);
      context.lineCap = "round";
      lines.forEach(({ points, speeds }, line) => {
        const spacing = 36;
        // Offsetting each line avoids vertical ranks of tracers.
        const offset = (timeRef.current + line * 13) % spacing;
        for (let i = offset; i < points.length; i += spacing) {
          const head = Math.floor(i);
          if (head < 4) continue;
          context.strokeStyle = speedColour(speeds[head], 0.95);
          context.beginPath();
          context.moveTo(...toScreen(points[head - 4]));
          context.lineTo(...toScreen(points[head]));
          context.stroke();
        }
      });
    };

    const tick = (now: number) => {
      // One streamline sample is 0.05 time units.
      timeRef.current += Math.min(now - (last || now), 50) * 0.022;
      last = now;
      draw();
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (playing && visible) frame = requestAnimationFrame(tick);
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.clientWidth * ratio;
      canvas.height = canvas.clientHeight * ratio;
      paintBackground();
      draw();
    });
    resize.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    visibility.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
    };
  }, [foil, lines, playing]);

  return (
    <div className="card grid overflow-hidden lg:grid-cols-[1fr_20rem]">
      <div className="relative min-w-0 bg-ink">
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={`Streamlines around an airfoil at ${angle} degrees angle of attack, lift coefficient ${cl.toFixed(2)}`}
          className="block aspect-[4/3] h-full w-full sm:aspect-[16/10]"
        />
        <button
          type="button"
          onClick={() => setPlayChoice(!playing)}
          className="btn absolute right-3 bottom-3 bg-surface !p-2"
          aria-label={playing ? "Pause animation" : "Play animation"}
        >
          {playing ? (
            <Pause className="h-4 w-4" aria-hidden />
          ) : (
            <Play className="h-4 w-4" aria-hidden />
          )}
        </button>
        {Math.abs(angle) > 12 && (
          <p className="absolute inset-x-3 top-3 rounded-lg border border-signal/50 bg-ink/90 px-3 py-2 text-sm text-signal">
            A real section would likely be stalling here. Inviscid theory cannot
            predict that.
          </p>
        )}
      </div>

      <div className="space-y-5 border-t border-line p-5 lg:border-t-0 lg:border-l">
        <p className="flex items-baseline justify-between">
          <span className="text-muted">
            Lift coefficient C<sub>l</sub>
          </span>
          <output className="font-mono text-3xl font-semibold text-accent">
            {cl.toFixed(2)}
          </output>
        </p>
        <Slider
          label="Angle of attack"
          value={angle}
          display={`${angle}°`}
          min={-10}
          max={18}
          step={1}
          onChange={setAngle}
        />
        <Slider
          label="Thickness"
          value={thickness}
          display={`≈ ${Math.round(thickness * 130)}%`}
          min={0.02}
          max={0.18}
          step={0.01}
          onChange={setThickness}
        />
        <Slider
          label="Camber"
          value={camber}
          display={`≈ ${(camber * 50).toFixed(1)}%`}
          min={0}
          max={0.14}
          step={0.01}
          onChange={setCamber}
        />
        <PressureChart foil={foil} />
        <button
          type="button"
          onClick={() => {
            setAngle(DEFAULTS.angle);
            setThickness(DEFAULTS.thickness);
            setCamber(DEFAULTS.camber);
          }}
          className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden />
          Reset
        </button>
      </div>
    </div>
  );
};

export default WindTunnel;
