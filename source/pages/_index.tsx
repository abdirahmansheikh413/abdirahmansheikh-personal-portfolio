import { ArrowUpRight, Download } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { ContactForm } from "../components/ContactForm";
import { PatchPanel } from "../components/PatchPanel";
import { siteData } from "../helpers/siteData";
import styles from "./_index.module.css";

const lead = siteData.projects.slice(0, 3);
const tools = siteData.projects.slice(3);

const IndexPage = () => (
  <>
    <title>Abdirahman Sheikh: automation, AI and connected systems</title>
    <meta
      name="description"
      content="Abdirahman Sheikh connects the systems a business already runs on. Six projects in automation, AI and full-stack software, from a CIS senior at Georgia State."
    />

    <section className={styles.hero}>
      <div className={styles.intro}>
        <img src={siteData.headshot} alt="Abdirahman Sheikh" width={96} height={96} />
        <h1>I connect the systems a business already runs on.</h1>
        <p>
          Most work inside a company is manual because its systems don’t talk to each other. I build the automation,
          integrations and AI tools that close the gap.
        </p>
        <div className={styles.actions}>
          <Button asChild size="lg">
            <a href="#projects">See the projects</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={siteData.resume} download="Abdirahman_Sheikh_Resume.pdf">
              <Download aria-hidden="true" /> Résumé
            </a>
          </Button>
        </div>
      </div>
      <PatchPanel />
    </section>

    <section id="projects" className={styles.section}>
      <h2>Projects</h2>
      {lead.map((p) => (
        <article key={p.id} id={p.id} className={styles.project}>
          <header>
            <h3>{p.name}</h3>
            <p>{p.what}</p>
          </header>
          <div>
            <p className={styles.status}>{p.status}</p>
            <p>{p.story}</p>
            <p className={styles.tools}>{p.tools}</p>
            {p.link && (
              <a className={styles.link} href={p.link.href} target="_blank" rel="noopener">
                {p.link.label} <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            )}
          </div>
        </article>
      ))}
      <h3 className={styles.subhead}>AI tools</h3>
      {tools.map((p) => (
        <article key={p.id} id={p.id} className={`${styles.project} ${styles.small}`}>
          <header>
            <h4>{p.name}</h4>
          </header>
          <div>
            <p>{p.story}</p>
            {p.image && (
              <a href={p.image.src} target="_blank" rel="noopener" aria-label="Open the workflow picture full size">
                <img
                  src={p.image.src}
                  alt={p.image.alt}
                  width={p.image.width}
                  height={p.image.height}
                  loading="lazy"
                />
              </a>
            )}
            <p className={styles.tools}>{p.tools}</p>
            {p.link && (
              <a className={styles.link} href={p.link.href} target="_blank" rel="noopener">
                {p.link.label} <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            )}
          </div>
        </article>
      ))}
    </section>

    <section className={styles.now} aria-labelledby="now">
      <div>
        <h2 id="now">Right now</h2>
        <dl>
          {siteData.now.map(([term, text]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>

    <section id="experience" className={styles.section}>
      <h2>Experience</h2>
      {siteData.jobs.map((job) => (
        <article key={job.role} className={styles.project}>
          <header>
            <h3>{job.role}</h3>
            <p>{job.place}</p>
            <p>{job.when}</p>
          </header>
          <ul>
            {job.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>
      ))}
      <article className={styles.project}>
        <header>
          <h3>Education</h3>
          <p>Georgia State University</p>
        </header>
        <div>
          <p>
            <strong>B.B.A., Computer Information Systems</strong>
            <br />
            Digital Innovation &amp; Business Transformation, J. Mack Robinson College of Business. Expected August 2027.
          </p>
          <p>
            <strong>A.S., Core Curriculum</strong>
            <br />
            Business Administration pathway. Summer 2026.
          </p>
        </div>
      </article>
      <article className={styles.project}>
        <header>
          <h3>Toolkit</h3>
        </header>
        <dl className={styles.toolkit}>
          {siteData.toolkit.map(([term, text]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </article>
    </section>

    <section className={styles.quote}>
      <p>I spent an earlier part of my life learning to adapt to systems that weren’t built for me. Now I build systems that adapt to people.</p>
      <Link to="/story">Read my story</Link>
    </section>

    <section id="contact" className={`${styles.section} ${styles.contact}`}>
      <div>
        <h2>Let’s build something</h2>
        <p>
          Hiring, or stuck with systems that don’t talk to each other? Write to me. I’m in Atlanta and open to
          Washington, D.C. and relocation.
        </p>
        <ul>
          <li><a href={`mailto:${siteData.email}`}>{siteData.email}</a></li>
          <li><a href={siteData.linkedin} target="_blank" rel="noopener">LinkedIn</a></li>
          <li><a href={siteData.github} target="_blank" rel="noopener">GitHub</a></li>
          <li><a href={siteData.handshake} target="_blank" rel="noopener">Handshake</a></li>
          <li><a href={siteData.resume} download="Abdirahman_Sheikh_Resume.pdf">Download my résumé (PDF)</a></li>
        </ul>
      </div>
      <ContactForm />
    </section>
  </>
);

export default IndexPage;
