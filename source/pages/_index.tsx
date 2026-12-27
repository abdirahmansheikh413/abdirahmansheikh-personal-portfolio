import { Download } from "lucide-react";
import { Link } from "react-router-dom";
import { ApproachLine } from "../components/ApproachLine";
import { Button } from "../components/Button";
import { Chapter } from "../components/Chapter";
import { PatchPanel } from "../components/PatchPanel";
import { SignalHero } from "../components/SignalHero";
import { SkillSearch } from "../components/SkillSearch";
import { siteData } from "../helpers/siteData";
import styles from "./_index.module.css";

const red = [255, 79, 109];

const IndexPage = () => (
  <>
    <title>Abdirahman Sheikh: systems integration and automation</title>
    <meta
      name="description"
      content="I grew up with signals that misfired. Now I fix the ones that get lost between business systems. Abdirahman Sheikh, systems integration and automation, Atlanta."
    />

    <section className={styles.hero}>
      <SignalHero />
      <div className={styles.intro}>
        <div>
          <h2 className={styles.lead}>Clear since 2015.</h2>
          <p className={styles.silver}>
            I grew up with signals that misfired. Now I fix the ones that get lost between business systems.
          </p>
        </div>
        <div>
          <p>
            I’m a Computer Information Systems senior at Georgia State. I do systems integration and automation: the
            pipelines, integrations and AI tools that get information where it needs to go.
          </p>
          <div className={styles.actions}>
            <Button asChild size="lg" variant="outline">
              <Link to="/projects">See the work</Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className={styles.ghost}>
              <Link to="/story">Read the story</Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className={styles.ghost}>
              <a href={siteData.resume} download="Abdirahman_Sheikh_Resume.pdf">
                <Download aria-hidden="true" /> Résumé
              </a>
            </Button>
          </div>
        </div>
      </div>
      <SkillSearch className={styles.find} />
    </section>

    <Chapter
      word="Noise"
      clarity={0.84}
      color={red}
      line="#7a2a48"
      statement="Most work inside a company is manual, because its systems don’t talk to each other."
    >
      <ul className={styles.lost}>
        {siteData.projects.map((p) => (
          <li key={p.id}>{p.lost}</li>
        ))}
      </ul>
    </Chapter>

    <Chapter word="Quiet" statement="Before I build, I trace the signal from the business problem to the outcome.">
      <ApproachLine />
    </Chapter>

    <Chapter word="Signal" statement="Then I connect it. Pick a job and see what got through.">
      <PatchPanel />
    </Chapter>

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
