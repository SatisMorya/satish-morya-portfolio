"use client";
import { useState, useEffect, useRef, FormEvent } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "motion/react";
import {
  Linkedin,
  Globe2,
  ArrowDownRight,
  ArrowUpRight,
  Eye,
  Github,
  Sun,
  Moon,
  Menu,
  X,
  Mail,
  Layers,
  Search,
  Download,
  Printer,
  ChartColumn,
  CodeXml,
  BrainCircuit,
  Database,
} from "lucide-react";
import {
  projects,
  history,
  profile,
  gh,
  categories,
  Project,
} from "../data/content";
import { db, safe, Entry } from "../data/db";
import Terrain from "./Terrain";
import { Headshot, Toolkit } from "./Identity";
import Finder from "./Finder";
import Monogram from "./Monogram";
import Preview from "./Preview";
const Analysis = dynamic(() => import("./Analysis"), {
  ssr: false,
  loading: () => <p className="wrap">Loading analysis…</p>,
});
const Admin = dynamic(() => import("./Admin"), { ssr: false });
function Clock() {
  const [time, set] = useState("IST");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Kolkata",
    });
    const tick = () => set(fmt.format(new Date()) + " IST");
    tick();
    const t = setInterval(tick, 10000);
    return () => clearInterval(t);
  }, []);
  return <time>{time}</time>;
}
function Git() {
  type Repo = {
    name: string;
    html_url: string;
    language: string;
    stargazers_count: number;
    updated_at: string;
  };
  const [list, set] = useState<Repo[]>([]),
    [loading, busy] = useState(true);
  useEffect(() => {
    (async () => {
      try {
        const cache = JSON.parse(
          localStorage.getItem("repositories") || "null",
        );
        if (cache) {
          set(cache.rows);
          if (Date.now() - cache.time < 3600000) return;
        }
        const result = await fetch(
          "https://api.github.com/users/SatisMorya/repos?sort=updated&per_page=4",
          { signal: AbortSignal.timeout(6000) },
        );
        if (result.ok) {
          const rows = await result.json();
          set(rows);
          localStorage.setItem(
            "repositories",
            JSON.stringify({ time: Date.now(), rows }),
          );
        }
      } catch {
      } finally {
        busy(false);
      }
    })();
  }, []);
  return (
    <section className="wrap blockpad">
      <h2>Public repositories</h2>
      {loading && !list.length
        ? "Loading GitHub…"
        : list.length
          ? list.map((r) => (
              <a className="repo" key={r.name} href={safe(r.html_url)}>
                {r.name}
                <small>
                  {r.language} · ★ {r.stargazers_count} ·{" "}
                  {r.updated_at.slice(0, 10)}
                </small>
              </a>
            ))
          : projects.slice(2, 4).map((p) => (
              <a className="repo" key={p.slug} href={p.repo}>
                {p.title}
              </a>
            ))}
      <a className="btn" href={gh}>
        GitHub profile
      </a>
    </section>
  );
}
function Contact({ email, linkedin }: { email: string; linkedin: string }) {
  const [status, set] = useState("");
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    set("Sending…");
    try {
      const { error } = await db!.rpc("submit_message", {
        payload: Object.fromEntries(new FormData(f)),
      });
      if (error) throw error;
      set("Message received. Thank you!");
      f.reset();
    } catch {
      set("Could not send. Check the fields or try again later.");
    }
  }
  return (
    <section className="wrap blockpad" id="contact">
      <div className="eyebrow">Contact</div>
      <h2>Let’s Work Together</h2>
      <p>Interested in a dashboard, an ML project or a role on your team?</p>
      <div className="row">
        {linkedin && (
          <a className="btn primary" href={linkedin}>
            <Linkedin />
            Connect on LinkedIn
          </a>
        )}
        <a href={gh} className="btn">
          <Github />
          GitHub
        </a>
        {email && (
          <a className="btn" href={"mailto:" + email}>
            <Mail />
            Email me
          </a>
        )}
      </div>
      {db && (
        <form className="panel" onSubmit={send}>
          {["Full name", "Email address", "Subject", "Message"].map(
            (label, i) => (
              <label key={i}>
                {label}
                {i === 3 ? (
                  <textarea
                    name="message"
                    required
                    minLength={10}
                    maxLength={3000}
                  />
                ) : (
                  <input
                    required
                    type={i === 1 ? "email" : "text"}
                    name={["name", "email", "subject"][i]}
                    maxLength={150}
                  />
                )}
              </label>
            ),
          )}
          <input name="website" hidden tabIndex={-1} autoComplete="off" />
          <button className="btn primary" disabled={status === "Sending…"}>
            Send Message
          </button>
          <p role="status">{status}</p>
        </form>
      )}
    </section>
  );
}
function destination(p: Project) {
  return projects.some((a) => a.slug === p.slug)
    ? "/projects/" + p.slug + "/"
    : "/projects/view/?id=" + encodeURIComponent(p.slug);
}
function Links({ p }: { p: Project }) {
  return (
    <div className="row">
      {safe(p.repo) && (
        <a className="inline-flex gap-2" href={p.repo}>
          <Github size={19} />
          GitHub
        </a>
      )}
      {safe(p.demo) && <a href={p.demo}>Live demo</a>}
    </div>
  );
}
function QuickView({ p }: { p: Project }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const label = "preview-" + p.slug;
  return (
    <>
      <button
        className="preview-trigger"
        aria-haspopup="dialog"
        aria-label={"Quick view of " + p.title}
        onClick={() => dialog.current?.showModal()}
      >
        <Eye size={16} /> Quick view
      </button>
      <dialog
        ref={dialog}
        className="project-dialog"
        aria-labelledby={label}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <div className="preview-top">
            <span>{p.category}</span>
            <button
              aria-label="Close preview"
              onClick={() => dialog.current?.close()}
            >
              <X size={20} />
            </button>
          </div>
          <div className="preview-content">
            <h2 id={label}>{p.title}</h2>
            <p>{p.summary}</p>
            <div className="tags">
              {p.tags.split(",").map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            {p.result && <blockquote>{p.result}</blockquote>}
            <div className="row">
              <a className="btn primary" href={destination(p)}>
                View case study <ArrowUpRight />
              </a>
              <Links p={p} />
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}

function Certificate({ item }: { item: Entry["body"] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <article className="panel">
      <h3>{item.title}</h3>
      <p>
        {item.issuer} · {item.date}
      </p>
      <p>
        {item.skills} {item.credential}
      </p>
      {safe(String(item.image)) && (
        <>
          <button className="btn" onClick={() => dialog.current?.showModal()}>
            Preview
          </button>
          <dialog ref={dialog} aria-label={String(item.title)}>
            <button className="btn" onClick={() => dialog.current?.close()}>
              Close
            </button>
            <img src={String(item.image)} alt={String(item.title)} />
          </dialog>
        </>
      )}
      {safe(String(item.verify)) && (
        <a href={String(item.verify)}> Verify credential</a>
      )}
    </article>
  );
}
export default function Site({ route: r }: { route: string }) {
  const reducedMotion = useReducedMotion();
  const menuButton = useRef<HTMLButtonElement>(null);
  const [light, L] = useState(false),
    [menu, M] = useState(false),
    [cat, C] = useState("All Projects"),
    [query, Q] = useState(""),
    [skill, S] = useState(""),
    [rows, R] = useState<Entry[]>([]),
    [id, I] = useState(""),
    [ready, D] = useState(!db);
  useEffect(() => {
    if (!menu) return;
    const closeOutside = (e: Event) => {
      if (
        e.target instanceof Element &&
        !e.target.closest("#main-navigation, .menu")
      )
        M(false);
    };
    const desktop = matchMedia("(min-width: 801px)");
    const close = () => M(false);
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [menu]);
  useEffect(() => {
    L(document.documentElement.dataset.theme === "light");
    I(new URLSearchParams(location.search).get("id") || "");
    const params = new URLSearchParams(location.search);
    if (r === "projects") Q(params.get("q") || "");
    const category = params.get("category");
    if (r === "projects" && category && categories.includes(category))
      C(category);
    if (db && !r.startsWith("admin"))
      db.from("content")
        .select("*")
        .eq("published", true)
        .order("ordinal")
        .then(({ data }) => {
          if (data) R(data);
          D(true);
        });
    function esc(e: KeyboardEvent) {
      if (
        e.key === "Escape" &&
        menuButton.current?.getAttribute("aria-expanded") === "true"
      ) {
        M(false);
        menuButton.current.focus();
      }
    }
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [r]);
  const get = (kind: string) =>
    rows.filter((a) => a.kind === kind).map((a) => a.body);
  const info = { ...profile, ...get("settings")[0] },
    all = get("projects") as Project[],
    ps = db ? all : projects,
    experience = db ? get("experience") : history;
  useEffect(() => {
    if (info.seo)
      document
        .querySelector('meta[name="description"]')
        ?.setAttribute("content", info.seo);
  }, [info.seo]);
  const selected = ps.find(
    (p) => p.slug === (r === "projects/view" ? id : r.split("/")[1]),
  );
  const filtered = ps.filter(
    (p) =>
      (cat === "All Projects" || cat === p.category) &&
      (query.trim().toLowerCase() === "sql"
        ? p.tags.split(",").includes("SQL") ||
          p.tags.split(",").includes("MySQL")
        : [p.title, p.summary, p.tags, p.category]
            .join(" ")
            .toLowerCase()
            .includes(query.toLowerCase().trim())),
  );
  const home = !r,
    about = r === "about",
    catalog = r === "projects",
    detail = r.startsWith("projects/");
  const resume = safe(info.resume);
  const linkedin =
    safe(info.linkedin) || "https://www.linkedin.com/in/satish-m-8ba531293/";
  const [broken, failed] = useState(false);
  const portrait = broken
    ? ""
    : safe(info.photo) || process.env.NEXT_PUBLIC_PORTRAIT || "";
  const [focus, choose] = useState("All");
  useEffect(() => {
    if (!catalog) return;
    function restore() {
      const params = new URLSearchParams(location.search);
      Q(params.get("q") || "");
      const group = params.get("category") || "";
      C(categories.includes(group) ? group : "All Projects");
    }
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, [catalog]);
  function filterProjects(term: string, group: string) {
    Q(term);
    C(group);
    const params = new URLSearchParams();
    if (term) params.set("q", term);
    if (group !== "All Projects") params.set("category", group);
    historyReplace(params);
  }
  function historyReplace(params: URLSearchParams) {
    window.history.replaceState(
      window.history.state,
      "",
      location.pathname + (params.size ? "?" + params.toString() : ""),
    );
  }
  const featured = ps.slice(0, 4);
  const featuredGroups = Array.from(new Set(featured.map((p) => p.category)));

  const skills = info.skills
    .split(",")
    .map((s) => s.trim())
    .filter((s) => ps.some((p) => p.tags.split(",").includes(s)));
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <header>
        <div className="wrap bar">
          <a className="logo" href="/" aria-label="Satish Morya home">
            <Monogram />
          </a>
          <nav id="main-navigation" className={menu ? "open" : ""}>
            {[
              "Home",
              "Projects",
              "About",
              "Experience",
              ...(resume ? ["Contact"] : []),
            ].map((s, i) => {
              const path = i ? s.toLowerCase() : "";
              return (
                <a
                  href={path ? "/" + path + "/" : "/"}
                  key={s}
                  aria-current={r.split("/")[0] === path ? "page" : undefined}
                  onClick={() => M(false)}
                >
                  {s}
                </a>
              );
            })}
          </nav>
          <div className="row actions">
            <Finder
              items={ps}
              destination={destination}
              onOpen={() => M(false)}
            />
            <button
              className="theme"
              aria-label={
                light ? "Switch to dark theme" : "Switch to light theme"
              }
              onClick={() => {
                const t = light ? "dark" : "light";
                document.documentElement.dataset.theme = t;
                L(!light);
                try {
                  localStorage.portfolioTheme = t;
                } catch {}
              }}
            >
              {light ? <Moon /> : <Sun />}
            </button>
            {resume ? (
              <a href="/resume/" className="btn small">
                <Download />
                Resume
              </a>
            ) : (
              <a className="btn small" href="/contact/">
                <Mail />
                Let’s talk
              </a>
            )}
            <button
              ref={menuButton}
              aria-label="Toggle navigation"
              aria-controls="main-navigation"
              aria-expanded={menu}
              className="menu"
              onClick={() => {
                M(!menu);
                if (!menu)
                  requestAnimationFrame(() =>
                    document
                      .querySelector<HTMLAnchorElement>(
                        "#main-navigation.open a",
                      )
                      ?.focus(),
                  );
              }}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main id="main">
        {home && (
          <section className="hero">
            <div className="cosmos" aria-hidden="true" />
            <svg
              className="signal"
              viewBox="0 0 1440 640"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="flow">
                  <stop stopColor="#8472ff" stopOpacity="0" />
                  <stop offset=".44" stopColor="#9687ff" />
                  <stop offset=".76" stopColor="#7455ff" />
                  <stop offset="1" stopColor="#5de1ff" />
                </linearGradient>
              </defs>
              <g fill="none" stroke="url(#flow)" strokeWidth="1">
                {Array.from({ length: 28 }, (_, i) => (
                  <path
                    key={i}
                    d={`M 310 ${645 - i * 3} C 670 ${660 - i * 8}, 700 ${175 + i * 13}, 980 ${342 + i * 5} S 1320 ${450 - i * 14}, 1490 ${90 + i * 5}`}
                  />
                ))}
              </g>
            </svg>
            <div className={"wrap stage" + (portrait ? " with-photo" : "")}>
              <div className="intro">
                <div className="eyebrow hello">
                  <Globe2 size={16} /> Jaipur, India <span>/</span> <Clock />
                </div>
                <h1>
                  Satish <em>Morya</em>
                  <span>.</span>
                </h1>
                <h3>{info.title}</h3>
                <p>
                  {info.bio === profile.bio
                    ? "I build dashboards and machine learning apps with Python and SQL. I’m finishing my computer science degree at Apex University in Jaipur."
                    : info.bio}
                </p>
                <div className="row buttons">
                  <a className="btn primary" href="#work">
                    Explore projects <ArrowDownRight />
                  </a>
                  <a
                    href={gh}
                    className="network"
                    aria-label="GitHub profile"
                    title="GitHub"
                  >
                    <Github />
                  </a>
                  <a
                    href={linkedin}
                    className="network"
                    aria-label="LinkedIn profile"
                    title="LinkedIn"
                  >
                    <Linkedin />
                  </a>
                  {info.email && (
                    <a
                      className="network"
                      href={"mailto:" + info.email}
                      aria-label="Email"
                    >
                      <Mail />
                    </a>
                  )}
                </div>
                {ps.some((p) => p.slug === "superstore") && (
                  <a className="study-link" href="/projects/superstore/">
                    <ChartColumn size={18} /> Superstore: 184 products that lost
                    money <ArrowUpRight size={16} />
                  </a>
                )}
                {info.availability && <p>{info.availability}</p>}
              </div>
              {portrait ? (
                <Headshot src={portrait} onError={() => failed(true)} />
              ) : (
                <Terrain />
              )}
            </div>
          </section>
        )}
        {home && <Toolkit />}
        {(catalog || home) && (
          <section className="projects" id="work">
            <div className="wrap blockpad">
              <div className="heading">
                <div>
                  <h2>
                    {home ? "Featured projects" : "All projects"}
                    <span>.</span>
                  </h2>
                </div>
                {home && (
                  <a className="textlink" href="/projects/">
                    View all projects <ArrowUpRight size={18} />
                  </a>
                )}
              </div>
              {home && featuredGroups.length > 1 && (
                <div
                  className="row project-tabs"
                  aria-label="Filter selected projects"
                >
                  {["All", ...featuredGroups].map((f) => (
                    <button
                      key={f}
                      aria-pressed={focus === f}
                      onClick={() => choose(f)}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              )}
              {catalog && (
                <>
                  <label className="search">
                    <Search />
                    <input
                      type="search"
                      aria-label="Search projects"
                      placeholder="Search by project or technology"
                      value={query}
                      onChange={(e) => filterProjects(e.target.value, cat)}
                    />
                  </label>
                  <div className="row filters">
                    {["All Projects", ...categories].map((k) => (
                      <button
                        className="chip"
                        key={k}
                        onClick={() => filterProjects(query, k)}
                        aria-pressed={cat === k}
                      >
                        {k}
                      </button>
                    ))}
                  </div>
                </>
              )}
              {catalog && ready && (
                <div className="matches" aria-live="polite">
                  {filtered.length}{" "}
                  {filtered.length === 1 ? "project" : "projects"}
                  {(query || cat !== "All Projects") && (
                    <button
                      onClick={() => {
                        filterProjects("", "All Projects");
                      }}
                    >
                      Clear filters
                    </button>
                  )}
                </div>
              )}
              {!ready ? (
                "Loading projects…"
              ) : !filtered.length ? (
                <button
                  className="btn"
                  onClick={() => {
                    filterProjects("", "All Projects");
                  }}
                >
                  No matches · Reset filters
                </button>
              ) : (
                <div className="cards">
                  {(home
                    ? featured.filter(
                        (p) => focus === "All" || p.category === focus,
                      )
                    : filtered
                  ).map((p) => (
                    <motion.article
                      whileHover={reducedMotion ? undefined : { y: -4 }}
                      key={p.slug}
                    >
                      <a
                        href={destination(p)}
                        aria-label={"Explore " + p.title}
                      >
                        <Preview p={p} />
                      </a>
                      <QuickView p={p} />
                      <div className="cardbody">
                        <div className="project-meta">
                          <small>{p.category}</small>
                          <span className={p.status === "Live" ? "online" : ""}>
                            {p.status}
                          </span>
                        </div>
                        <h3>
                          <a href={destination(p)}>{p.title}</a>
                        </h3>
                        <p>{p.summary}</p>
                        <div className="tags">
                          {p.tags.split(",").map((t) => (
                            <span key={t}>{t}</span>
                          ))}
                        </div>
                        <div className="row">
                          <a className="textlink" href={destination(p)}>
                            View case study <ArrowUpRight size={17} />
                          </a>
                          <Links p={p} />
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}
        {detail && (
          <section className="wrap blockpad narrow">
            <a href="/projects/">All projects</a>
            {selected ? (
              <>
                <h1>{selected.title}</h1>
                <small>
                  {selected.category} · {selected.status}
                </small>
                <p>{selected.summary}</p>
                <Preview p={selected} />
                {[
                  ["The question", selected.problem],
                  ["Approach", selected.method],
                  ["Project notes", selected.result],
                  ["Tools", selected.tags.split(",").join(" · ")],
                ].map(
                  ([a, b]) =>
                    b && (
                      <div key={a}>
                        <h3>{a}</h3>
                        <p>{b}</p>
                      </div>
                    ),
                )}
                <Links p={selected} />
              </>
            ) : (
              <p>{ready ? "Project unavailable" : "Loading…"}</p>
            )}
          </section>
        )}
        {(home || selected?.slug === "superstore") && <Analysis />}
        {about && (
          <section className="wrap blockpad about">
            <div>
              <div className="eyebrow">Jaipur, India</div>
              <h2>
                About me<span>.</span>
              </h2>
              {portrait && (
                <img
                  className="about-shot"
                  alt="Satish Morya"
                  src={portrait}
                  onError={() => failed(true)}
                />
              )}
              <p>{info.about}</p>
              <p>{info.learning}</p>
              <a className="textlink" href="/experience/">
                Experience & education
              </a>
            </div>
            <div className="panel">
              <h3>Technical Skills</h3>
              {[
                ["Programming", "Python SQL JavaScript TypeScript"],
                ["Analytics", "Excel Power BI Pandas Matplotlib Recharts"],
                ["Machine learning", "Scikit-learn PyTorch"],
                ["Web & tools", "React Flask HTML Vite"],
                ["Databases", "SQLite MySQL"],
              ].map(([k, v], i) => {
                const Icon = [
                  CodeXml,
                  ChartColumn,
                  BrainCircuit,
                  Layers,
                  Database,
                ][i];
                return (
                  <div className="skill" key={k}>
                    <strong>
                      <Icon size={18} />
                      {k}
                    </strong>
                    <div className="row">
                      {skills
                        .filter((s) => v.includes(s))
                        .map((s) => (
                          <button
                            className="chip"
                            aria-pressed={skill === s}
                            onClick={() => S(s === skill ? "" : s)}
                            key={s}
                          >
                            {s}
                          </button>
                        ))}
                    </div>
                  </div>
                );
              })}
              <div aria-live="polite">
                {skill &&
                  ps
                    .filter((p) => p.tags.split(",").includes(skill))
                    .map((p) => (
                      <a className="repo" href={destination(p)} key={p.slug}>
                        {p.title}
                      </a>
                    ))}
              </div>
            </div>
          </section>
        )}
        {r === "experience" && (
          <section className="wrap blockpad">
            <h2>Experience & Education</h2>
            {experience.map((a, i) => (
              <article className="event" key={i}>
                <small>{a.period}</small>
                <h3>{a.title}</h3>
                <strong>{a.organization}</strong>
                <p>{a.description}</p>
                {safe(String(a.certificate)) && (
                  <a href={String(a.certificate)}>Certificate</a>
                )}
              </article>
            ))}
            {get("certificates").length > 0 && (
              <>
                <h2>Certificates</h2>
                <div className="cards">
                  {get("certificates").map((a, i) => (
                    <Certificate item={a} key={i} />
                  ))}
                </div>
              </>
            )}
          </section>
        )}
        {home && (
          <section className="wrap blockpad background-links">
            <h2>
              Background<span>.</span>
            </h2>
            <div>
              <a href="/about/">
                <strong>About & skills</strong>
                <span>Python, SQL, Power BI and machine learning</span>
              </a>
              <a href="/experience/">
                <strong>Experience & education</strong>
                <span>Apex University and Ambuja Foundation</span>
              </a>
            </div>
          </section>
        )}
        {about && portrait && (
          <section className="wrap blockpad studio">
            <div>
              <h2>
                Creative coding<span>.</span>
              </h2>
              <p>
                I drew these landscapes in the browser with JavaScript. Switch
                between the three studies to see how the same lines form
                different shapes.
              </p>
            </div>
            <Terrain />
          </section>
        )}
        {(about || catalog) && <Git />}
        {(home || r === "contact") && (
          <Contact email={info.email} linkedin={linkedin} />
        )}
        {r === "resume" && (
          <section className="wrap blockpad">
            <h2>Résumé</h2>
            {resume ? (
              <>
                <div className="row">
                  <a href={resume} target="_blank" rel="noopener">
                    Open in new tab
                  </a>
                  <a href={resume + "?download=Satish-Morya.pdf"} download>
                    Download PDF
                  </a>
                  <button
                    onClick={() => window.open(resume, "_blank", "noopener")}
                  >
                    <Printer />
                    Open for printing
                  </button>
                </div>
                <iframe title="Résumé" src={resume} />
              </>
            ) : (
              <a href="/experience/">View experience and education</a>
            )}
          </section>
        )}
        {r.startsWith("admin/") && <Admin page={r.slice(6)} />}
      </main>
      <footer>
        <div className="wrap heading">
          <a href="/">© 2026 Satish Morya</a>
          <a href={gh}>GitHub</a>
        </div>
      </footer>
    </>
  );
}
