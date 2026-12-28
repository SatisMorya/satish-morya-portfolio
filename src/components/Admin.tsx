import { FormEvent, useEffect, useState } from "react";
import { Entry, db } from "../data/db";
import { categories, profile, projects, history } from "../data/content";
type Message = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  seen: boolean;
  created_at: string;
};
const blanks: Record<string, Entry["body"]> = {
  settings: profile,
  projects: {
    ...Object.fromEntries(
      Object.keys(projects[0])
        .filter((k) => !["order", "slug"].includes(k))
        .map((k) => [k, ""]),
    ),
    category: categories[0],
    status: "In progress",
  },
  experience: {
    title: "",
    organization: "",
    period: "",
    description: "",
    certificate: "",
  },
  certificates: {
    title: "",
    issuer: "",
    date: "",
    skills: "",
    credential: "",
    image: "",
    verify: "",
  },
};
export default function Admin({ page }: { page: string }) {
  const [auth, A] = useState(false),
    [note, N] = useState(""),
    [rows, R] = useState<Entry[]>([]),
    [msgs, M] = useState<Message[]>([]),
    [edit, E] = useState<Entry | null>(null),
    [busy, B] = useState(false);
  async function load() {
    if (!db) return;
    const { data: allowed } = await db!.rpc("is_owner");
    if (!allowed) {
      A(false);
      return;
    }
    const [c, m] = await Promise.all([
      db.from("content").select("*").order("ordinal"),
      db
        .from("contact_messages")
        .select("*")
        .order("created_at", { ascending: false }),
    ]);
    if (c.error || m.error) {
      N("Unable to load the dashboard.");
      return;
    }
    A(true);
    R(c.data);
    M(m.data);
  }
  useEffect(() => {
    void load();
  }, []);
  async function login(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    B(true);
    try {
      const result = await db!.auth.signInWithPassword({
        email: String(form.get("email")),
        password: String(form.get("password")),
      });
      if (result.error || !(await db!.rpc("is_owner")).data) {
        await db!.auth.signOut();
        N("Owner access required.");
        return;
      }
      location.assign("/admin/dashboard/");
    } finally {
      B(false);
    }
  }
  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!edit || !db) return;
    const f = new FormData(e.currentTarget),
      body = { ...edit.body };
    B(true);
    N("");
    try {
      for (const k of Object.keys(blanks[page])) {
        body[k] = String(f.get(k) || "").trim();
        const file = f.get("upload_" + k);
        if (file instanceof File && file.size) {
          const pdf = k === "resume" || k === "certificate";
          if (
            file.size > 5242880 ||
            !(pdf
              ? file.type === "application/pdf"
              : ["image/jpeg", "image/png", "image/webp"].includes(file.type))
          )
            throw Error();
          if (pdf) {
            if ((await file.slice(0, 5).text()) !== "%PDF-") throw Error();
          } else {
            const bitmap = await createImageBitmap(file);
            bitmap.close();
          }
          const path = crypto.randomUUID() + "." + file.type.split("/")[1];
          const storage = db.storage.from("portfolio");
          if ((await storage.upload(path, file)).error) throw Error();
          body[k] = storage.getPublicUrl(path).data.publicUrl;
        }
      }
      const slug =
        edit.slug || (page === "settings" ? "main" : crypto.randomUUID());
      if (page === "projects") {
        body.slug = slug;
        body.tags = String(body.tags)
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
          .join(",");
      }
      const item = {
        kind: page,
        slug,
        body,
        ordinal: Number(f.get("ordinal")),
        published: f.has("published"),
      };
      const { error } = await db!.from("content").upsert(item);
      if (error) throw error;
      E(null);
      N("Saved.");
      await load();
    } catch {
      N(
        "Save failed. Check access, fields and file type. Uploads must be under 5 MB.",
      );
    } finally {
      B(false);
    }
  }
  const items = rows.filter((a) => a.kind === page),
    p = rows.filter((a) => a.kind === "projects");
  return (
    <section className="wrap admin blockpad narrow">
      <h2>Portfolio admin</h2>
      {!db ? (
        <p>Owner access is offline until Supabase is connected.</p>
      ) : !auth ? (
        <form onSubmit={login}>
          <label>
            Email
            <input name="email" type="email" required autoComplete="username" />
          </label>
          <label>
            Password
            <input
              type="password"
              name="password"
              required
              autoComplete="current-password"
            />
          </label>
          <button className="btn primary" disabled={busy}>
            Sign in
          </button>
        </form>
      ) : (
        <>
          <div className="row capitalize">
            {[
              "dashboard",
              "projects",
              "experience",
              "certificates",
              "messages",
              "settings",
            ].map((k) => (
              <a key={k} href={"/admin/" + k + "/"}>
                {k}
              </a>
            ))}
            <button
              className="btn"
              onClick={async () => {
                await db!.auth.signOut();
                location.assign("/admin/login/");
              }}
            >
              Sign out
            </button>
          </div>
          {["dashboard", "login"].includes(page) && (
            <div className="panel">
              <p>
                {p.filter((a) => a.published).length} published projects ·{" "}
                {p.filter((a) => !a.published).length} drafts
              </p>
              <p>
                {rows.filter((a) => a.kind === "certificates").length}{" "}
                certificates
              </p>
              <p>
                {msgs.length} messages · {msgs.filter((a) => !a.seen).length}{" "}
                unread
              </p>
            </div>
          )}
          {page === "messages" &&
            (!msgs.length ? (
              <p>Inbox empty</p>
            ) : (
              msgs.map((m) => (
                <article className="panel" key={m.id}>
                  <h3>{m.subject}</h3>
                  <small>
                    {m.name} · {m.email} · {m.created_at.slice(0, 10)}
                  </small>
                  <p>{m.message}</p>
                  <button
                    onClick={async () => {
                      const { error } = await db!
                        .from("contact_messages")
                        .update({ seen: !m.seen })
                        .eq("id", m.id);
                      if (error) N("Update failed.");
                      else await load();
                    }}
                  >
                    Mark {m.seen ? "unread" : "read"}
                  </button>
                </article>
              ))
            ))}
          {blanks[page] && !edit && (
            <>
              {items.map((a) => (
                <div className="repo" key={a.slug}>
                  {a.body.title} · {a.published ? "Published" : "Draft"}
                  <div className="row">
                    <button onClick={() => E(a)}>Edit</button>
                    {page !== "settings" && (
                      <button
                        onClick={async () => {
                          if (confirm("Delete this entry?")) {
                            const { error } = await db!
                              .from("content")
                              .delete()
                              .eq("kind", page)
                              .eq("slug", a.slug);
                            if (error) N("Delete failed.");
                            else await load();
                          }
                        }}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              ))}
              {(page !== "settings" || !items.length) && (
                <button
                  className="btn"
                  onClick={() =>
                    E({
                      kind: page,
                      slug: "",
                      ordinal: items.length,
                      published: false,
                      body: blanks[page],
                    })
                  }
                >
                  Add entry
                </button>
              )}
            </>
          )}
          {edit && (
            <form className="panel" onSubmit={save}>
              <p>
                Only upload files approved for public access. Files have public
                URLs even on drafts.
              </p>
              {Object.keys(blanks[page]).map((k) => {
                const value = edit.body[k] ?? "",
                  pdf = ["resume", "certificate"].includes(k),
                  upload = pdf || ["photo", "image"].includes(k);
                return (
                  <label key={k}>
                    {k}
                    {k === "category" ? (
                      <select name={k} defaultValue={value}>
                        {categories.map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                    ) : [
                        "bio",
                        "about",
                        "description",
                        "method",
                        "problem",
                        "result",
                        "summary",
                        "learning",
                      ].includes(k) ? (
                      <textarea name={k} defaultValue={value} />
                    ) : (
                      <input
                        name={k}
                        defaultValue={value}
                        required={["title", "status", "tags"].includes(k)}
                        type={
                          upload ||
                          ["repo", "demo", "linkedin", "verify"].includes(k)
                            ? "url"
                            : k === "email"
                              ? "email"
                              : "text"
                        }
                      />
                    )}
                    {upload && (
                      <input
                        type="file"
                        name={"upload_" + k}
                        accept={
                          pdf
                            ? "application/pdf"
                            : "image/jpeg,image/png,image/webp"
                        }
                      />
                    )}
                  </label>
                );
              })}
              <label>
                Display order
                <input
                  name="ordinal"
                  type="number"
                  defaultValue={edit.ordinal}
                />
              </label>
              <label>
                Published
                <input
                  type="checkbox"
                  name="published"
                  defaultChecked={edit.published}
                />
              </label>
              <div className="row">
                <button className="btn primary" disabled={busy}>
                  Save
                </button>
                <button type="button" onClick={() => E(null)}>
                  Cancel
                </button>
              </div>
            </form>
          )}
        </>
      )}
      <p role="status">{note}</p>
    </section>
  );
}
