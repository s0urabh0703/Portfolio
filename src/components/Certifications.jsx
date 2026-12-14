import React, { useState } from 'react';
import { certificationsData } from '../data/portfolioData';
import { Award, ExternalLink, Calendar, CheckCircle2, ChevronRight, ShieldCheck, Sparkles, Terminal, Code2 } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function Certifications() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeCert = certificationsData[selectedIndex];

  return (
    <section id="certifications" className="py-24 relative overflow-hidden bg-[#07080c]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        
        {/* Section Header */}
        <ScrollReveal direction="up">
          <div className="mb-12">
            <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider mb-1">
              <Award className="w-3.5 h-3.5" />
              <span>Verified Qualifications</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight flex items-center gap-3">
              <span>Certifications & Specialized Training</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-xl">
              Select or hover over any program on the left to inspect detailed curriculum outcomes, industry partners, and tech stacks.
            </p>
          </div>
        </ScrollReveal>

        {/* Redesigned Showcase Layout: Split Interactive Console (No more overlapping boxes!) */}
        <ScrollReveal direction="pop" delay={100}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Side: Sleek Interactive Program Selector List */}
            <div className="lg:col-span-5 space-y-2.5">
              <div className="text-xs font-mono text-slate-400 pb-2 px-1 flex items-center justify-between">
                <span>ACCREDITED CREDENTIALS ({certificationsData.length})</span>
                <span className="text-cyan-400">Hover / Click to switch</span>
              </div>

              {certificationsData.map((cert, idx) => {
                const isActive = selectedIndex === idx;

                return (
                  <div
                    key={cert.id}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={() => setSelectedIndex(idx)}
                    className={`p-4 rounded-xl cursor-pointer transition-all duration-200 border relative ${
                      isActive
                        ? 'bg-[#141724] border-cyan-400/80 shadow-lg shadow-cyan-500/10'
                        : 'bg-[#0f1118]/70 border-white/[0.06] hover:bg-[#131520] hover:border-white/[0.14]'
                    }`}
                  >
                    {/* Active Indicator Bar */}
                    {isActive && (
                      <div className="absolute left-0 top-3 bottom-3 w-1 bg-cyan-400 rounded-r-full" />
                    )}

                    <div className="flex items-center justify-between text-xs font-mono mb-1">
                      <span className={`text-[11px] ${isActive ? 'text-cyan-300 font-semibold' : 'text-slate-500'}`}>
                        {cert.partner || cert.issuer.split(',')[0]}
                      </span>
                      <span className="text-[11px] text-slate-500">{cert.date}</span>
                    </div>

                    <h4 className={`text-sm font-bold tracking-tight transition-colors ${
                      isActive ? 'text-white' : 'text-slate-300'
                    }`}>
                      {cert.name}
                    </h4>

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/[0.04] text-[11px] font-mono">
                      <span className="text-slate-400 truncate max-w-[200px]">{cert.shortSkills.split(',')[0]}</span>
                      <span className={`flex items-center gap-1 ${isActive ? 'text-cyan-400' : 'text-slate-600'}`}>
                        <span>Inspect</span>
                        <ChevronRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Side: High-Precision 3D Program Spec Window (Permanently docked, zero overlap!) */}
            <div className="lg:col-span-7 sticky top-28">
              <div className="rounded-2xl bg-[#11131c] border-2 border-cyan-500/30 p-6 sm:p-8 shadow-2xl relative overflow-hidden backdrop-blur-xl">
                
                {/* Background ambient corner glow */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/10 blur-3xl pointer-events-none" />

                {/* Top Terminal Status Header */}
                <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] mb-5">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                    </span>
                    <span className="font-mono text-xs font-bold text-cyan-300 uppercase tracking-wider">
                      Verified Curriculum Specification
                    </span>
                  </div>
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {activeCert.date}
                  </span>
                </div>

                {/* Program Title & Issuing Authority */}
                <div className="space-y-1 mb-4">
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-snug">
                    {activeCert.name}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-emerald-400 pt-0.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Issued By: {activeCert.issuer}</span>
                  </div>
                </div>

                {/* Program Summary */}
                <p className="text-sm text-slate-300 leading-relaxed mb-5">
                  {activeCert.summary}
                </p>

                {/* Key Verified Competencies Box */}
                <div className="p-4 rounded-xl bg-[#090b10] border border-white/[0.06] mb-5 space-y-2">
                  <span className="text-xs font-mono font-semibold text-cyan-400 tracking-wider uppercase block">
                    Verified Competencies & Applied Learning:
                  </span>
                  <div className="space-y-2 pt-1">
                    {activeCert.keyOutcomes.map((outcome, oIdx) => (
                      <div key={oIdx} className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{outcome}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies & Tools Covered */}
                <div className="mb-6">
                  <span className="text-xs font-mono text-slate-400 block mb-2">Core Tools & Ecosystem:</span>
                  <div className="flex flex-wrap gap-2">
                    {activeCert.tools.map((tool, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-xs font-mono px-3 py-1 rounded-md bg-white/[0.04] text-slate-200 border border-white/[0.08]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Footer Actions */}
                <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>Credential Status: Certified</span>
                  <a
                    href={activeCert.link}
                    onClick={(e) => {
                      if (activeCert.link === '#') {
                        e.preventDefault();
                        alert('Placeholder URL: Update certificate verification link in src/data/portfolioData.js');
                      }
                    }}
                    className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 font-medium"
                  >
                    <span>View Certificate Document</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

              </div>
            </div>

          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
