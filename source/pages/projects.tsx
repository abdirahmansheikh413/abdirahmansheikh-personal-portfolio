import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "../components/SiteFrame";
import { Row } from "../components/Row";
import { SignalWord } from "../components/SignalWord";
import { siteData } from "../helpers/siteData";
import styles from "./projects.module.css";

const ProjectsPage = () => {
  return (
    <>
      <title>Projects: Abdirahman Sheikh</title>
      <meta
        name="description"
        content="Four systems by Abdirahman Sheikh that move information where it needs to go: a fleet platform, an outreach platform, a booking system and an AI recap generator."
      />
      <PageHeader word="Projects" title="What I’ve built">
        <p>Four jobs that were slow or manual, and the system I built for each one.</p>
      </PageHeader>

      <div className={styles.page}>
        {siteData.projects.map((p) => (
          <article key={p.id} id={p.id} className={styles.project}>
            <h2>{p.name}</h2>
            <div className={styles.visual}>
              {p.image ? (
                <a href={p.link?.href ?? p.image.src} target="_blank" rel="noopener">
                  <img
                    src={p.image.src}
                    alt={p.image.alt}
                    width={p.image.width}
                    height={p.image.height}
                    loading="lazy"
                  />
                </a>
              ) : (
                <div className={`${styles.drawn}`}>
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

        <section>
          <h2 className={styles.earlier}>Earlier work</h2>
          {siteData.earlier.map((p) => (
            <Row key={p.id} id={p.id} title={p.name} meta={[p.title, p.tools.join(", ")]}>
              <p>
                {p.hook} {p.story}
              </p>
              <ul>
                {p.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {p.image && (
                <a className={styles.link} href={p.image.src} target="_blank" rel="noopener">
                  See the workflow <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              )}
            </Row>
          ))}
          <p>
            Also: Power BI and Tableau dashboards, a WordPress site for a local business, and an IT setup project
            covering cloud backups, VPN and staff training.
          </p>
        </section>
      </div>
    </>
  );
};

export default ProjectsPage;
