import { ContactForm } from "../components/ContactForm";
import { PageHeader } from "../components/SiteFrame";
import { siteData } from "../helpers/siteData";
import styles from "./contact.module.css";

const ContactPage = () => (
  <>
    <title>Contact Abdirahman Sheikh</title>
    <meta
      name="description"
      content="Get in touch with Abdirahman Sheikh about full-time roles and internships in cloud automation, solutions engineering and AI development."
    />
    <PageHeader title="Let’s build something">
      <p>
        I’m looking for full-time roles and internships where I can build with AI, automation and business systems: cloud
        automation, solutions engineering, AI development or technical analyst work. Based in Atlanta and graduating
        August 2027. Open to Washington, D.C. and relocation.
      </p>
    </PageHeader>
    <div className={styles.page}>
      <section>
        <h2>Get in touch</h2>
        <dl>
          <div>
            <dt>Email</dt>
            <dd><a href={`mailto:${siteData.email}`}>{siteData.email}</a></dd>
          </div>
          <div>
            <dt>LinkedIn</dt>
            <dd><a href={siteData.linkedin} target="_blank" rel="noopener">Connect with me</a></dd>
          </div>
          <div>
            <dt>GitHub</dt>
            <dd><a href={siteData.github} target="_blank" rel="noopener">abdirahmansheikh413</a></dd>
          </div>
          <div>
            <dt>Handshake</dt>
            <dd><a href={siteData.handshake} target="_blank" rel="noopener">View my profile</a></dd>
          </div>
          <div>
            <dt>Résumé</dt>
            <dd><a href={siteData.resume} download="Abdirahman_Sheikh_Resume.pdf">Download PDF</a></dd>
          </div>
        </dl>
      </section>
      <section>
        <h2>Send a message</h2>
        <ContactForm />
      </section>
    </div>
  </>
);

export default ContactPage;
