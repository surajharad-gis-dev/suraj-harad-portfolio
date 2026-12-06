import React, { useLayoutEffect, useRef, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation, useNavigationType } from "react-router-dom";
import { JOURNEY, MODULES, PROFILE } from "./data/projectData";
import Preloader from "./components/Preloader";
import Header from "./components/Header";
import VerticalDock from "./components/VerticalDock";
import Hero from "./components/Hero";
import {
  AboutSection,
  ContactSection,
  FocusSection,
  JourneySection,
  StackSection,
  WorkSection,
} from "./components/Sections";
import { JourneyDetailPage, ProjectDetailPage } from "./components/DetailPages";

const INTRO_KEY = "surajIntroSeen";
const SCROLL_KEY = "surajHomeScroll";

function readSession(k) {
  try {
    return sessionStorage.getItem(k);
  } catch {
    return null;
  }
}

function writeSession(k, v) {
  try {
    sessionStorage.setItem(k, v);
  } catch {
    // ignore storage errors
  }
}

function HomePage() {
  const location = useLocation();
  const navType = useNavigationType();
  const savedScrollRef = useRef(Number(readSession(SCROLL_KEY) || 0));
  const introAlreadySeen = useRef(readSession(INTRO_KEY) === "1");
  const [started, setStarted] = useState(introAlreadySeen.current);

  useLayoutEffect(() => {
    const scrollToY = (y) => window.scrollTo({ top: y, behavior: "instant" });
    const scrollToId = (id) => {
      const el = document.getElementById(id);
      if (el) scrollToY(el.getBoundingClientRect().top + window.scrollY - 72);
    };

    const syncScroll = () => {
      if (location.hash) {
        scrollToId(location.hash.slice(1));
      } else if (navType === "POP" && savedScrollRef.current > 0) {
        scrollToY(savedScrollRef.current);
      }
    };

    syncScroll();
    const raf = requestAnimationFrame(syncScroll);
    let pending = 0;
    const onScroll = () => {
      if (!pending) {
        pending = requestAnimationFrame(() => {
          pending = 0;
          writeSession(SCROLL_KEY, String(window.scrollY));
        });
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(pending);
      window.removeEventListener("scroll", onScroll);
    };
  }, [location.hash, navType]);

  return (
    <>
      {!introAlreadySeen.current && (
        <Preloader
          first={PROFILE.first}
          last={PROFILE.last}
          onDone={() => {
            writeSession(INTRO_KEY, "1");
            setStarted(true);
          }}
        />
      )}
      <Header profile={PROFILE} />
      <main>
        <Hero profile={PROFILE} started={started} />
        <AboutSection text={PROFILE.aboutBig} tldr={PROFILE.tldr} />
        <JourneySection items={JOURNEY} />
        <WorkSection projects={MODULES} />
        <StackSection />
        <FocusSection profile={PROFILE} />
        <ContactSection profile={PROFILE} />
      </main>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="with-dock">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/project/:id" element={<ProjectDetailPage profile={PROFILE} />} />
          <Route path="/journey/:id" element={<JourneyDetailPage profile={PROFILE} />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </div>
      <VerticalDock profile={PROFILE} />
    </BrowserRouter>
  );
}
