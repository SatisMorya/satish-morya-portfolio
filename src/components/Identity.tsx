import {
  Database,
  ChartNoAxesCombined,
  CodeXml,
  BrainCircuit,
  ChartNoAxesColumn,
} from "lucide-react";
import {
  SiPython,
  SiReact,
  SiPandas,
  SiScikitlearn,
  SiTypescript,
} from "react-icons/si";

const toolkit = [
  ["Python", SiPython, "#60b6ff"],
  ["SQL", Database, "#76d9ff"],
  ["Power BI", ChartNoAxesColumn, "#ffce48"],
  ["Pandas", SiPandas, "#d0abff"],
  ["Scikit-learn", SiScikitlearn, "#ffa959"],
  ["React", SiReact, "#5bdefb"],
  ["TypeScript", SiTypescript, "#569dff"],
] as const;

export function Toolkit() {
  return (
    <section aria-label="Projects by technology" className="wrap toolkit">
      {toolkit.map(([name, Icon, color]) => (
        <a
          key={name}
          href={"/projects/?q=" + encodeURIComponent(name)}
          title={"See " + name + " projects"}
        >
          <Icon size={25} style={{ color }} />
          {name}
        </a>
      ))}
    </section>
  );
}

export function Headshot({
  src,
  onError,
}: {
  src: string;
  onError: () => void;
}) {
  const original = src.startsWith(
    "https://avatars.githubusercontent.com/u/205729657?",
  );
  return (
    <figure className="portrait-scene">
      <div className="aura" aria-hidden="true" />
      <svg className="celestial" viewBox="0 0 540 540" aria-hidden="true">
        <defs>
          <clipPath id="avatar-outline" clipPathUnits="objectBoundingBox">
            <path
              transform="scale(.002173913)"
              d="M35 460Q43 299 69 281Q99 261 159 228L169 205L155 169Q144 174 142 162Q132 130 140 122L134 88Q134 53 164 32Q206 2 252 32Q294 61 279 111Q292 115 282 151Q280 161 270 160L262 193L264 204L280 226Q376 252 383 274Q404 317 428 460Z"
            />
          </clipPath>
          <linearGradient id="mist" x1="0" y1="1" x2="1" y2="0">
            <stop stopColor="#4b34c5" />
            <stop offset=".5" stopColor="#9185ff" />
            <stop offset="1" stopColor="#8bf3ff" />
          </linearGradient>
          <radialGradient id="eclipse" cx=".55" cy=".77" r=".78">
            <stop stopColor="#130d45" />
            <stop offset=".68" stopColor="#47339f" />
            <stop offset=".96" stopColor="#927fff" />
            <stop offset="1" stopColor="#d6d6ff" />
          </radialGradient>
          <pattern
            id="mesh"
            width="19"
            height="19"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 19V0H19"
              fill="none"
              stroke="#fff"
              strokeWidth=".8"
              opacity=".36"
            />
          </pattern>
        </defs>
        <circle
          cx="270"
          cy="280"
          r="202"
          fill="url(#eclipse)"
          stroke="url(#mist)"
          strokeWidth="2"
        />
        <circle cx="270" cy="280" r="201" fill="url(#mesh)" />
        <g fill="none" stroke="url(#mist)">
          <circle cx="270" cy="280" r="219" opacity=".53" />
          <circle
            cx="270"
            cy="280"
            r="231"
            strokeDasharray="1 7"
            strokeWidth="2"
            opacity=".72"
          />
          <ellipse
            cx="270"
            cy="280"
            rx="279"
            ry="119"
            transform="rotate(-34 270 280)"
            opacity=".75"
          />
        </g>
        {[
          [128, 113],
          [452, 374],
          [328, 68],
          [53, 312],
          [425, 109],
          [170, 465],
        ].map(([x, y]) => (
          <g key={x} transform={"translate(" + x + " " + y + ")"}>
            <circle r="8" fill="#af9cff" opacity=".26" />
            <circle r="3.2" fill="white" />
          </g>
        ))}
        <path
          d="M395 82q1 12 12 13-11 1-12 13-1-12-12-13 11-1 12-13M70 169q1 9 10 10-9 1-10 10-1-9-10-10 9-1 10-10"
          fill="#d9d6ff"
        />
      </svg>
      <div className={"portrait-wrap" + (original ? " original-avatar" : "")}>
        <img
          src={src}
          alt="Satish Morya"
          fetchPriority="high"
          onError={onError}
        />
      </div>
      <svg className="silk" viewBox="0 0 1160 355" aria-hidden="true">
        <defs>
          <linearGradient id="thread">
            <stop stopColor="#7055fc" stopOpacity="0" />
            <stop offset=".26" stopColor="#7350ff" />
            <stop offset=".5" stopColor="#c3b2ff" />
            <stop offset=".75" stopColor="#76e9ff" />
            <stop offset="1" stopColor="#6e59fc" stopOpacity="0" />
          </linearGradient>
        </defs>
        {Array.from({ length: 40 }, (_, i) => (
          <path
            key={i}
            d={
              "M0 " +
              (218 + i * 3) +
              " C230 " +
              (404 - i * 4) +
              " 315 " +
              (56 + i * 6) +
              " 510 " +
              (165 + i * 2) +
              " S820 " +
              (220 - i * 5) +
              " 1160 " +
              i * 4
            }
            fill="none"
            stroke="url(#thread)"
            strokeWidth={i % 10 === 0 ? 1.55 : 0.82}
            opacity={i % 10 === 0 ? 0.9 : 0.42}
          />
        ))}
      </svg>
      {(
        [
          ["Data Analytics", "Analytics", ChartNoAxesCombined, "metrics"],
          ["AI & Machine Learning", "AI & ML", BrainCircuit, "neural"],
          ["Web Development", "Web dev", CodeXml, "coding"],
        ] as const
      ).map(([group, label, Icon, position]) => (
        <a
          key={String(group)}
          className={"badge-link " + position}
          aria-label={"Explore " + group + " projects"}
          href={"/projects/?category=" + encodeURIComponent(String(group))}
        >
          <Icon size={19} />
          {String(label)}
        </a>
      ))}
    </figure>
  );
}
