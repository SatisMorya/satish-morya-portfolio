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
  return (
    <figure className="constellation">
      <div className="orbit-lines" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="halo">
        <div className="headshot">
          <img
            src={src}
            alt="Satish Morya"
            fetchPriority="high"
            onError={onError}
          />
        </div>
      </div>
      <a
        className="satellite metrics"
        data-label="Data analytics"
        aria-label="Explore data analytics projects"
        href="/projects/?category=Data%20Analytics"
      >
        <ChartNoAxesCombined />
      </a>
      <a
        className="satellite neural"
        data-label="AI & ML"
        aria-label="Explore AI and machine learning projects"
        href="/projects/?category=AI%20%26%20Machine%20Learning"
      >
        <BrainCircuit />
      </a>
      <a
        className="satellite coding"
        data-label="Web development"
        aria-label="Explore web development projects"
        href="/projects/?category=Web%20Development"
      >
        <CodeXml />
      </a>
    </figure>
  );
}
