import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "../components/SiteFrame";
import { SignalWord } from "../components/SignalWord";
import { siteData } from "../helpers/siteData";
import styles from "./projects.module.css";

const filters = [
  ["all", "All"],
  ["ai", "AI & automation"],
  ["web", "Full-stack"],
] as const;

const ProjectsPage = () => {
  const [filter, setFilter] = useState<(typeof filters)[number][0]>("all");
  const shown = siteData.projects.filter((p) => filter === "all" || p.kind === filter);

  return (
    <>
      <title>Projects: Abdirahman Sheikh</title>
      <meta
        name="description"
        content="Six projects by Abdirahman Sheikh: a fleet platform, an outreach platform, a booking system and three AI tools, with links to the live ones."
      />
      <PageHeader word="Built" title="Things I’ve built">
        <p>Six projects, and the everyday problem each one takes on. Filter by focus area, or just scroll.</p>
      </PageHeader>

      <div className={styles.page}>
        <div className={styles.filters} role="group" aria-label="Filter projects">
          {filters.map(([value, label]) => (
            <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>
              {label}
            </button>
          ))}
        </div>

        {shown.map((p) => (
          <article key={p.id} id={p.id} className={styles.project}>
            <h2>{p.name}</h2>
            <div className={styles.visual}>
              {p.image ? (
                <a href={p.link?.href ?? p.image.src} target="_blank" rel="noopener">
                  <img src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height} loading="lazy" />
                </a>
              ) : (
                <div className={`${styles.drawn} ${p.id === "recipe" ? styles.red : ""}`}>
                  <SignalWord word={p.word ?? p.name} clarity={1} inset={0.05} />
                </div>
              )}
            </div>
            <div className={styles.text}>
              <p className={styles.hook}>{p.hook}</p>
              <p>{p.story}</p>
              {p.note && <p className={styles.note}>{p.note}</p>}
              <ul>
                {p.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className={styles.tools}>
                {p.title}. {p.role}. {p.tools.join(", ")}.
              </p>
              {p.link && (
                <a className={styles.link} href={p.link.href} target="_blank" rel="noopener">
                  {p.link.label} <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        ))}

        <p>
          <strong>Earlier work:</strong> Power BI and Tableau dashboards, a WordPress site for a local business, and an
          IT setup project covering cloud backups, VPN and staff training.
        </p>
      </div>
    </>
  );
};

export default ProjectsPage;
