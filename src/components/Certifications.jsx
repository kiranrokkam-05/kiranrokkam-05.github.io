import React from 'react';
import { certifications } from '../data/portfolioData';
export default function Certifications() {
  return <section className="section-shell section-light" id="certifications"><div className="container">
    <div className="section-heading heading-row"><div><p className="section-kicker">04 / Keep learning</p><h2>Learning, in<br/><span>progress.</span></h2></div><p className="heading-note">Coursework and certificates that mark steps along the way.</p></div>
    <div className="cert-list">{certifications.map((cert, i) => <article className="cert-row" key={cert.title}><span className="cert-index">0{i + 1}</span><span className="cert-icon" aria-hidden="true">✳</span><div className="cert-title"><h3>{cert.title}</h3><p>{cert.issuer}</p></div><a href={cert.url} target="_blank" rel="noreferrer">View certificate <span>↗</span></a></article>)}</div>
  </div></section>;
}
