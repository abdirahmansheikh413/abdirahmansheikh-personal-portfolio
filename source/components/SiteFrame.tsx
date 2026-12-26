import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { siteData } from "../helpers/siteData";
import styles from "./SiteFrame.module.css";

export const SiteFrame = ({ children }: { children?: ReactNode }) => (
  <div className={styles.frame}>
    <a href="#main" className={styles.skip}>
      Skip to content
    </a>
    <header className={styles.header}>
      <Link to="/" className={styles.home}>
        Abdirahman Sheikh
      </Link>
      <nav aria-label="Main">
        <Link to="/#projects">Projects</Link>
        <Link to="/#experience">Experience</Link>
        <Link to="/story">Story</Link>
        <Link to="/#contact">Contact</Link>
      </nav>
    </header>
    <main id="main">{children}</main>
    <footer className={styles.footer}>
      <p>© 2026 Abdirahman Sheikh, Atlanta, Georgia</p>
      <p>
        <a href={`mailto:${siteData.email}`}>Email</a>
        <a href={siteData.linkedin}>LinkedIn</a>
        <a href={siteData.github}>GitHub</a>
      </p>
    </footer>
  </div>
);
