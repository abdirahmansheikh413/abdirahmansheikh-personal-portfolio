import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { SignalWord } from "../components/SignalWord";
import { PageHeader } from "../components/SiteFrame";
import { siteData } from "../helpers/siteData";
import styles from "./story.module.css";

const red = [255, 79, 109];
const blue = [143, 176, 255];

/** Stays beside the chapters and clears as you read, from red noise to a blue signal. */
const ClearingWord = ({ clarity }: { clarity: number }) => (
  <div className={styles.word}>
    <SignalWord word="Clear" clarity={clarity} from={red} to={blue} />
  </div>
);

const StoryPage = () => {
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
      <title>My story: Abdirahman Sheikh</title>
      <meta
        name="description"
        content="The hardest chapter became the foundation. How Abdirahman Sheikh went from noise to signal."
      />
      <PageHeader title="From noise to signal">
        <p>The hardest chapter became the foundation. My story is a signal. Follow it down. It starts as noise.</p>
      </PageHeader>

      <div className={styles.layout}>
        <ClearingWord clarity={clarity} />
        <div ref={chapters} className={styles.story}>
          <section>
            <p className={styles.when}>Age six</p>
            <h2>Noise</h2>
            <p>
              I survived a serious brain injury as a baby. At six, the seizures began: bursts of electrical signal that
              didn’t ask permission.
            </p>
          </section>

          <section>
            <p className={styles.when}>2015</p>
            <h2>Quiet</h2>
            <p>
              Then came surgery. <strong>I’ve been seizure-free ever since.</strong>
            </p>
            <figure>
              <img
                src={siteData.storyPhotos[0]}
                alt="Recovering in hospital after surgery, 2015"
                width={760}
                height={760}
                loading="lazy"
              />
              <img
                src={siteData.storyPhotos[1]}
                alt="Awake in recovery, days after surgery, 2015"
                width={760}
                height={760}
                loading="lazy"
              />
              <figcaption>Days after surgery</figcaption>
            </figure>
          </section>

          <section>
            <p className={styles.when}>Now</p>
            <h2>Signal</h2>
            <p>
              I still think about signals that don’t get through. These days they run between business systems, and
              fixing them is my job. The company is even called <strong>North Star Signals</strong>.
            </p>
            <p>
              On campus I proctor exams at the <strong>Access &amp; Accommodations Center</strong>, for students who
              learn differently. So do I. It’s why I ask who a system leaves out before I ask what it can do.
            </p>
            <figure className={styles.single}>
              <img src={siteData.today} alt="Abdirahman Sheikh today" width={760} height={760} loading="lazy" />
            </figure>
          </section>

          <section>
            <p className={styles.when}>August 2027</p>
            <h2>This is only the beginning of something big.</h2>
            <p>
              I graduate from Georgia State, then go build with cloud, AI and automation. Faith, service and discipline
              come with me.
            </p>
            <Button asChild size="lg">
              <Link to="/projects">See what I’ve built</Link>
            </Button>
          </section>
        </div>
      </div>
    </>
  );
};

export default StoryPage;
