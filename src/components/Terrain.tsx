import { useEffect, useRef, useState } from "react";
import { Mountain, AudioLines, Orbit } from "lucide-react";
const modes = ["Terrain", "Signal", "Orbit"];
// A plotter-style landscape. Each scanline occludes the more distant ridges.
function plot(canvas: HTMLCanvasElement, mode: number) {
  const g = canvas.getContext("2d")!;
  const dark = document.documentElement.dataset.theme === "dark";
  const ink = dark ? "#f7f5eb" : "#171715",
    paper = dark ? "#151514" : "#f8f7f2",
    red = "#ff5024";
  const scale = 2;
  canvas.width = 760 * scale;
  canvas.height = 580 * scale;
  g.scale(scale, scale);
  let seed = 621;
  const rand = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const { sin, cos, exp, abs, PI } = Math;
  function line(x: number, y: number, a: number, b: number, w = 0.8, c = ink) {
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(a, b);
    g.lineWidth = w;
    g.strokeStyle = c;
    g.stroke();
  }
  function disc(x: number, y: number, r: number, c: string) {
    g.beginPath();
    g.arc(x, y, r, 0, 2 * PI);
    g.fillStyle = c;
    g.fill();
  }
  for (let i = 0; i < 57; i++)
    for (let j = 0; j < 40; j++) {
      g.globalAlpha = 0.23;
      disc(44 + 12 * i, 46 + 12 * j, 0.7, ink);
    }
  g.globalAlpha = 1;
  for (const x of [44, 716])
    for (const y of [46, 514]) {
      line(x - 6, y, x + 6, y, 1);
      line(x, y - 6, x, y + 6, 1);
    }
  const sunX = 452,
    sunY = 218,
    r = 166;
  disc(sunX, sunY, r, red);
  for (let i = 0; i < 32000; i++) {
    const a = rand() * 2 * PI,
      h = Math.sqrt(rand()) * r;
    g.globalAlpha = rand() * 0.38;
    g.fillStyle = rand() > 0.45 ? "#fff6dd" : "#8f2909";
    g.fillRect(
      sunX + cos(a) * h,
      sunY + sin(a) * h,
      rand() * 1.6,
      rand() * 1.6,
    );
  }
  g.globalAlpha = 1;
  const wave = (x: number, z: number) =>
    sin(x / 24 + z) * 7 +
    sin(x / 13 - z * 2) * 3 +
    sin(x / 6.5 + z * 4) * 1.6 +
    sin(x / 3 - z) * 0.8;
  if (mode === 0) {
    for (let i = 0; i < 148; i++) {
      const v = i / 147;
      const path = new Path2D();
      const peak = (x: number, center: number, w: number) =>
        exp(-(((x - center) / w) ** 2));
      const noise = (x: number) =>
        wave(x + v * 64, v * 4) + sin(x / 51 + v * 6) * 12;
      const row: number[] = [];
      for (let x = 0; x <= 760; x++) {
        const h =
          peak(x, 399 + 92 * sin(v * 5 - 1.4), 76 + 28 * v) *
            195 *
            peak(v, 0.33, 0.21) +
          peak(x, 194 + 84 * v, 74) * 114 * peak(v, 0.25, 0.23) +
          peak(x, 585 - 28 * v, 83) * 129 * peak(v, 0.47, 0.27) +
          peak(x, 350 - 180 * v, 146) * 85 * peak(v, 0.71, 0.24) +
          peak(x, 404 + 135 * v, 132) * 75 * peak(v, 0.84, 0.16);
        const y =
          348 +
          170 * v -
          h +
          noise(x) * (0.45 + Math.min(1, h / 100)) +
          24 * sin(x / 79 + v * 9) +
          rand() * 1.3;
        row.push(y);
        path.lineTo(x, y);
      }
      path.lineTo(760, 580);
      path.lineTo(0, 580);
      path.closePath();
      g.fillStyle = paper;
      g.fill(path);
      g.lineWidth = i % 6 === 0 ? 1.85 : 1.17;
      g.strokeStyle = ink;
      g.stroke(path);
      for (let x = 0; x < 760; x += 2) {
        const shade = Math.max(
          0,
          Math.min(1, 0.4 + (row[x + 1] - row[x]) * 0.29),
        );
        if (rand() < shade) {
          g.fillStyle = ink;
          g.fillRect(x, row[x] - rand() * 1.55, 1.4, rand() * 4.3);
        }
      }
    }
    // Feather the print at its boundaries with a stippled lower edge.
    g.globalCompositeOperation = "destination-out";
    for (let x = 0; x < 760; x++) {
      const edge =
        513 +
        10 * sin(x / 53) +
        rand() * 10 -
        87 * (Math.abs(x - 380) / 380) ** 5;
      g.fillStyle = ink;
      g.fillRect(x, edge, 1, 580 - edge);
      for (let j = 0; j < 75; j++) {
        g.globalAlpha = rand() * 0.95;
        g.fillRect(x, edge - 65 * rand() ** 3, 1, rand() * 5);
      }
      g.globalAlpha = 1;
    }
    g.globalCompositeOperation = "source-over";
    const fade = g.createLinearGradient(0, 0, 760, 0);
    for (const [p, c] of [
      [0, 0],
      [0.115, 1],
      [0.86, 1],
      [1, 0],
    ])
      fade.addColorStop(p, "rgba(0,0,0," + c + ")");
    g.globalCompositeOperation = "destination-in";
    g.fillStyle = fade;
    g.fillRect(0, 0, 760, 580);
    g.globalCompositeOperation = "source-over";
    for (let j = 0; j < 11; j++) {
      const x = 112 + rand() * 176,
        y = 121 + rand() * 71 + (258 - x) * 0.23,
        s = 0.35 + rand() * 0.74;
      g.save();
      g.translate(x, y);
      g.rotate((rand() - 0.5) * 0.85);
      g.scale(s, s);
      g.fillStyle = ink;
      g.fill(
        new Path2D("M-12 -5 Q-3 -4 0 0 Q4 -5 12 -5 Q4 -3 0 3 Q-3 -2 -12 -5"),
      );
      g.restore();
    }
  } else {
    for (let j = 0; j < 100; j++) {
      const path = new Path2D();
      for (let i = 0; i <= 720; i++) {
        const t = i / 720,
          v = j / 100,
          a = t * PI * 2;
        const d = 172 + 52 * sin(a * 3 + v * 4) + v * 30;
        const x =
          mode === 1 ? 60 + t * 640 : 373 + d * cos(a) + 50 * sin(v * 5);
        const y =
          mode === 1
            ? 280 +
              130 * v +
              sin(16 * t + v * 5) * 113 * sin(t * PI) ** 2 +
              42 * sin(37 * t + v * 2)
            : 289 + d * sin(a) * 0.8 + 46 * cos(v * 5);
        path.lineTo(x, y);
      }
      g.strokeStyle = ink;
      g.lineWidth = 1.1;
      g.stroke(path);
    }
  }
  for (const x of [44, 716]) {
    line(x - 6, 514, x + 6, 514, 1);
    line(x, 508, x, 520, 1);
  }
}
export default function Terrain() {
  const [mode, set] = useState(0),
    ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const draw = () => plot(ref.current!, mode);
    draw();
    const ob = new MutationObserver(draw);
    ob.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => ob.disconnect();
  }, [mode]);
  return (
    <figure className="print">
      <canvas
        width="760"
        height="580"
        ref={ref}
        aria-label={"Generative ink drawing: " + modes[mode]}
      />
      <figcaption>
        <span>Generative study</span>
        <div role="group" aria-label="Choose artwork">
          {[Mountain, AudioLines, Orbit].map((Icon, i) => (
            <button
              type="button"
              key={i}
              title={modes[i]}
              aria-label={modes[i]}
              aria-pressed={mode === i}
              onClick={() => set(i)}
            >
              <Icon size={18} strokeWidth={1.65} />
            </button>
          ))}
        </div>
      </figcaption>
    </figure>
  );
}
