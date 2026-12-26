import type { ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";
import { siteData } from "../helpers/siteData";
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

/** The blue band that opens every page except Home, with a cable plugging in along its edge. */
export const PageHeader = ({ title, children }: { title: string; children?: ReactNode }) => (
  <div className={styles.band}>
    <div className={styles.inner}>
      <h1>{title}</h1>
      {children}
    </div>
    <svg viewBox="0 0 1200 80" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 18 C 260 100 520 -10 760 34 S 1090 78 1200 30" />
    </svg>
  </div>
);
