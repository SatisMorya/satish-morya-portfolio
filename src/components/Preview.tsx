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
          <g transform="translate(263 112) rotate(-12 160 96)">
            <rect
              x="-14"
              y="18"
              width="346"
              height="210"
              rx="20"
              fill="#a2b0ff"
              opacity=".22"
            />
            <rect
              width="346"
              height="210"
              rx="20"
              fill="#211856"
              stroke="#b9b4ff"
              strokeWidth="2"
            />
            {[0, 1, 2].map((k) => (
              <circle
                key={k}
                cx={24 + k * 14}
                cy="20"
                r="4"
                fill={["#e19fff", "#aaa2ff", "#67ecef"][k]}
              />
            ))}
            {[50, 85, 120, 155].map((y) => (
              <path key={y} d={"M22 " + y + "h302"} stroke="#ffffff25" />
            ))}
            {[22, 36, 30, 54, 45, 37, 58, 82, 69, 48, 68, 82, 96, 90, 115].map(
              (h, j) => (
                <rect
                  key={j}
                  x={22 + j * 20}
                  y={185 - h}
                  width="13"
                  height={h}
                  rx="4"
                  fill="#8673ff"
                  opacity=".68"
                />
              ),
            )}
            <path
              d="M22 143 Q40 142 68 114 T122 107 T185 83 T237 79 T310 43"
              fill="none"
              stroke="#66f6f7"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle cx="310" cy="43" r="8" fill="white" />
          </g>
        ) : i === 1 ? (
          <g>
            <circle cx="486" cy="128" r="72" fill="#fff6bd" />
            {[
              "M0 290Q190 115 298 166T540 120T750 156",
              "M0 180Q120 142 300 220T670 150",
              "M0 300Q270 106 525 249T770 210",
              "M50 380Q370 207 660 204",
            ].map((d, k) => (
              <g key={d}>
                <path
                  d={d + "V450H0Z"}
                  fill={["#4bba94", "#1a927b", "#106560", "#0b3946"][k]}
                />
                {Array.from({ length: 11 }, (_, j) => (
                  <path
                    key={j}
                    d={d}
                    transform={"translate(" + -j * 5 + " " + j * 10 + ")"}
                    fill="none"
                    stroke="#94ffbe"
                    strokeWidth="2"
                    opacity=".62"
                  />
                ))}
              </g>
            ))}
          </g>
        ) : i === 2 ? (
          <g>
            {[68, 123, 93, 174, 211].map((h, j) => (
              <g
                key={j}
                transform={
                  "translate(" + (245 + j * 78) + " " + (310 - j * 12) + ")"
                }
              >
                <path
                  d={"M0 0v-" + h + "l32 -16 32 16v" + h + "l-32 16Z"}
                  fill="#ff9d6d"
                />
                <path
                  d={"M32 16v-" + h + "l32 -16v" + h + "Z"}
                  fill="#df5d59"
                />
                <path
                  d="M0 0l32 -16 32 16 -32 16Z"
                  transform={"translate(0 -" + h + ")"}
                  fill="#ffedbb"
                />
              </g>
            ))}
          </g>
        ) : i === 3 ? (
          <g stroke="currentColor" strokeWidth="2" fill="none">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((j) => (
              <path
                key={j}
                d={
                  "M225 " + (69 + j * 39) + "H640M" + (288 + j * 46) + " 25V340"
                }
                opacity=".3"
                strokeDasharray="5 4"
              />
            ))}
            <path
              d="M285 182L400 75L510 182V317H285Z"
              fill="#203d73"
              strokeWidth="4"
            />
            <path d="M400 75L526 41L636 148L510 182Z" fill="#9adfff55" />
            <path d="M510 182L636 148V283L510 317Z" fill="#102958" />
            <path d="M321 317V216H372V317M410 216H475V265H410ZM443 216V265M410 240H475M375 162H423V135H375ZM545 206L606 190V242L545 258ZM263 181V317M252 181H274M252 317H274" />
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
