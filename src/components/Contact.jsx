import React from 'react';
import { profile } from '../data/portfolioData';
export default function Contact() {
  return <section className="section-shell contact-section" id="contact"><div className="container contact-container">
    <p className="section-kicker">05 / Get in touch</p><div className="contact-head"><h2>Have a good<br/>one in <span>mind?</span></h2><a className="contact-circle" href={`mailto:${profile.email}`} aria-label={`Email ${profile.name}`}><span>↗</span></a></div>
    <p className="contact-intro">I’m open to conversations about internships, projects, and opportunities to learn by building.</p>
    <div className="contact-details"><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}<span>↗</span></a><div className="contact-meta"><p><span>LOCATION</span>{profile.location}</p><p><span>ELSEWHERE</span><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a></p></div></div>
  </div></section>;
}
