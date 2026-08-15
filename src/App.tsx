import { useEffect } from "react";
import { useRoute, href } from "./lib/router";
import Masthead from "./components/Masthead";
import Footer from "./components/Footer";
import { TornEdge } from "./components/Bits";
import FrontPage from "./pages/FrontPage";
import AboutPage from "./pages/AboutPage";
import SkillsPage from "./pages/SkillsPage";
import ProjectsPage from "./pages/ProjectsPage";
import ProjectArticle from "./pages/ProjectArticle";
import GamesPage from "./pages/GamesPage";
import AchievementsPage from "./pages/AchievementsPage";
import ContactPage from "./pages/ContactPage";
import { getProject } from "./data";

const TITLES: Record<string, string> = {
  "/": "The Suhani Times — Portfolio Gazette of Suhani",
  "/about": "The Backstory — The Suhani Times",
  "/skills": "The Skill Tree — The Suhani Times",
  "/projects": "Front-Page Features — The Suhani Times",
  "/games": "Games & Amusements — The Suhani Times",
  "/achievements": "The Trophy Room — The Suhani Times",
  "/contact": "Classifieds — The Suhani Times",
};

function Retraction() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center">
      <p className="kicker">Erratum · Page missing</p>
      <h1 className="headline mt-3 text-6xl sm:text-7xl">RETRACTION!</h1>
      <p className="font-comic mt-4 text-3xl text-pinkdeep">404 — STORY PULLED FROM THE PRESS</p>
      <p className="deck mt-4 text-lg">
        The page you requested was either never filed, got lost in the pneumatic tube, or was
        eaten by the office printer. The editor has been notified and is taking it very well.
      </p>
      <a className="btn-press mt-8" href={href("/")}>Return to the Front Page →</a>
    </div>
  );
}

export default function App() {
  const path = useRoute();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    const projectSlug = path.startsWith("/projects/") ? path.slice("/projects/".length) : null;
    const project = projectSlug ? getProject(projectSlug) : undefined;
    document.title = project
      ? `${project.title} — The Suhani Times`
      : TITLES[path] ?? "Retraction — The Suhani Times";
  }, [path]);

  let page: React.ReactNode;
  if (path === "/") page = <FrontPage />;
  else if (path === "/about") page = <AboutPage />;
  else if (path === "/skills") page = <SkillsPage />;
  else if (path === "/projects") page = <ProjectsPage />;
  else if (path.startsWith("/projects/") && getProject(path.slice("/projects/".length)))
    page = <ProjectArticle slug={path.slice("/projects/".length)} />;
  else if (path === "/games") page = <GamesPage />;
  else if (path === "/achievements") page = <AchievementsPage />;
  else if (path === "/contact") page = <ContactPage />;
  else page = <Retraction />;

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Masthead path={path} />
      <main key={path} className="page-anim">
        {page}
      </main>
      <div className="mt-4" aria-hidden="true">
        <TornEdge fill="var(--color-ink)" />
      </div>
      <Footer />
    </div>
  );
}
