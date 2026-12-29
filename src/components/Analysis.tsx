import {
  BarChart,
  Bar,
  Tooltip,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Cell,
} from "recharts";
import { useState } from "react";
import { projects } from "../data/content";
export default function Analysis() {
  const [index, set] = useState(0);
  const views = [
    {
      title: "Growth",
      labels: ["Sales", "Profit"],
      values: [90.3, 102.5],
      text: "Profit grew faster than sales between 2011 and 2014.",
    },
    {
      title: "Sales lines",
      labels: ["Loss", "Break-even or profit"],
      values: [24.5, 75.5],
      text: "Nearly one in four sales lines lost money. I would start by reviewing discounts on high-volume products.",
    },
    {
      title: "Margin",
      labels: ["Profit", "Remaining sales"],
      values: [11.6, 88.4],
      text: "For every $100 in sales, the dataset records about $11.60 in profit.",
    },
  ];
  const v = views[index],
    data = v.labels.map((name, i) => ({ name, percent: v.values[i] }));
  return (
    <section className="wrap blockpad">
      <div className="eyebrow">Global Superstore · 2011–2014</div>
      <h2>Sales vs. profit</h2>
      <div className="panel chart">
        <div>
          <div className="row">
            {views.map((a, i) => (
              <button
                key={i}
                className="chip"
                aria-pressed={index === i}
                onClick={() => set(i)}
              >
                {a.title}
              </button>
            ))}
          </div>
          <h2>{v.values[0]}%</h2>
          <p aria-live="polite">{v.text}</p>
          <details>
            <summary>View data table</summary>
            <table>
              <tbody>
                {data.map((d) => (
                  <tr key={d.name}>
                    <th>{d.name}</th>
                    <td>{d.percent}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <a href={projects[2].repo}>Source on GitHub</a>
          </details>
        </div>
        <div className="min-w-0">
          <ResponsiveContainer width="100%" height={225}>
            <BarChart data={data}>
              <XAxis
                dataKey="name"
                tick={{ fill: "var(--muted)", fontSize: 12 }}
              />
              <YAxis
                unit="%"
                width={48}
                tick={{ fill: "var(--muted)", fontSize: 12 }}
              />
              <Tooltip
                cursor={false}
                contentStyle={{ background: "var(--panel)", borderRadius: 10 }}
              />
              <Bar
                dataKey="percent"
                unit="%"
                radius={[8, 8, 0, 0]}
                maxBarSize={94}
                animationDuration={300}
              >
                <Cell fill="#9175ff" />
                <Cell fill="var(--cyan)" />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
