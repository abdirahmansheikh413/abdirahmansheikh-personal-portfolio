import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { PageHeader } from "../components/SiteFrame";
import { siteData } from "../helpers/siteData";
import { useScrollReveal } from "../helpers/useScrollReveal";
import styles from "./story.module.css";

const noise =
  "M0 60 L18 58 L30 22 L41 96 L52 34 L63 108 L75 12 L88 84 L100 40 L112 104 L126 18 L138 92 L150 48 L163 110 L176 26 L190 88 L203 14 L216 78 L229 44 L242 106 L256 20 L269 90 L282 36 L295 100 L310 28 L324 82 L338 16 L352 94 L366 50 L380 102 L394 30 L408 86 L424 24 L438 98 L452 42 L466 80 L480 60 L600 60";
const quiet = "M0 60 L600 60";
const signal =
  "M0 60 L90 60 C110 60 115 20 135 20 S160 100 180 100 S205 60 225 60 L300 60 C320 60 325 20 345 20 S370 100 390 100 S415 60 435 60 L600 60";
const rise = "M0 100 C 220 100 360 90 600 12";

/** Each chapter's line draws itself as you reach it. */
const Line = ({ d, className }: { d: string; className?: string }) => {
  const reveal = useScrollReveal({ threshold: 0.4 });
  return (
    <div ref={reveal} className={`${styles.line} ${className ?? ""}`}>
      <svg viewBox="0 0 600 120" preserveAspectRatio="none" aria-hidden="true">
        <path d={d} />
      </svg>
    </div>
  );
};

const StoryPage = () => (
  <>
    <title>My story: Abdirahman Sheikh</title>
    <meta
      name="description"
      content="The hardest chapter became the foundation. How Abdirahman Sheikh went from noise to signal."
    />
    <PageHeader title="Eleven years clear">
      <p>The hardest chapter became the foundation. My story fits on one line. Follow it down. It starts as noise.</p>
    </PageHeader>

    <div className={styles.story}>
      <section>
        <Line d={noise} className={styles.noise} />
        <p className={styles.when}>Age six</p>
        <h2>Noise</h2>
        <p>
          I survived a serious brain injury as a baby. At six, the seizures began: bursts of electrical signal that
          didn’t ask permission.
        </p>
      </section>

      <section>
        <Line d={quiet} />
        <p className={styles.when}>2015</p>
        <h2>Quiet</h2>
        <p>
          Then came surgery. <strong>I’ve been seizure-free ever since.</strong>
        </p>
        <figure>
          <img src={siteData.storyPhotos[0]} alt="Recovering in hospital after surgery, 2015" width={760} height={760} loading="lazy" />
          <img src={siteData.storyPhotos[1]} alt="Awake in recovery, days after surgery, 2015" width={760} height={760} loading="lazy" />
          <figcaption>Days after surgery</figcaption>
        </figure>
      </section>

      <section>
        <Line d={signal} className={styles.live} />
        <p className={styles.when}>Now</p>
        <h2>Signal</h2>
        <p>
          I still think about signals that don’t get through. These days they run between business systems, and fixing
          them is my job. The company is even called <strong>North Star Signals</strong>.
        </p>
        <p>
          On campus I proctor exams at the <strong>Access &amp; Accommodations Center</strong>, for students who learn
          differently. So do I. It’s why I ask who a system leaves out before I ask what it can do.
        </p>
        <figure className={styles.single}>
          <img src={siteData.today} alt="Abdirahman Sheikh today" width={760} height={760} loading="lazy" />
        </figure>
      </section>

      <section>
        <Line d={rise} className={styles.live} />
        <p className={styles.when}>August 2027</p>
        <h2>This is only the beginning of something big.</h2>
        <p>
          I graduate from Georgia State, then go build with cloud, AI and automation. Faith, service and discipline come
          with me.
        </p>
        <Button asChild size="lg">
          <Link to="/projects">See what I’ve built</Link>
        </Button>
      </section>
    </div>
  </>
);

export default StoryPage;
