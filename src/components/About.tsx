import { ArrowUpRight, Braces, Database, Network, Workflow } from 'lucide-react';
import Reveal from './Reveal';
import { education, profile } from '../data/portfolio';

const disciplines = [
  { icon: Braces, title: 'Backend foundations', text: 'API design, async execution, service boundaries and pragmatic performance work.' },
  { icon: Workflow, title: 'Agentic systems', text: 'Graph-based workflows, tool calling, state and memory that make AI applications useful.' },
  { icon: Database, title: 'Data & retrieval', text: 'Relational persistence, vector search and retrieval pipelines built around real application needs.' },
  { icon: Network, title: 'Systems thinking', text: 'Connecting components into maintainable systems with clear trade-offs and reliable behaviour.' },
];

export default function About() {
  return (
    <section className="section-shell about-section" id="about">
      <div className="wrap">
        <Reveal className="section-heading-row">
          <div><span className="section-kicker">01 / ABOUT</span><h2>Engineering with<br /><em>the whole system</em> in view.</h2></div>
          <p className="section-aside">A little about the engineer behind the workflows.</p>
        </Reveal>
        <div className="about-layout">
          <Reveal className="portrait-card">
            <img src={profile.portrait} alt="Portrait of Kshitij Awasthi" />
            <div className="portrait-overlay"><span>ENGINEER / BUILDER</span><span>KA. — 2026</span></div>
            <div className="portrait-corner">KA</div>
          </Reveal>
          <div className="about-content">
            <Reveal>
              <div className="about-intro-label">THE SHORT VERSION</div>
              <p className="about-statement">I’m a software engineer at <strong>Tata Consultancy Services</strong>, working at the intersection of backend engineering and Generative AI.</p>
              <p className="about-body">My work spans production APIs, asynchronous services, retrieval-augmented generation and multi-agent workflows. I like understanding how the pieces fit together — how data is stored and retrieved, how services communicate, and how an AI workflow behaves when it meets real application constraints.</p>
              <p className="about-body">I approach engineering as a sequence of deliberate decisions: keep interfaces clear, make state explicit, measure what matters and optimise the bottleneck rather than the buzzword.</p>
            </Reveal>
            <div className="discipline-grid">
              {disciplines.map(({ icon: Icon, title, text }, index) => (
                <Reveal key={title} delay={index * 0.05} className="discipline-item">
                  <Icon size={18} strokeWidth={1.6} />
                  <div><h3>{title}</h3><p>{text}</p></div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
        <Reveal className="education-strip">
          <div className="edu-icon">EDU</div>
          <div><span className="mini-label">EDUCATION</span><h3>{education.institution}</h3><p>{education.degree} <span>·</span> {education.period}</p></div>
          <strong>{education.score}</strong>
          <a href={profile.resume} download aria-label="Download resume"><ArrowUpRight size={17} /></a>
        </Reveal>
      </div>
    </section>
  );
}
