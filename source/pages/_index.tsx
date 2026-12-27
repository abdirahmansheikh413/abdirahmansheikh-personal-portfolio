import { Download } from "lucide-react";
import { Link } from "react-router-dom";
import { ApproachLine } from "../components/ApproachLine";
import { Button } from "../components/Button";
import { PatchPanel } from "../components/PatchPanel";
import { SignalHero } from "../components/SignalHero";
import { siteData } from "../helpers/siteData";
import styles from "./_index.module.css";

const IndexPage = () => (
  <>
    <title>Abdirahman Sheikh: automation, AI and connected systems</title>
    <meta
      name="description"
      content="Abdirahman Sheikh connects the systems a business already runs on. AI, automation and systems integration from a Computer Information Systems senior at Georgia State."
    />

    <section className={styles.hero}>
      <SignalHero />
      <div className={styles.intro}>
        <h1>I connect the systems a business already runs on.</h1>
        <div>
          <p>
            <strong>AI, automation and systems integration.</strong> Computer Information Systems at Georgia State,
            concentrating in Digital Innovation &amp; Business Transformation.
          </p>
          <p>
            Most work inside a company is manual. Its systems don’t talk to each other, and its software rarely bends to
            the person using it. I build the pipelines, integrations and AI tools that close both gaps.
          </p>
          <div className={styles.actions}>
            <Button asChild size="lg" variant="outline">
              <Link to="/projects">See the work</Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className={styles.ghost}>
              <a href={siteData.resume} download="Abdirahman_Sheikh_Resume.pdf">
                <Download aria-hidden="true" /> Résumé
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>

    <section className={`${styles.section} ${styles.panel}`}>
      <h2>Pick a job. See what I built for it.</h2>
      <PatchPanel />
    </section>

    <section className={styles.glance} aria-label="At a glance">
      <img src={siteData.headshot} alt="Portrait of Abdirahman Sheikh" width={900} height={900} />
      <dl>
        {siteData.glance.map(([term, text]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </section>

    <section aria-labelledby="bring">
      <div className={styles.section}>
        <h2 id="bring">What I’d bring to your team</h2>
      </div>
      {siteData.reasons.map((reason) => (
        <article key={reason.claim} className={styles.claim}>
          <h3>{reason.claim}</h3>
          <div>
            <p>{reason.proof}</p>
            <Link to={reason.to}>{reason.label}</Link>
          </div>
        </article>
      ))}
    </section>

    <section className={styles.section}>
      <h2>How I approach a problem</h2>
      <ApproachLine />
    </section>

    <section className={styles.now}>
      <div className={styles.section}>
        <h2>Still building</h2>
        <p className={styles.lead}>
          I’m a senior, not a finished product. I’d rather show what’s in progress than pretend the work is done, so
          here’s the honest state of things.
        </p>
        <dl>
          {siteData.focus.map(([term, text]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
        <p className={styles.tools}>
          <strong>Tools I use:</strong> {siteData.tools.join(", ")}.
        </p>
      </div>
    </section>

    <section className={styles.quote}>
      <blockquote>
        I spent an earlier part of my life learning how to adapt to systems that weren’t built for me. Now I build
        systems that adapt to people.
      </blockquote>
      <p>The thread through everything I build</p>
      <div className={styles.actions}>
        <Button asChild size="lg" variant="outline">
          <Link to="/contact">Get in touch</Link>
        </Button>
        <Button asChild size="lg" variant="ghost" className={styles.ghost}>
          <Link to="/story">Read my story</Link>
        </Button>
      </div>
    </section>
  </>
);

export default IndexPage;
