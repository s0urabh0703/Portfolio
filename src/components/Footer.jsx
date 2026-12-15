import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { ArrowUp, Github, Linkedin } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' });
  };
  const linkClass = 'inline-flex min-h-[44px] items-center justify-center gap-2 px-3 rounded-lg border border-white/[0.08] bg-white/[0.03] text-xs font-mono text-slate-300 hover:text-cyan-400 hover:border-cyan-500/30 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400';
  return (
    <footer className="border-t border-white/[0.08] bg-[#07080c] py-8 sm:py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="min-w-0 text-center lg:text-left">
          <div className="font-mono text-base text-slate-200 font-semibold break-words">{personalInfo.name}</div>
          <p className="text-xs text-slate-400 font-mono mt-2 leading-relaxed">Designed for recruiter clarity &amp; engineering transparency • 2026</p>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-2">
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className={linkClass}><Github className="w-4 h-4 shrink-0" />GitHub</a>
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}><Linkedin className="w-4 h-4 shrink-0" />LinkedIn</a>
          <button type="button" onClick={scrollToTop} className={linkClass} title="Back to Top" aria-label="Back to Top"><ArrowUp className="w-4 h-4 shrink-0" />Top</button>
        </div>
      </div>
    </footer>
  );
}
