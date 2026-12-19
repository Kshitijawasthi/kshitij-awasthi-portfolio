import { ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { profile } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-main">
        <a className="footer-brand" href="#home"><span className="brand-mark">K<span>A</span></span><span><strong>KSHITIJ AWASTHI</strong><small>SOFTWARE ENGINEER / BACKEND & GENAI</small></span></a>
        <div className="footer-nav"><a href="#about">About</a><a href="#experience">Experience</a><a href="#work">Work</a><a href="#skills">Skills</a><a href="#contact">Contact</a></div>
        <div className="footer-socials"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a><a href={profile.resume} download aria-label="Download resume"><ArrowUpRight size={17} /></a></div>
      </div>
      <div className="wrap footer-bottom"><span>© {new Date().getFullYear()} KSHITIJ AWASTHI</span><span>DESIGNED & ENGINEERED WITH INTENT</span><a href="#home">BACK TO TOP ↑</a></div>
    </footer>
  );
}
