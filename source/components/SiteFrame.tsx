import type { ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";
import { siteData } from "../helpers/siteData";
import { useTuneIn } from "../helpers/useTuneIn";
import { SignalWord } from "./SignalWord";
import styles from "./SiteFrame.module.css";

const pages = [
  ["/", "Home"],
  ["/story", "Story"],
  ["/work", "Work"],
  ["/projects", "Projects"],
  ["/contact", "Contact"],
];

/** Header, page and footer shared by every page. */
export const SiteFrame = ({ children }: { children?: ReactNode }) => (
  <div className={styles.frame}>
    <a href="#main" className={styles.skip}>
      Skip to content
    </a>
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.home}>
          Abdirahman Sheikh
        </Link>
        <nav aria-label="Main">
          {pages.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => (isActive ? styles.current : "")}>
              {label}
            </NavLink>
          ))}
          <a className={styles.resume} href={siteData.resume} download="Abdirahman_Sheikh_Resume.pdf">
            Résumé
          </a>
        </nav>
      </div>
    </header>
    <main id="main">{children}</main>
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p>© 2026 Abdirahman Sheikh, Tucker, GA. The story continues.</p>
        <p>
          <a href={`mailto:${siteData.email}`}>Email</a>
          <a href={siteData.linkedin}>LinkedIn</a>
          <a href={siteData.github}>GitHub</a>
        </p>
      </div>
    </footer>
  </div>
);

const TunedWord = ({ word }: { word: string }) => {
  const [clarity] = useTuneIn(1700);
  return <SignalWord word={word} clarity={clarity} />;
};

/** The blue band that opens every page except Home. Its word tunes in as you arrive. */
export const PageHeader = ({ title, word, children }: { title: string; word?: string; children?: ReactNode }) => (
  <div className={styles.band}>
    {word && (
      <div className={styles.word}>
        <TunedWord word={word} />
      </div>
    )}
    <div className={`${styles.inner} ${styles.lede} ${word ? "" : styles.tall}`}>
      <h1>{title}</h1>
      <div>{children}</div>
    </div>
  </div>
);
