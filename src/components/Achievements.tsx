import { Award, Code2, GitPullRequest, Medal, Trophy } from 'lucide-react';
import Reveal from './Reveal';
import { achievements } from '../data/portfolio';

const icons = [Code2, Trophy, Medal, Award, GitPullRequest];

export default function Achievements() {
  return (
    <section className="section-shell achievements-section" id="awards">
      <div className="wrap">
        <Reveal className="section-heading-row">
          <div><span className="section-kicker">05 / PROOF OF PRACTICE</span><h2>Consistency leaves<br /><em>a trail.</em></h2></div>
          <p className="section-aside">A few milestones from problem solving, competitions and building in the open.</p>
        </Reveal>
        <div className="achievement-grid">
          {achievements.map((item, index) => {
            const Icon = icons[index];
            return <Reveal key={item.title} className={`achievement-card achievement-${index + 1}`} delay={index * 0.05}>
              <div className="achievement-card-head"><span>0{index + 1} / MILESTONE</span><Icon size={19} strokeWidth={1.5} /></div>
              <div className="achievement-value">{item.value}</div>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </Reveal>;
          })}
        </div>
      </div>
    </section>
  );
}
