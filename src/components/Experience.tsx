import { ArrowUpRight, BriefcaseBusiness, MapPin } from 'lucide-react';
import Reveal from './Reveal';
import { experience } from '../data/portfolio';

export default function Experience() {
  return (
    <section className="section-shell experience-section" id="experience">
      <div className="wrap">
        <Reveal className="section-heading-row">
          <div><span className="section-kicker">02 / EXPERIENCE</span><h2>Building, shipping<br />and <em>making it faster.</em></h2></div>
          <p className="section-aside">The roles, systems and measurable improvements that shaped my engineering practice.</p>
        </Reveal>
        <div className="timeline">
          {experience.map((job, index) => (
            <Reveal key={job.company} className={`timeline-item ${job.current ? 'current' : ''}`} delay={index * 0.08}>
              <div className="timeline-marker"><span>{String(index + 1).padStart(2, '0')}</span></div>
              <div className="timeline-main">
                <div className="timeline-heading">
                  <div><div className="company-line"><BriefcaseBusiness size={16} /><span>{job.company}</span>{job.current && <span className="current-pill">CURRENT</span>}</div><h3>{job.title}</h3></div>
                  <div className="timeline-meta"><span>{job.period}</span><span><MapPin size={13} /> {job.location}</span></div>
                </div>
                <p className="timeline-summary">{job.summary}</p>
                <ul className="impact-list">
                  {job.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
                </ul>
                <div className="tag-row">{job.stack.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
              </div>
              <a className="timeline-arrow" href="#contact" aria-label={`Discuss experience at ${job.company}`}><ArrowUpRight size={17} /></a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
