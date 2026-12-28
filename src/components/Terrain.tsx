import { useEffect, useRef } from "react";
export default function Terrain() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!,
      g = c.getContext("2d")!;
    let x = 0,
      y = 0,
      frame = 0;
    function draw() {
      const light = document.documentElement.dataset.theme === "light";
      const d = (Math.min(2, devicePixelRatio) * c.clientWidth) / 740;
      c.width = 740 * d;
      c.height = 540 * d;
      g.scale(d, d);
      const blue = light ? "#125be6" : "#287eff",
        cyan = light ? "#04729e" : "#5deaff";
      function line(
        a: number,
        b: number,
        h: number,
        k: number,
        color: string,
        opacity: number,
      ) {
        g.strokeStyle = color;
        g.globalAlpha = opacity;
        g.beginPath();
        g.moveTo(a, b);
        g.lineTo(h, k);
        g.stroke();
      }
      for (let a = 50; a < 740; a += 64)
        for (let b = 45; b < 520; b += 64) {
          line(a, b, a + 64, b, blue, 0.095);
          line(a, b, a, b + 64, blue, 0.095);
          if ((a - 50) % 192 === 0 && (b - 45) % 128 === 0) {
            line(a - 4, b, a + 4, b, blue, 0.52);
            line(a, b - 4, a, b + 4, blue, 0.52);
          }
        }
      let seed = 732;
      function rnd() {
        seed = (seed * 16807) % 2147483647;
        return seed / 2147483647;
      }
      for (let i = 0; i < 520; i++) {
        g.fillStyle = i % 4 ? blue : cyan;
        g.globalAlpha = rnd() * 0.75;
        const r = rnd() * 2;
        g.fillRect(rnd() * 740, 30 + rnd() * 465, r, r);
      }
      function point(u: number, v: number) {
        const a = u + v * 42 + x * v * 25;
        const hill = (p: number, w: number, z: number, t: number) =>
          Math.exp(-(((a - p) / w) ** 2 + ((v - z) / t) ** 2));
        const height =
          188 * hill(432, 93, 0.36, 0.29) +
          112 * hill(233, 104, 0.54, 0.26) +
          137 * hill(594, 95, 0.69, 0.26) +
          60 * hill(120, 85, 0.19, 0.24) +
          42 * hill(353, 90, 0.9, 0.16);
        return [
          a,
          244 +
            195 * v -
            height +
            Math.sin(a / 52 + v * 6) * 18 +
            Math.sin(a / 33 - v * 7) * 9 +
            y * (v - 0.5) * 42,
          height,
        ];
      }
      g.globalCompositeOperation = light ? "source-over" : "lighter";
      for (let j = 0; j <= 94; j++) {
        const v = j / 94;
        g.beginPath();
        for (let i = -10; i < 750; i += 4) {
          let [a, b] = point(i, v);
          g.lineTo(a, b);
        }
        g.lineWidth = 0.65;
        g.strokeStyle = j % 4 ? blue : cyan;
        g.globalAlpha = j % 4 ? 0.16 : 0.36;
        g.stroke();
        for (let i = -10; i < 750; i += 4) {
          const [a, b, h] = point(i, v);
          g.globalAlpha =
            (0.32 + 0.54 * rnd()) * (0.45 + 0.55 * Math.sin(v * Math.PI));
          g.fillStyle =
            h > 142 || j % 9 === 0 || (h > 92 && j % 3 === 0) ? cyan : blue;
          const r = 0.95 + rnd() * 0.8 + h / 230;
          g.fillRect(a, b, r, r);
        }
      }
      g.globalCompositeOperation = "source-over";
      for (const [u, v, n, offset] of [
        [208, 0.54, 64.2, 69],
        [417, 0.36, 98.6, 37],
        [565, 0.69, 81.4, 86],
      ]) {
        const [a, b] = point(u, v);
        g.lineWidth = 1;
        g.setLineDash([3, 4]);
        line(a, b + 108, a, b - offset, cyan, 0.8);
        g.setLineDash([]);
        for (let r of [24, 12, 6, 3]) {
          g.globalAlpha = r > 6 ? 0.13 : 0.98;
          g.fillStyle = r === 3 ? "white" : cyan;
          g.beginPath();
          g.arc(a, b, r, 0, Math.PI * 2);
          g.fill();
        }
        g.fillStyle = light ? "#1458ab" : "#93eaff";
        g.font = '15px "JetBrains Mono",monospace';
        g.fillText(String(n), a - 18, b - offset - 10);
      }
    }
    function move(e: PointerEvent) {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      x = (e.offsetX / c.clientWidth) * 2 - 1;
      y = (e.offsetY / c.clientHeight) * 2 - 1;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    }
    const ro = new ResizeObserver(draw),
      mo = new MutationObserver(draw);
    ro.observe(c);
    mo.observe(document.documentElement, { attributes: true });
    c.addEventListener("pointermove", move);
    draw();
    return () => {
      ro.disconnect();
      mo.disconnect();
      cancelAnimationFrame(frame);
      c.removeEventListener("pointermove", move);
    };
  }, []);
  return (
    <div className="terrain">
      <canvas
        ref={ref}
        width="740"
        height="540"
        aria-label="Illustrative three-dimensional data surface with three sample peaks"
      />
      <noscript>
        <svg viewBox="0 0 740 540">
          {Array.from({ length: 45 }, (_, i) => (
            <path
              key={i}
              transform={"translate(0 " + i * 4 + ")"}
              d="M0 200 Q150 40 260 160 T430 60 T740 190"
              stroke="#3b82f6"
              fill="none"
            />
          ))}
        </svg>
      </noscript>
    </div>
  );
}
