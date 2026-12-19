import { useEffect, useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

function Preloader() {
  return <div className="preloader" aria-label="Loading portfolio"><div className="preloader-mark">K<span>A</span><i /></div><div className="preloader-line"><span /></div><span className="preloader-caption">INITIALISING PERSONAL SYSTEMS</span></div>;
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = window.setTimeout(() => setLoading(false), 620);
    return () => window.clearTimeout(start);
  }, []);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <>
      {loading && <Preloader />}
      <CustomCursor />
      <div className="scroll-progress" style={{ transform: `scaleX(${progress / 100})` }} />
      <Navigation />
      <main>
        <Hero />
        <div className="section-divider wrap"><span /><span>FIELD NOTES / ENGINEERING LOG</span><span /></div>
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
