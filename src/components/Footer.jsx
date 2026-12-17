import React from 'react';
import { profile } from '../data/portfolioData';
export default function Footer() {
  return <footer className="site-footer"><div className="container footer-row"><a className="footer-brand" href="#home">{profile.name}<span>.</span></a><p>© {new Date().getFullYear()} {profile.name}. Built with curiosity.</p><div><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="#home" aria-label="Back to top" className="back-top">↑</a></div></div></footer>;
}
