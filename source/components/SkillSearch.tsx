import { Search } from "lucide-react";
import { openSearch } from "./SiteSearch";
import styles from "./SkillSearch.module.css";

const tries = ["Python", "Stripe", "n8n", "Salesforce"];

/** A way into the site search for someone checking for a skill. */
export const SkillSearch = ({ className }: { className?: string }) => (
  <div className={`${styles.search} ${className ?? ""}`}>
    <button type="button" className={styles.box} onClick={() => openSearch()}>
      <Search size={22} aria-hidden="true" />
      Type a skill, see where I used it
    </button>
    <p>
      Try
      {tries.map((t) => (
        <button key={t} type="button" onClick={() => openSearch(t)}>
          {t}
        </button>
      ))}
    </p>
  </div>
);
