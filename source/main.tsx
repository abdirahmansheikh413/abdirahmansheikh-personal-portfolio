import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ScrollManager } from "./github/ScrollManager";
import { SiteFrame } from "./components/SiteFrame";
import IndexPage from "./pages/_index";
import StoryPage from "./pages/story";
import WorkPage from "./pages/work";
import ProjectsPage from "./pages/projects";
import ContactPage from "./pages/contact";
import "@fontsource-variable/funnel-display";
import "@fontsource-variable/funnel-sans";
import "./github/reset.css";
import "./base.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollManager />
      <SiteFrame>
        <Routes>
          <Route path="/story" element={<StoryPage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<IndexPage />} />
        </Routes>
      </SiteFrame>
    </BrowserRouter>
  </StrictMode>,
);
