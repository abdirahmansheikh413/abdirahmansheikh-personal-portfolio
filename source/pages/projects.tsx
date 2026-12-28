import { ArrowUpRight } from "lucide-react";
import { BigWord } from "../components/BigWord";
import { PageHeader } from "../components/SiteFrame";
import { Row } from "../components/Row";
import { siteData } from "../helpers/siteData";
import styles from "./projects.module.css";

const ProjectsPage = () => {
  return (
    <>
      <title>Projects: Abdirahman Sheikh</title>
      <meta
        name="description"
        content="Projects by Abdirahman Sheikh: a fleet platform, an outreach platform, a booking system, an AI recap generator and an AWS security lab."
      />
      <PageHeader word="Projects" color="blue" title="Four systems that replace manual work, and one security lab">
        <p>What each one does, how I built it, and where to see it.</p>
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
                  <BigWord lines={[p.word ?? p.name]} />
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
                <a className={styles.shot} href={p.image.src} target="_blank" rel="noopener">
                  <img
                    src={p.image.src}
                    alt={p.image.alt}
                    width={p.image.width}
                    height={p.image.height}
                    loading="lazy"
                  />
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
