import React, { useState } from 'react';
import { projects } from '../data/portfolioData';
export default function Projects() {
  const [active, setActive] = useState(null);
  return <section className="section-shell section-projects" id="projects"><div className="container">
    <div className="section-heading heading-row"><div><p className="section-kicker">03 / Selected work</p><h2>Small ideas.<br/><span>Real code.</span></h2></div><p className="heading-note">A selection of projects exploring web development, Java, and applied NLP.</p></div>
    <div className="projects-grid">{projects.map(project => <article className="project-card" key={project.number}>
      <div className="project-card-top"><span className="project-num">{project.number} / 04</span><span className="project-arrow" aria-hidden="true">↗</span></div>
      <div className="project-visual" aria-hidden="true"><span className="visual-ring"></span><span className="visual-symbol">{project.number === '01' ? '◫' : project.number === '02' ? '⌁' : project.number === '03' ? '◎' : '⌂'}</span><span className="visual-label">PROJECT / {project.number}</span></div>
      <div className="project-info"><h3>{project.title}</h3><p>{project.short}</p><div className="project-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-actions"><button className="details-button" onClick={() => setActive(project)}>Project details <span>↗</span></button><a href={project.url} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`}>GitHub <span>↗</span></a></div></div>
    </article>)}</div>
    {active && <div className="modal-backdrop" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) setActive(null); }}><section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="modal-close" onClick={() => setActive(null)} aria-label="Close project details">×</button><p className="section-kicker">Project / {active.number}</p><h3 id="modal-title">{active.title}</h3><p>{active.short}</p><div className="project-tags">{active.stack.map(tag => <span key={tag}>{tag}</span>)}</div><p className="modal-note">Project details can be expanded here as implementation specifics are added.</p><a className="button button-primary" href={active.url} target="_blank" rel="noreferrer">Open GitHub repository <span>↗</span></a></section></div>}
  </div></section>;
}
