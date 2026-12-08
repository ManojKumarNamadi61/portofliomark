import { useState, useCallback, useEffect, Suspense, lazy } from "react";
import { ThemeProvider } from "./ThemeContext";
import { PageCtx, type Page } from "./PageContext";
import { Navbar } from "./components/Navbar";
import { Preloader } from "./components/Preloader";
import { useSmoothScroll } from "./components/SmoothScroll";
import { AnimatePresence, MotionConfig, motion } from "motion/react";

const Home = lazy(() => import("./pages/Home").then(module => ({ default: module.Home })));
const Works = lazy(() => import("./pages/Works").then(module => ({ default: module.Works })));
const About = lazy(() => import("./pages/About").then(module => ({ default: module.About })));

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

function Inner() {
  const [ready, setReady] = useState(false);
  const [page, setPage] = useState<Page>("home");
  const lenisRef = useSmoothScroll();
  const handleDone = useCallback(() => setReady(true), []);

  const navigate = useCallback((p: Page) => {
    setPage(p);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true, force: true });
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [lenisRef]);

  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(() => lenisRef.current?.resize(), 250);
    return () => clearTimeout(t);
  }, [page, ready, lenisRef]);

  return (
    <MotionConfig reducedMotion="user">
      <PageCtx.Provider value={{ page, setPage: navigate }}>
        <div style={{ background: "var(--c-bg)", color: "var(--c-text)", minHeight: "100vh", overflowX: "clip", transition: "background 0.3s ease, color 0.3s ease" }}>
          <style>{`
            *, *::before, *::after { box-sizing: border-box; }
            html { scroll-behavior: auto; }
            body { margin: 0; padding: 0; overscroll-behavior: none; }
            *::-webkit-scrollbar { display: none; }
            * { scrollbar-width: none; }
            ::selection { background: rgba(255,255,255,0.15); color: #fff; }
            a { text-decoration: none; color: inherit; }
            button { background: none; border: none; cursor: pointer; padding: 0; }
          `}</style>

          <Preloader onDone={handleDone} />

          <div style={{ opacity: ready ? 1 : 0, transition: "opacity 0.6s ease", transitionDelay: "0.1s" }}>
            <Navbar />
            <Suspense fallback={<div style={{ minHeight: "100vh", background: "var(--c-bg)" }} />}>
              <AnimatePresence mode="wait">
                <motion.div key={page}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.45, ease: SMOOTH_EASE }}
                >
                  {page === "home"  && <Home />}
                  {page === "works" && <Works />}
                  {page === "about" && <About />}
                </motion.div>
              </AnimatePresence>
            </Suspense>
          </div>
        </div>
      </PageCtx.Provider>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Inner />
    </ThemeProvider>
  );
}
