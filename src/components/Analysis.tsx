import {
  BarChart,
  Bar,
  LabelList,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Cell,
} from "recharts";
import { useState } from "react";
import { projects } from "../data/content";
const store = projects.find((project) => project.slug === "superstore");

export default function Analysis() {
  const [index, set] = useState(0);
  const views = [
    {
      title: "Growth",
      metric: "Sales growth",
      labels: ["Sales", "Profit"],
      values: [90.3, 102.5],
      text: "Profit grew faster than sales between 2011 and 2014.",
    },
    {
      title: "Sales lines",
      metric: "Loss-making sales lines",
      labels: ["Loss", "No loss"],
      values: [24.5, 75.5],
      text: "Nearly one in four sales lines lost money. I would start by reviewing discounts on high-volume products.",
    },
    {
      title: "Categories",
      metric: "Furniture profit margin",
      labels: ["Furniture", "Office Supplies", "Technology"],
      values: [6.9, 13.7, 14],
      text: "Furniture outsold Office Supplies by about $320,000 but earned $233,269 less profit. Its margin was roughly half as high.",
    },
    {
      title: "Margin",
      metric: "Overall profit margin",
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
          <strong>{v.metric}</strong>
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
          </details>
        </div>
        <div className="min-w-0" style={{ alignSelf: "center" }}>
          <ResponsiveContainer width="100%" height={225}>
            <BarChart data={data} layout="vertical" margin={{ right: 50 }}>
              <XAxis type="number" hide />
              <YAxis
                type="category"
                dataKey="name"
                width={100}
                tickLine={false}
                axisLine={false}
                tick={{ fill: "var(--muted)", fontSize: 12 }}
              />
              <Bar
                dataKey="percent"
                radius={[0, 7, 7, 0]}
                maxBarSize={32}
                isAnimationActive={false}
              >
                {data.map((item, i) => (
                  <Cell
                    key={item.name}
                    fill={["#9175ff", "var(--cyan)", "var(--blue)"][i]}
                  />
                ))}
                <LabelList
                  dataKey="percent"
                  position="right"
                  fontSize={12}
                  fill="var(--fg)"
                  formatter={(value) => String(value) + "%"}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      {store?.repo && (
        <div style={{ marginTop: 32 }}>
          <h3>Explore all 51,290 sales lines</h3>
          <p>
            Open the downloaded HTML file in your browser. Select Furniture in
            Overview to see which products lost money. All four views work
            offline.
          </p>
          <div className="row">
            <a
              className="btn primary"
              href={
                store.repo +
                "/raw/refs/heads/main/dashboard/Global-Superstore.html"
              }
            >
              Download dashboard
            </a>
            <a className="btn" href={store.repo}>
              Source on GitHub
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
