import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, ExternalLink, Github, Layers3, X } from 'lucide-react';
import Reveal from './Reveal';
import { projects } from '../data/portfolio';

type Project = typeof projects[number];

function ProjectVisual({ theme }: { theme: string }) {
  if (theme === 'memory') {
    return <div className="project-visual memory-visual"><div className="memory-ring ring-one" /><div className="memory-ring ring-two" /><div className="memory-core"><span>MEM</span><small>LONG-TERM</small></div><div className="memory-chip chip-a">FAISS</div><div className="memory-chip chip-b">SQL</div><div className="memory-chip chip-c">LLM</div><div className="memory-line line-a" /><div className="memory-line line-b" /><div className="memory-line line-c" /></div>;
  }
  if (theme === 'agents') {
    return <div className="project-visual agents-visual"><div className="agent-hub"><Layers3 size={25} /><span>ORCHESTRATOR</span></div><div className="agent-rail rail-a"><i /> PLANNER</div><div className="agent-rail rail-b"><i /> RESEARCH</div><div className="agent-rail rail-c"><i /> ANALYSIS</div><div className="agent-rail rail-d"><i /> REPORT</div><div className="agent-connector c-a" /><div className="agent-connector c-b" /><div className="agent-connector c-c" /><div className="agent-connector c-d" /><div className="agent-orbit" /></div>;
  }
  return <div className="project-visual chat-visual"><div className="chat-window"><div className="chat-top"><i /><i /><i /><span>assistant.session</span></div><div className="chat-msg user-msg">Summarise this for me.</div><div className="chat-msg ai-msg"><b>AI</b><span className="chat-bars"><i /><i /><i /></span></div><div className="chat-input"><span>Ask something…</span><ArrowUpRight size={13} /></div></div><div className="chat-orbit" /><div className="chat-spark">✳</div></div>;
}

function CaseStudy({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <div className="case-overlay" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <article className="case-modal" role="dialog" aria-modal="true" aria-labelledby="case-title">
        <button className="case-close" onClick={onClose} aria-label="Close project details"><X size={20} /></button>
        <div className="case-overline">PROJECT / {project.number} <span>{project.evidence}</span></div>
        <h2 id="case-title">{project.title.replace('\n', ' ')}</h2>
        <p className="case-description">{project.details}</p>
        <div className="case-section-label">SYSTEM FLOW</div>
        <div className="architecture-flow">{project.architecture.map((step, index) => <div className="architecture-step" key={step}><span>{String(index + 1).padStart(2, '0')}</span><strong>{step}</strong>{index < project.architecture.length - 1 && <ArrowUpRight size={13} />}</div>)}</div>
        <div className="case-columns">
          <div><div className="case-section-label">KEY CAPABILITIES</div><ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></div>
          <div><div className="case-section-label">TECHNOLOGY</div><div className="tag-row">{project.stack.map((tech) => <span className="tag" key={tech}>{tech}</span>)}</div></div>
        </div>
        <div className="case-links">
          {project.github && <a className="button button-primary" href={project.github} target="_blank" rel="noreferrer"><Github size={16} /> View source on GitHub <ExternalLink size={13} /></a>}
          {project.article && <a className="button button-primary" href={project.article} target="_blank" rel="noreferrer"><ExternalLink size={15} /> Read project update</a>}
          {!project.github && !project.article && <span className="case-note">{project.evidence === 'RESUME PROJECT' ? 'This case study is based on the supplied resume; no public source repository was verified.' : 'A direct public source URL was not verified; details are limited to the documented project scope.'}</span>}
        </div>
      </article>
    </div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  return (
    <section className="section-shell projects-section" id="work">
      <div className="wrap">
        <Reveal className="section-heading-row">
          <div><span className="section-kicker">03 / SELECTED WORK</span><h2>Systems with a<br /><em>reason to exist.</em></h2></div>
          <p className="section-aside">A closer look at the products, architectures and engineering decisions behind the code.</p>
        </Reveal>
        <div className="project-list">
          {projects.map((project, index) => (
            <Reveal key={project.number} className={`project-card project-${project.theme}`} delay={index * 0.07}>
              <div className="project-card-top"><span>{project.number} / {project.category}</span><span className="project-evidence">{project.evidence}</span></div>
              <div className="project-card-grid">
                <div className="project-copy"><h3>{project.title.split('\n').map((line) => <span key={line}>{line}</span>)}</h3><p>{project.description}</p><div className="tag-row">{project.stack.slice(0, 5).map((tag) => <span className="tag" key={tag}>{tag}</span>)}{project.stack.length > 5 && <span className="tag tag-more">+{project.stack.length - 5}</span>}</div>
                  <div className="project-actions"><button className="text-link" onClick={() => setSelected(project)}>Explore case study <ArrowUpRight size={15} /></button>{project.github && <a className="icon-link" href={project.github} target="_blank" rel="noreferrer" aria-label="Open GitHub repository"><Github size={17} /></a>}{project.article && <a className="icon-link" href={project.article} target="_blank" rel="noreferrer" aria-label="Open project update"><ExternalLink size={16} /></a>}</div>
                </div>
                <ProjectVisual theme={project.theme} />
              </div>
              <div className="project-card-bottom"><span>ENGINEERING / CASE STUDY</span><ArrowDownRight size={16} /></div>
            </Reveal>
          ))}
        </div>
        <Reveal className="github-callout"><div><span className="mini-label">MORE CODE, LESS TALK</span><h3>Browse the rest of my work.</h3><p>Explore my public repositories, experiments and open-source contributions.</p></div><a className="button button-outline" href="https://github.com/Kshitijawasthi" target="_blank" rel="noreferrer">GitHub repositories <ArrowUpRight size={15} /></a></Reveal>
      </div>
      {selected && <CaseStudy project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
