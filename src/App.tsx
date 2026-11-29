import { lazy, Suspense, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import Loader from "./components/Animations/Loader";
import Cursor from "./components/Cursor/Cursor";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Hero from "./sections/Hero";
import Intro from "./sections/Intro";

// Below-the-fold sections load on demand to keep the first paint light.
const Services = lazy(() => import("./sections/Services"));
const Projects = lazy(() => import("./sections/Projects"));
const Process = lazy(() => import("./sections/Process"));
const Why = lazy(() => import("./sections/Why"));
const Contact = lazy(() => import("./sections/Contact"));

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    document.body.style.overflow = ready ? "" : "hidden";
  }, [ready]);

  return (
    // reducedMotion="user" disables transform animations for people who ask for less motion
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{!ready && <Loader onDone={() => setReady(true)} />}</AnimatePresence>
      <Cursor />
      <Navbar />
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
      <Footer />
    </MotionConfig>
  );
}
