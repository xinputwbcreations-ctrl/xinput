import { Analytics } from "@vercel/analytics/react";
import { lazy, Suspense, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import Loader from "./components/Animations/Loader";
import Cursor from "./components/Cursor/Cursor";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Hero from "./sections/Hero";
import Intro from "./sections/Intro";
import AdminDashboard from "./sections/AdminDashboard";
import ServiceLandingPage, { SERVICE_PAGES } from "./sections/ServiceLandingPage";

// Below-the-fold homepage sections load on demand.
const Services = lazy(() => import("./sections/Services"));
const Projects = lazy(() => import("./sections/Projects"));
const Process = lazy(() => import("./sections/Process"));
const Why = lazy(() => import("./sections/Why"));
const Contact = lazy(() => import("./sections/Contact"));

export default function App() {
  const [ready, setReady] = useState(false);
  const [isAdminRoute, setIsAdminRoute] = useState(
    () => window.location.hash === "#admin",
  );
  const [currentPath, setCurrentPath] = useState(
    () => window.location.pathname.replace(/\/+$/, "") || "/",
  );

  useEffect(() => {
    const syncRoute = () => {
      setIsAdminRoute(window.location.hash === "#admin");
      setCurrentPath(window.location.pathname.replace(/\/+$/, "") || "/");
    };

    window.addEventListener("hashchange", syncRoute);
    window.addEventListener("popstate", syncRoute);
    return () => {
      window.removeEventListener("hashchange", syncRoute);
      window.removeEventListener("popstate", syncRoute);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isAdminRoute ? "" : ready ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [ready, isAdminRoute]);

  if (isAdminRoute) {
    return <AdminDashboard />;
  }

  const servicePage = SERVICE_PAGES.find((page) => page.path === currentPath);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {!ready && <Loader onDone={() => setReady(true)} />}
      </AnimatePresence>
      <Cursor />
      <Navbar />
      {servicePage ? (
        <ServiceLandingPage page={servicePage} />
      ) : (
        <main>
          <Hero />
          <Intro />
          <Suspense fallback={<div className="min-h-screen" />}>
            <Services />
            <Projects />
            <Process />
            <Why />
            <Contact />
          </Suspense>
        </main>
      )}
      <Footer />
      <Analytics />
    </MotionConfig>
  );
}
