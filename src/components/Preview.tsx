import { Project } from "../data/content";
import { safe } from "../data/db";
import {
  ChartNoAxesCombined,
  Leaf,
  House,
  ScanEye,
  Gamepad2,
  Car,
  MapPin,
  ChartPie,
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
    [
      ChartNoAxesCombined,
      Leaf,
      ChartPie,
      House,
      ScanEye,
      Gamepad2,
      Car,
      MapPin,
    ][i] || ChartNoAxesCombined;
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
    <div className={"art art" + i} aria-hidden>
      <div className="mock">
        <div className="mockhead">
          <Icon size={21} />
          {i === 2 ? "Global Superstore" : p.title}
          <span>●　●　●</span>
        </div>
        <div className="mockbody">
          <aside>
            {["Overview", "Reports", "Activity", "Settings"].map((k) => (
              <div key={k}>{k}</div>
            ))}
          </aside>
          <div>
            <b>
              {
                [
                  "Analytics overview",
                  "Crop production",
                  "Sales & profit",
                  "Price estimate",
                  "Image analysis",
                  "Arcade",
                  "Street drive",
                  "Nearby facilities",
                ][i]
              }
            </b>
            {i >= 3 ? (
              <Icon className="bigicon" />
            ) : (
              <svg viewBox="0 0 340 120">
                <defs>
                  <linearGradient id={"g" + i} x2="0" y2="1">
                    <stop stopColor="currentColor" stopOpacity=".5" />
                    <stop offset="1" stopColor="currentColor" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[20, 50, 80, 110].map((y) => (
                  <path
                    key={y}
                    d={"M0 " + y + "H340"}
                    opacity=".14"
                    stroke="currentColor"
                  />
                ))}
                {i === 1 ? (
                  Array.from({ length: 17 }, (_, k) => (
                    <rect
                      key={k}
                      x={k * 20}
                      y={65 + Math.cos(k) * 21 - k * 2}
                      height={55 - Math.cos(k) * 21 + k * 2}
                      width={12}
                      fill="currentColor"
                      rx="3"
                    />
                  ))
                ) : (
                  <path
                    d="M0 98 Q20 94 36 70 T80 76 T124 55 T173 47 T216 53 T260 40 T300 30 L340 6 V120 H0Z"
                    fill={"url(#g" + i + ")"}
                    stroke="currentColor"
                    strokeWidth={3}
                  />
                )}
              </svg>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
