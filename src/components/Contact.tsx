import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Phone } from 'lucide-react';
import Reveal from './Reveal';
import { profile } from '../data/portfolio';

export default function Contact() {
  return (
    <section className="section-shell contact-section" id="contact">
      <div className="wrap">
        <Reveal className="contact-panel">
          <div className="contact-grid-bg" />
          <div className="contact-content">
            <span className="section-kicker">06 / CONTACT</span>
            <p className="contact-overline">HAVE AN INTERESTING PROBLEM TO SOLVE?</p>
            <h2>Let’s build<br /><em>something useful.</em></h2>
            <p className="contact-description">I’m always glad to connect with people working on thoughtful products, intelligent systems and challenging engineering problems.</p>
            <a className="button button-primary contact-cta" href={`mailto:${profile.email}?subject=${encodeURIComponent('Let’s connect')}`}>Start a conversation <ArrowUpRight size={17} /></a>
          </div>
          <div className="contact-details">
            <span className="mini-label">DIRECT CHANNELS</span>
            <a href={`mailto:${profile.email}`}><Mail size={17} /><span><small>EMAIL</small>{profile.email}</span><ArrowUpRight size={15} /></a>
            <a href={`tel:${profile.phone.replaceAll(' ', '')}`}><Phone size={17} /><span><small>PHONE</small>{profile.phone}</span><ArrowUpRight size={15} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /><span><small>LINKEDIN</small>Connect professionally</span><ArrowUpRight size={15} /></a>
            <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /><span><small>GITHUB</small>Explore my repositories</span><ArrowUpRight size={15} /></a>
            <div className="contact-coordinate"><span>INDIA</span><span>OPEN TO GOOD CONVERSATIONS <ArrowDownRight size={13} /></span></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
