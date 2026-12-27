import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { SignalWord } from "../components/SignalWord";
import { PageHeader } from "../components/SiteFrame";
import { siteData } from "../helpers/siteData";
import styles from "./about.module.css";

const red = [255, 79, 109];
const blue = [143, 176, 255];

/** Stays beside the sections and clears as you read, from red to blue. */
const ClearingWord = ({ clarity }: { clarity: number }) => (
  <div className={styles.word}>
    <SignalWord word="Signal" clarity={clarity} from={red} to={blue} />
  </div>
);

const AboutPage = () => {
  const chapters = useRef<HTMLDivElement>(null);
  const [clarity, setClarity] = useState(0);

  useEffect(() => {
    const read = () => {
      const box = chapters.current?.getBoundingClientRect();
      if (!box) return;
      const start = window.innerHeight * 0.55;
      setClarity(Math.min(1, Math.max(0, (start - box.top) / (box.height * 0.62))));
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, []);

  return (
    <>
      <title>About Abdirahman Sheikh</title>
      <meta
        name="description"
        content="From IT support to systems integration: how Abdirahman Sheikh got here, and where he is going after Georgia State."
      />
      <PageHeader title="How I got here">
        <p>I started in IT support. Now I connect business systems, automate the work between them, and finish my degree.</p>
      </PageHeader>

      <div className={styles.layout}>
        <ClearingWord clarity={clarity} />
        <div ref={chapters} className={styles.story}>
          <section>
            <p className={styles.when}>Summer 2025</p>
            <h2>IT support</h2>
            <p>
              At AMH Taxes &amp; Accounting I migrated five years of secure tax records with{" "}
              <strong>zero data loss</strong>, fixed hardware and software problems, and set up the office’s wireless
              printers.
            </p>
          </section>

          <section>
            <p className={styles.when}>February 2026</p>
            <h2>Systems integration</h2>
            <p>
              I joined North Star Signals as an intern and was <strong>promoted to Junior GTM Engineer</strong>. I
              connect Salesforce, HubSpot, Apollo and Clay through their APIs, and automate the steps in between.
            </p>
            <p>I also led development of the outreach platform that replaced a paid vendor there.</p>
          </section>

          <section>
            <p className={styles.when}>March 2026</p>
            <h2>Confidential records</h2>
            <p>
              At Georgia State’s Access &amp; Accommodations Center I proctor exams and handle student records under{" "}
              <strong>FERPA</strong> and the university’s privacy rules.
            </p>
          </section>

          <section>
            <p className={styles.when}>August 2027</p>
            <h2>What’s next</h2>
            <p>
              I graduate from Georgia State with a B.B.A. in Computer Information Systems. I want to keep building with
              cloud, AI and automation.
            </p>
            <figure className={styles.single}>
              <img src={siteData.headshot} alt="Abdirahman Sheikh" width={900} height={900} loading="lazy" />
            </figure>
            <Button asChild size="lg">
              <Link to="/projects">See what I’ve built</Link>
            </Button>
          </section>
        </div>
      </div>
    </>
  );
};

export default AboutPage;
