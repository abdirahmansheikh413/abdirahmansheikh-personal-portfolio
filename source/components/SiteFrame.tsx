import type { ReactNode } from "react";
import { Menu, Search } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { siteData } from "../helpers/siteData";
import { BigWord } from "./BigWord";
import { Entrance } from "./Entrance";
import { KeySounds } from "./KeySounds";
import { SiteSearch, openSearch } from "./SiteSearch";
import { Traces } from "./Traces";
import styles from "./SiteFrame.module.css";

const pages = [
  ["/", "Home"],
  ["/about", "About"],
  ["/work", "Work"],
  ["/projects", "Projects"],
  ["/contact", "Contact"],
];

/** Header, page and footer shared by every page. */
export const SiteFrame = ({ children }: { children?: ReactNode }) => (
  <div className={styles.frame}>
    <Entrance />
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
        <div className={styles.tools}>
          <KeySounds />
          <button type="button" className={styles.search} onClick={() => openSearch()}>
            <Search size={18} aria-hidden="true" /> Search
          </button>
          <button type="button" className={styles.menu} onClick={() => openSearch()}>
            <Menu size={20} aria-hidden="true" /> Menu
          </button>
        </div>
      </div>
    </header>
    <SiteSearch />
    <main id="main">{children}</main>
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p>© 2026 Abdirahman Sheikh, Tucker, GA.</p>
        <p>
          <a href={`mailto:${siteData.email}`}>Email</a>
          <a href={siteData.linkedin}>LinkedIn</a>
          <a href={siteData.github}>GitHub</a>
        </p>
      </div>
    </footer>
  </div>
);

type PageHeaderProps = {
  /** The page name, set as large as the screen allows. */
  word: string;
  title: string;
  color: "blue" | "red" | "white";
  children?: ReactNode;
};

/** The full-color band that opens every page except Home. */
export const PageHeader = ({ word, title, color, children }: PageHeaderProps) => (
  <div className={`${styles.band} ${styles[color]}`}>
    <h1>
      <Traces />
      <BigWord lines={[word]} max="19rem" />
    </h1>
    <div className={styles.lede}>
      <p className={styles.title}>{title}</p>
      <div>{children}</div>
    </div>
  </div>
);
