import { copyFileSync, mkdirSync } from "node:fs";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

const base = "/abdirahmansheikh-personal-portfolio/";

/** Floot serves uploads from /_cdn/static; here they live in public/files. */
const files: Plugin = {
  name: "floot-files",
  enforce: "pre",
  transform: (code, id) =>
    id.endsWith("siteData.tsx") ? code.replaceAll("/_cdn/static/", `${base}files/`) : undefined,
};

/** GitHub Pages has no rewrites, so each page and the 404 get their own copy. */
const pages: Plugin = {
  name: "github-pages",
  closeBundle() {
    for (const page of ["story", "work", "projects", "contact"]) {
      mkdirSync(`docs/${page}`, { recursive: true });
      copyFileSync("docs/index.html", `docs/${page}/index.html`);
    }
    copyFileSync("docs/index.html", "docs/404.html");
  },
};

export default defineConfig({ base, plugins: [files, react(), pages], build: { outDir: "docs" } });
