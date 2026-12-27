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
      content="Abdirahman Sheikh connects the systems a business already runs on: integrations, automation and AI tools. Computer Information Systems senior at Georgia State, Atlanta."
    />

    <section className={styles.hero}>
      <SignalHero />
      <div className={styles.intro}>
        <div>
          <h2 className={styles.lead}>I get systems talking.</h2>
          <p className={styles.silver}>
            Information gets lost between the tools a team uses. I build the connections that carry it through.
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
              <Link to="/about">About me</Link>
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
      word="Problem"
      clarity={0.92}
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

    <Chapter word="Process" statement="Before I build, I trace the work from the business problem to the outcome.">
      <ApproachLine />
    </Chapter>

    <Chapter word="Result" statement="Then I connect it. Pick a job and see what I built for it.">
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
      <h2>I build systems that adapt to people.</h2>
      <p>Tell me about the ones your team works with.</p>
      <div className={styles.actions}>
        <Button asChild size="lg" variant="outline">
          <Link to="/contact">Get in touch</Link>
        </Button>
        <Button asChild size="lg" variant="ghost" className={styles.ghost}>
          <Link to="/work">See my experience</Link>
        </Button>
      </div>
    </section>
  </>
);

export default IndexPage;
