import { useEffect, useRef, useState } from "react";
import { Search, X, Layers, FileText, CornerDownLeft } from "lucide-react";
import type { Project } from "../data/content";
const pages = ["Home", "Projects", "About", "Experience", "Contact"].map(
  (name, i) => ({
    name,
    href: i ? "/" + name.toLowerCase() + "/" : "/",
    meta: "Page",
  }),
);
export default function Finder({
  items,
  destination,
  onOpen,
}: {
  items: Project[];
  destination: (p: Project) => string;
  onOpen: () => void;
}) {
  const modal = useRef<HTMLDialogElement>(null),
    input = useRef<HTMLInputElement>(null);
  const [q, set] = useState(""),
    [index, select] = useState(0);
  const rows = [
    ...pages,
    ...items.map((p) => ({
      name: p.title,
      href: destination(p),
      meta: p.tags.split(",").join(" · "),
    })),
  ].filter((x) =>
    (x.name + " " + x.meta).toLowerCase().includes(q.trim().toLowerCase()),
  );
  function show() {
    if (modal.current?.open) return;
    onOpen();
    set("");
    select(0);
    modal.current?.showModal();
    input.current?.focus();
  }
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        show();
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  });
  useEffect(() => {
    if (modal.current?.open)
      modal.current
        .querySelector("#result-" + index)
        ?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [index, q]);
  return (
    <>
      <button
        className="open-find"
        aria-label="Search portfolio"
        title="Search portfolio (Ctrl or Command + K)"
        onClick={show}
      >
        <Search size={18} />
        <kbd>Ctrl K</kbd>
      </button>
      <dialog
        ref={modal}
        className="finder"
        aria-label="Search portfolio"
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        <div>
          <div className="find-head">
            <Search />
            <input
              ref={input}
              value={q}
              onChange={(e) => {
                select(0);
                set(e.target.value);
              }}
              placeholder="Search projects, skills or pages"
              aria-label="Search projects, skills or pages"
              role="combobox"
              aria-controls="find-list"
              aria-expanded="true"
              aria-activedescendant={
                rows[index] ? "result-" + index : undefined
              }
              onKeyDown={(e) => {
                if (!rows.length) return;
                if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                  e.preventDefault();
                  select(
                    (index + (e.key === "ArrowDown" ? 1 : -1) + rows.length) %
                      rows.length,
                  );
                }
                if (e.key === "Enter" && rows[index]) {
                  e.preventDefault();
                  location.assign(rows[index].href);
                }
              }}
            />
            <button
              aria-label="Close search"
              onClick={() => modal.current?.close()}
            >
              <X size={20} />
            </button>
          </div>
          <div
            className="find-list"
            id="find-list"
            role="listbox"
            aria-label="Results"
          >
            {rows.map((row, i) => (
              <a
                key={row.href}
                role="option"
                aria-selected={index === i}
                id={"result-" + i}
                href={row.href}
                onClick={() => modal.current?.close()}
              >
                {row.meta === "Page" ? <FileText /> : <Layers />}
                <span>
                  {row.name}
                  <small>{row.meta}</small>
                </span>
                {index === i && <CornerDownLeft />}
              </a>
            ))}
          </div>
          {!rows.length && (
            <p role="status">No matches. Try Python, SQL or a project name.</p>
          )}
        </div>
      </dialog>
    </>
  );
}
