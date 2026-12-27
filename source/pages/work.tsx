import { PageHeader } from "../components/SiteFrame";
import { Row } from "../components/Row";
import { siteData } from "../helpers/siteData";
import styles from "./work.module.css";

const WorkPage = () => (
  <>
    <title>Work and skills: Abdirahman Sheikh</title>
    <meta
      name="description"
      content="Abdirahman Sheikh’s experience at North Star Signals and Georgia State, the tools he works with and where he used them, and his education."
    />
    <PageHeader word="Work" title="Where it’s been tested">
      <p>
        CIS student (Digital Innovation) at Georgia State University. I build practical technical solutions: automation
        pipelines, REST API integrations, AI-powered tools and analytics dashboards, with hands-on experience across
        enterprise SaaS platforms, secure data migration and IT systems.
      </p>
    </PageHeader>

    <div className={styles.page}>
      <section>
        <h2>Experience</h2>
        {siteData.jobs.map((job) => (
          <Row key={job.role} title={job.role} meta={[job.place, job.when]}>
            <ul>
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </Row>
        ))}
        <blockquote>
          I work at Georgia State’s Access &amp; Accommodations Center, helping students who learn differently get what
          they need to succeed. I know that fight from the inside.
        </blockquote>
      </section>

      <section>
        <h2>What I work with, and where I used it</h2>
        {siteData.toolkit.map((group) => (
          <Row key={group.name} title={group.name}>
            <dl>
              {group.items.map(([skill, where]) => (
                <div key={skill}>
                  <dt>{skill}</dt>
                  <dd>{where}</dd>
                </div>
              ))}
            </dl>
          </Row>
        ))}
        <p>
          <strong>Also used:</strong> SQL, MySQL, JavaScript, Git, Power BI, Tableau, PowerApps, WordPress, Wix,
          HTML/CSS, Microsoft 365.
        </p>
      </section>

      <section>
        <h2>Education</h2>
        <Row
          title="B.B.A., Computer Information Systems"
          meta={["Georgia State University, Atlanta, Georgia", "Expected August 2027"]}
        >
          <p>J. Mack Robinson College of Business</p>
          <p>
            <strong>Concentration:</strong> Digital Innovation &amp; Business Transformation
          </p>
        </Row>
        <Row title="A.S., Core Curriculum" meta={["Georgia State University", "Conferred Summer 2026"]}>
          <p>Business Administration Pathway</p>
        </Row>
      </section>
    </div>
  </>
);

export default WorkPage;
