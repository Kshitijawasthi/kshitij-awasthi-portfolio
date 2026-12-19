import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { profile } from '../data/portfolio';

const links = [
  ['About', '#about'],
  ['Experience', '#experience'],
  ['Work', '#work'],
  ['Skills', '#skills'],
  ['Awards', '#awards'],
  ['Contact', '#contact'],
] as const;

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const sections = links.map(([, href]) => document.querySelector(href)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(`#${visible.target.id}`);
    }, { rootMargin: '-28% 0px -58% 0px', threshold: [0, 0.2, 0.5, 0.8] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header className="site-header">
      <nav className="nav-shell wrap" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Kshitij Awasthi home">
          <span className="brand-mark">K<span>A</span></span>
          <span className="brand-name">KSHITIJ AWASTHI</span>
        </a>
        <div className={`nav-links ${open ? 'is-open' : ''}`}>
          {links.map(([label, href]) => (
            <a key={href} href={href} className={active === href ? 'active' : ''} onClick={closeMenu}>{label}</a>
          ))}
          <a className="nav-resume" href={profile.resume} download>
            Resume <ArrowUpRight size={14} strokeWidth={1.8} />
          </a>
        </div>
        <button className="menu-toggle" type="button" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
    </header>
  );
}
