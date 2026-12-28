import { Project } from "../data/content";
import { safe } from "../data/db";
import {
  ScanEye,
  Gamepad2,
  Car,
  MapPin,
  ChartPie,
  Layers,
  Leaf,
  House,
} from "lucide-react";
export default function Preview({ p }: { p: Project }) {
  const i = [
    "datanova",
    "agrilens",
    "superstore",
    "house-price",
    "vision",
    "gamenova",
    "neon-rush",
    "mediroute",
  ].indexOf(p.slug);
  const Icon =
    [Layers, Leaf, ChartPie, House, ScanEye, Gamepad2, Car, MapPin][i] ||
    Layers;
  if (safe(p.image))
    return (
      <img
        className="art"
        src={p.image}
        alt={p.title + " screenshot"}
        loading="lazy"
      />
    );
  return (
    <div className={"cover cover" + i} aria-hidden>
      <div>
        <Icon strokeWidth={1.8} />
        {i === 2 ? "Superstore" : i === 3 ? "House Price" : p.title}
      </div>
      <svg viewBox="0 0 640 340" preserveAspectRatio="xMidYMid slice">
        {i === 0 ? (
          <g transform="translate(448 177) rotate(-16)">
            {Array.from({ length: 24 }, (_, k) => (
              <ellipse
                key={k}
                cx={k * 4 - 53}
                cy={k * 6 - 67}
                rx={165 - k}
                ry={60}
                transform={"rotate(" + k * 3.5 + ")"}
                stroke="currentColor"
                strokeWidth="2.5"
                fill="none"
              />
            ))}
          </g>
        ) : i === 1 ? (
          <g transform="translate(452 193) rotate(-25)">
            {Array.from({ length: 50 }, (_, k) => (
              <path
                key={k}
                d="M-286 114 Q-183 -70 -113 -40 C-18 -11 33 -173 106 -159 Q203 -144 280 -282"
                fill="none"
                stroke="currentColor"
                strokeWidth={k % 6 === 0 ? 3 : 1.4}
                transform={
                  "translate(" + Math.sin(k / 6) * 25 + " " + (k * 7 - 40) + ")"
                }
              />
            ))}
          </g>
        ) : i === 2 ? (
          <g transform="translate(245 80) skewY(-14)">
            {Array.from({ length: 13 }, (_, k) => (
              <rect
                x={k * 31}
                y={160 - 9 * k + Math.sin(k * 1.5) * 38}
                width={22}
                height="430"
                fill="currentColor"
                opacity={0.5 + k * 0.04}
                key={k}
              />
            ))}
          </g>
        ) : i === 3 ? (
          <g transform="translate(385 80)">
            {Array.from({ length: 24 }, (_, k) => (
              <path
                key={k}
                d="M-135 235 V100 L0 0 L135 100 V235Z"
                stroke="currentColor"
                fill="none"
                strokeWidth="1.8"
                transform={"translate(" + k * 7 + " " + k * 3 + ")"}
              />
            ))}
          </g>
        ) : (
          <g transform="translate(445 194) rotate(-19)">
            {Array.from({ length: 13 }, (_, k) => (
              <circle
                key={k}
                r={k * 15 + 85}
                fill="none"
                stroke="currentColor"
                opacity=".45"
              />
            ))}
            <Icon x="-65" y="-65" width="130" height="130" strokeWidth={1.3} />
          </g>
        )}
      </svg>
    </div>
  );
}
