import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { BigWord } from "../components/BigWord";
import { Button } from "../components/Button";
import { PageHeader } from "../components/SiteFrame";
import { siteData } from "../helpers/siteData";
import styles from "./about.module.css";

const years = ["2025", "2026", "2026", "2027"];
const inks = ["var(--live)", "var(--primary)", "var(--primary)", "var(--on-blue)"];

const AboutPage = () => {
  const chapters = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState(0);

  // The big year belongs to the section being read.
  useEffect(() => {
    const read = () => {
      const sections = [...(chapters.current?.children ?? [])];
      const passed = sections.filter((s) => s.getBoundingClientRect().top < window.innerHeight * 0.5).length;
      setNow(Math.max(0, passed - 1));
      const box = chapters.current?.getBoundingClientRect();
      if (box) {
        const read = (window.innerHeight * 0.5 - box.top) / (box.height * 0.82);
        chapters.current?.style.setProperty("--read", String(Math.min(1, Math.max(0, read))));
      }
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
      <PageHeader word="About" color="red" title="How I got here">
        <p>I started in IT support. Now I connect business systems, automate the work between them, and finish my degree.</p>
      </PageHeader>

      <div className={styles.layout}>
        <div className={styles.year} style={{ color: inks[now] }} aria-hidden="true">
          <BigWord key={years[now]} lines={[years[now]]} />
        </div>
        <div ref={chapters} className={styles.story}>
          <section className={now >= 0 ? styles.lit : undefined}>
            <p className={styles.when}>Summer 2025</p>
            <h2>IT support</h2>
            <p>
              At AMH Taxes &amp; Accounting I migrated five years of secure tax records with{" "}
              <strong>zero data loss</strong>, fixed hardware and software problems, and set up the office’s wireless
              printers.
            </p>
          </section>

          <section className={now >= 1 ? styles.lit : undefined}>
            <p className={styles.when}>February 2026</p>
            <h2>Systems integration</h2>
            <p>
              I joined North Star Signals as an intern and was <strong>promoted to Junior GTM Engineer</strong>. I
              connect Salesforce, HubSpot, Apollo and Clay through their APIs, and automate the steps in between.
            </p>
            <p>I also led development of the outreach platform that replaced a paid vendor there.</p>
          </section>

          <section className={now >= 2 ? styles.lit : undefined}>
            <p className={styles.when}>March 2026</p>
            <h2>Confidential records</h2>
            <p>
              At Georgia State’s Access &amp; Accommodations Center I proctor exams and handle student records under{" "}
              <strong>FERPA</strong> and the university’s privacy rules.
            </p>
          </section>

          <section className={now >= 3 ? styles.lit : undefined}>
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
