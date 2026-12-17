import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { TABS } from './data.js';
import useTheme from './hooks/useTheme.js';
import usePagerGestures from './hooks/usePagerGestures.js';
import Navbar from './components/Navbar.jsx';
import BottomBar from './components/BottomBar.jsx';
import Home from './pages/Home.jsx';
import Experience from './pages/Experience.jsx';
import Projects from './pages/Projects.jsx';
import Skills from './pages/Skills.jsx';
import Contact from './pages/Contact.jsx';

const PAGES = {
  home: Home,
  experience: Experience,
  projects: Projects,
  skills: Skills,
  contact: Contact,
};

function indexFromPath() {
  const slug = decodeURIComponent(window.location.pathname).replace(/^\/+|\/+$/g, '');
  if (!slug) return 0;
  const i = TABS.findIndex((t) => t.id === slug);
  return i >= 0 ? i : 0;
}

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const [nav, setNav] = useState(() => ({
    index: indexFromPath(),
    dir: 0, // 1 = forward, -1 = backward, 0 = initial load
    landAtBottom: false,
  }));
  const indexRef = useRef(nav.index);
  const pageRefs = useRef([]);
  const pageRef = useRef(null);

  const goTo = useCallback((target, { viaGesture = false } = {}) => {
    const current = indexRef.current;
    const next = Math.max(0, Math.min(TABS.length - 1, target));
    if (next === current) return false;
    indexRef.current = next;
    setNav({
      index: next,
      dir: next > current ? 1 : -1,
      landAtBottom: viaGesture && next < current,
    });
    const path = next === 0 ? '/' : `/${TABS[next].id}`;
    if (window.location.pathname !== path || window.location.hash) {
      window.history.replaceState(null, '', path);
    }
    return true;
  }, []);

  const goToId = useCallback(
    (id) => goTo(TABS.findIndex((t) => t.id === id)),
    [goTo]
  );

  // Support browser back/forward navigation.
  useEffect(() => {
    const onPop = () => goTo(indexFromPath());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [goTo]);

  usePagerGestures({ pageRef, indexRef, goTo, count: TABS.length });

  useLayoutEffect(() => {
    const activePage = pageRefs.current[nav.index] ?? null;
    pageRef.current = activePage;

    pageRefs.current.forEach((el, i) => {
      if (el) el.inert = i !== nav.index;
    });

    if (activePage) {
      activePage.scrollTop = nav.landAtBottom ? activePage.scrollHeight : 0;
    }

    const tab = TABS[nav.index];
    document.title =
      nav.index === 0
        ? 'Samyog Subedi — WordPress, PHP & Full-Stack Developer'
        : `${tab.label} · Samyog Subedi`;

    // Keep keyboard focus on the active tab when navigating from the tab bar.
    if (document.activeElement?.closest?.('.nav-tabs')) {
      document.getElementById(`tab-${tab.id}`)?.focus({ preventScroll: true });
    }
  }, [nav]);

  return (
    <div className="app">
      <Navbar
        tabs={TABS}
        active={nav.index}
        onSelect={goTo}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="stage">
        <div
          className={`page-track${nav.dir === 0 ? ' is-instant' : ''}`}
          style={{ transform: `translate3d(0, ${-nav.index * 100}%, 0)` }}
        >
          {TABS.map((t, i) => {
            const Page = PAGES[t.id];
            const isActive = i === nav.index;
            return (
              <section
                key={t.id}
                ref={(el) => {
                  pageRefs.current[i] = el;
                  if (isActive) pageRef.current = el;
                }}
                id={`panel-${t.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${t.id}`}
                aria-hidden={!isActive}
                className={`page page--${t.id}${isActive ? ' is-active' : ''}`}
              >
                <div className="page-inner">
                  <Page goToId={goToId} theme={theme} />
                </div>
              </section>
            );
          })}
        </div>
      </main>

      <BottomBar tabs={TABS} active={nav.index} onSelect={goTo} />
    </div>
  );
}
