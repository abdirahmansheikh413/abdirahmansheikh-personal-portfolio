import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "../components/SiteFrame";
import { Row } from "../components/Row";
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
      <PageHeader title="Things I’ve built">
        <p>Filter by focus area to see how I apply automation, AI and analytics to meaningful problems.</p>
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
          <Row key={p.id} id={p.id} title={p.name} meta={[p.title, p.role]}>
            {p.note && <p className={styles.note}>{p.note}</p>}
            <p>{p.story}</p>
            {p.image && (
              <a className={styles.shot} href={p.image.src} target="_blank" rel="noopener" aria-label="Open the n8n workflow screenshot full size">
                <img src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height} loading="lazy" />
              </a>
            )}
            <p className={styles.tools}>{p.tools.join(", ")}</p>
            {p.link && (
              <a className={styles.link} href={p.link.href} target="_blank" rel="noopener">
                {p.link.label} <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            )}
          </Row>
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
