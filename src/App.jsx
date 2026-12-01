import { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Loading from "./components/Loading";
import { NavigationProvider, useNavigation } from "./context/NavigationContext";
import { ThemeProvider } from "./context/ThemeContext";
import {
  SITE_URL,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_DESCRIPTION,
} from "./config/site";

const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Education = lazy(() => import("./pages/Education"));
const Experience = lazy(() => import("./pages/Experience"));
const Skills = lazy(() => import("./pages/Skills"));
const Projects = lazy(() => import("./pages/Projects"));
const Certificates = lazy(() => import("./pages/Certificates"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));
const AskEliyasChat = lazy(() => import("./components/AskEliyasChat"));

const pageMeta = {
  "/": {
    title: `${SITE_NAME} - ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
  },
  "/about": {
    title: `About - ${SITE_NAME} | Software Engineer`,
    description:
      "Learn about Eliyas Siyum Biratu — BSc Software Engineering (Distinction, 2026) from ASTU, Super Administrator at Ola Trading PLC, with OSE and INSA internships.",
  },
  "/projects": {
    title: `Projects - ${SITE_NAME} | Systems, APIs & AI Portfolio`,
    description:
      "Explore projects by Eliyas Siyum including ERP Fleet & Maintenance System, E-School Management System, Contextual AI Assistant (RAG), Skill Swap, and Linux/Wireshark labs.",
  },
  "/skills": {
    title: `Skills - ${SITE_NAME} | Spring Boot, Django, FastAPI, React & Linux`,
    description:
      "Technical skills — Java Spring Boot, Django, FastAPI, Laravel, React, Next.js, PostgreSQL, MySQL, Linux, Wireshark, AWS, and RAG/LLM integration.",
  },
  "/experience": {
    title: `Experience - ${SITE_NAME} | Ola Trading PLC, OSE & INSA`,
    description:
      "Professional experience as Software & IT Professional (Super Administrator) at Ola Trading PLC, plus internships at Oromia Seed Enterprise and INSA Ethiopia.",
  },
  "/education": {
    title: `Education - ${SITE_NAME} | BSc Software Engineering (Distinction)`,
    description:
      "Educational background — BSc Software Engineering (Distinction, 2026) at Adama Science and Technology University, CGPA 3.33, Major GPA 3.47, Exit Exam 71.25%.",
  },
  "/certificates": {
    title: `Certificate - ${SITE_NAME} | BSc Software Engineering (Distinction)`,
    description:
      "Academic credential — BSc Software Engineering (Distinction, 2026) from Adama Science and Technology University (ASTU), Ethiopia.",
  },
  "/contact": {
    title: `Contact - ${SITE_NAME} | Get in Touch`,
    description:
      "Get in touch with Eliyas Siyum Biratu for software engineering roles and collaborations. Based in Addis Ababa, Ethiopia.",
  },
};

function SEOUpdater() {
  const location = useLocation();

  useEffect(() => {
    const meta = pageMeta[location.pathname] || {
      title: `${SITE_NAME} - Backend Developer`,
      description: SITE_DESCRIPTION,
    };

    document.title = meta.title;

    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute("content", meta.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", meta.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", meta.description);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl)
      ogUrl.setAttribute("content", `${SITE_URL}${location.pathname}`);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical)
      canonical.setAttribute("href", `${SITE_URL}${location.pathname}`);
  }, [location]);

  return null;
}

function ActiveSectionSync() {
  const location = useLocation();
  const { setActivePath } = useNavigation();

  useEffect(() => {
    if (location.pathname === "/" && location.hash) {
      const targetId = location.hash.replace("#", "");
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 80);
      setActivePath(`/${location.hash}`);
      return () => window.clearTimeout(timer);
    }

    if (location.pathname === "/") {
      setActivePath("/");
      return undefined;
    }

    window.scrollTo({ top: 0, behavior: "instant" });
    setActivePath(location.pathname);
    return undefined;
  }, [location.pathname, location.hash, setActivePath]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
      <NavigationProvider>
        <SEOUpdater />
        <ActiveSectionSync />
        <div className="app-shell theme-text">
          <Navbar />
          <main className="app-main">
            <Suspense fallback={<Loading />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/education" element={<Education />} />
                <Route path="/experience" element={<Experience />} />
                <Route path="/skills" element={<Skills />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/certificates" element={<Certificates />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
          <Suspense fallback={null}>
            <AskEliyasChat />
          </Suspense>
        </div>
      </NavigationProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
