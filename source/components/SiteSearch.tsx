import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { siteData } from "../helpers/siteData";
import styles from "./SiteSearch.module.css";

type Entry = { kind: string; title: string; detail: string; to?: string; href?: string; words: string };

const OPEN = "site-search";

/** Open the search from anywhere, with something already typed if you like. */
export const openSearch = (query = "") => window.dispatchEvent(new CustomEvent(OPEN, { detail: query }));

const pages: Entry[] = [
  { kind: "Page", title: "Home", detail: "Start here", to: "/", words: "" },
  { kind: "Page", title: "Story", detail: "From noise to signal", to: "/story", words: "about me seizure surgery" },
  {
    kind: "Page",
    title: "Work",
    detail: "Experience, tools and education",
    to: "/work",
    words: "jobs skills degree georgia state",
  },
  { kind: "Page", title: "Projects", detail: "What I’ve built", to: "/projects", words: "portfolio" },
  { kind: "Page", title: "Contact", detail: "Email, LinkedIn and a message form", to: "/contact", words: "hire reach" },
];

/** Tools with no featured project, so a search for them still finds something true. */
const tools: Entry[] = [
  ["Power BI", "Used in earlier dashboard work", "/projects"],
  ["Tableau", "Used in earlier dashboard work", "/projects"],
  ["WordPress", "Used for a local business site", "/projects"],
  ["Cloud backups and VPN", "Used in an earlier IT setup project", "/projects"],
  ["SQL and MySQL", "A tool I use", "/work"],
  ["JavaScript", "A tool I use", "/work"],
  ["Git", "A tool I use", "/work"],
  ["PowerApps", "A tool I’ve used", "/work"],
  ["Wix", "A tool I’ve used", "/work"],
  ["HTML/CSS", "A tool I’ve used", "/work"],
  ["Microsoft 365", "A tool I’ve used", "/work"],
].map(([title, detail, to]) => ({ kind: "Tool", title, detail, to, words: "skill" }));

const entries: Entry[] = [
  ...pages,
  { kind: "Résumé", title: "Download my résumé", detail: "PDF", href: siteData.resume, words: "resume cv hire" },
  { kind: "Email", title: "Email me", detail: siteData.email, href: `mailto:${siteData.email}`, words: "contact hire" },
  { kind: "Profile", title: "LinkedIn", detail: "Connect with me", href: siteData.linkedin, words: "hire" },
  { kind: "Profile", title: "GitHub", detail: "See the code", href: siteData.github, words: "source" },
  ...siteData.toolkit.flatMap((group) =>
    group.items.map(([skill, where]) => ({
      kind: "Skill",
      title: skill,
      detail: `Used in ${where}`,
      to: "/work",
      words: group.name,
    })),
  ),
  ...[...siteData.projects, ...siteData.earlier].map((p) => ({
    kind: "Project",
    title: p.name,
    detail: p.hook,
    to: `/projects#${p.id}`,
    words: [p.title, p.role, p.lost, p.story, ...p.points, ...p.tools, p.job].join(" "),
  })),
  ...tools,
  ...siteData.jobs.map((job) => ({
    kind: "Job",
    title: job.role,
    detail: job.place,
    to: "/work",
    words: job.points.join(" "),
  })),
  {
    kind: "Degree",
    title: "B.B.A., Computer Information Systems",
    detail: "Georgia State University, expected August 2027",
    to: "/work",
    words: "education college bachelor digital innovation robinson",
  },
];

const find = (query: string) => {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return entries.slice(0, 7);
  return entries
    .map((entry) => {
      const title = entry.title.toLowerCase();
      const all = `${title} ${entry.detail} ${entry.kind} ${entry.words}`.toLowerCase();
      const score = terms.every((t) => all.includes(t)) ? (terms.some((t) => title.includes(t)) ? 2 : 1) : 0;
      return { entry, score };
    })
    .filter((r) => r.score)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map((r) => r.entry);
};

/** Search and menu in one: type a skill and see where it was used. */
export const SiteSearch = ({ className }: { className?: string }) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const results = useMemo(() => find(query), [query]);

  useEffect(() => {
    const open = (text: string) => {
      setQuery(text);
      setActive(0);
      if (!dialog.current?.open) dialog.current?.showModal();
      input.current?.focus();
    };
    const onOpen = (e: Event) => open((e as CustomEvent<string>).detail);
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open("");
      }
    };
    window.addEventListener(OPEN, onOpen);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(OPEN, onOpen);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const go = (entry?: Entry) => {
    if (!entry) return;
    dialog.current?.close();
    if (entry.to) navigate(entry.to);
    else if (entry.href?.startsWith("mailto:")) window.location.href = entry.href;
    else window.open(entry.href, "_blank", "noopener");
  };

  return (
    <dialog
      ref={dialog}
      className={`${styles.dialog} ${className ?? ""}`}
      aria-label="Search this site"
      onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
    >
      <div className={styles.box}>
        <div className={styles.field}>
          <Search size={22} aria-hidden="true" />
          <input
            ref={input}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="search-results"
            aria-activedescendant={results.length ? `result-${active}` : undefined}
            aria-label="Search skills, projects and pages"
            placeholder="Try Python or Stripe"
            autoComplete="off"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                const step = e.key === "ArrowDown" ? 1 : -1;
                if (results.length) setActive((active + step + results.length) % results.length);
              }
              if (e.key === "Enter") {
                e.preventDefault();
                go(results[active]);
              }
            }}
          />
          <button type="button" onClick={() => dialog.current?.close()}>
            Close
          </button>
        </div>
        <ul id="search-results" role="listbox" aria-label="Results">
          {results.map((entry, i) => (
            <li
              key={`${entry.kind}-${entry.title}`}
              id={`result-${i}`}
              role="option"
              aria-selected={i === active}
              onPointerMove={() => setActive(i)}
              onClick={() => go(entry)}
            >
              <span className={styles.kind}>{entry.kind}</span>
              <span className={styles.text}>
                <strong>{entry.title}</strong>
                <span>{entry.detail}</span>
              </span>
              <ArrowRight size={18} aria-hidden="true" />
            </li>
          ))}
        </ul>
        <p role="status">{results.length ? "" : `Nothing here for “${query}” yet. Try a tool, a project or a page.`}</p>
      </div>
    </dialog>
  );
};
