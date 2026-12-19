import { lazy, Suspense, useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/portfolio';

const NetworkScene = lazy(() => import('./3d/NetworkScene'));

function SceneFallback() {
  return (
    <div className="scene-fallback" aria-hidden="true">
      <div className="fallback-orbit orbit-a" /><div className="fallback-orbit orbit-b" /><div className="fallback-core"><span>KA</span></div>
      <i className="fallback-node n1">AGENTS</i><i className="fallback-node n2">RAG</i><i className="fallback-node n3">API</i><i className="fallback-node n4">DATA</i>
    </div>
  );
}

export default function Hero() {
  const [webgl, setWebgl] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(max-width: 760px)');
    const syncMobile = () => setIsMobile(media.matches);
    syncMobile();
    media.addEventListener('change', syncMobile);
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      setWebgl(Boolean(gl));
    } catch {
      setWebgl(false);
    }
    return () => media.removeEventListener('change', syncMobile);
  }, []);

  return (
    <section className="hero section-shell" id="home">
      <div className="hero-grid wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse-dot" /> SOFTWARE ENGINEER <span className="eyebrow-separator">/</span> BACKEND & GENAI</div>
          <h1>I build the systems<br />that make <span className="gradient-text">intelligence</span><br />useful<span className="title-period">.</span></h1>
          <p className="hero-lede">Engineering scalable backends, memory-aware AI applications and agentic workflows — from the API layer to the orchestration logic.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore my work <ArrowRight size={16} /></a>
            <a className="button button-quiet" href={`mailto:${profile.email}`}><Mail size={16} /> Get in touch</a>
          </div>
          <div className="hero-socials">
            <a href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={12} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={12} /></a>
            <span className="social-rule" />
            <a href={profile.resume} download><span className="resume-dot" /> Download resume</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-topline"><span>FIG. 01 — SYSTEMS IN MOTION</span><span>3D / INTERACTIVE</span></div>
          <div className="scene-wrap">
            {webgl && !isMobile ? <Suspense fallback={<SceneFallback />}><NetworkScene /></Suspense> : <SceneFallback />}
          </div>
          <div className="visual-bottomline"><span>ORCHESTRATION LAYER</span><span>01 — 05 NODES ACTIVE</span></div>
          <div className="visual-side-note">THINK IN SYSTEMS<br />BUILD WITH INTENT</div>
        </div>
      </div>
      <div className="hero-footer wrap">
        <span className="scroll-prompt"><ArrowDown size={14} /> SCROLL TO EXPLORE</span>
        <span className="hero-location">PYTHON <b>·</b> LANGGRAPH <b>·</b> DISTRIBUTED SYSTEMS</span>
        <span className="hero-index">01 / 06</span>
      </div>
    </section>
  );
}
