import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import Reveal from './Reveal';
import { skillGroups } from '../data/portfolio';

export default function Skills() {
  const [active, setActive] = useState(0);
  const group = skillGroups[active];
  return (
    <section className="section-shell skills-section" id="skills">
      <div className="wrap">
        <Reveal className="section-heading-row">
          <div><span className="section-kicker">04 / TOOLKIT</span><h2>The right tools<br />for <em>the right layer.</em></h2></div>
          <p className="section-aside">A practical toolkit across AI systems, backend engineering, data and delivery.</p>
        </Reveal>
        <div className="skills-console">
          <div className="skills-sidebar">
            <div className="console-label">ENGINEERING DOMAINS <span>0{skillGroups.length}</span></div>
            {skillGroups.map((item, index) => (
              <button key={item.title} className={`skill-tab ${active === index ? 'selected' : ''}`} onClick={() => setActive(index)}>
                <span className="skill-tab-index">0{index + 1}</span><span>{item.title}</span><ArrowUpRight size={14} />
              </button>
            ))}
            <div className="skills-sidebar-foot"><span className="pulse-dot" /> CONTINUOUSLY EVOLVING</div>
          </div>
          <div className="skills-main" key={group.title}>
            <div className="skills-main-top"><div><span className="mini-label">DOMAIN / 0{active + 1}</span><h3>{group.title}</h3><p>{group.note}</p></div><span className="skills-count">{String(group.items.length).padStart(2, '0')} TOOLS</span></div>
            <div className="skill-chip-grid">{group.items.map((item, index) => <div className="skill-chip" key={item} style={{ animationDelay: `${index * 35}ms` }}><Check size={13} />{item}</div>)}</div>
            <div className="skills-main-foot"><span>SELECT A DOMAIN TO EXPLORE</span><span>KA. / TOOLKIT</span></div>
          </div>
        </div>
        <Reveal className="skills-note"><span className="note-marker">i</span><p>Skill groups reflect technologies and concepts listed in my resume; they are not proficiency ratings.</p></Reveal>
      </div>
    </section>
  );
}
