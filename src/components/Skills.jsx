
import React, { useState } from 'react';
import { skillsData } from '../data/portfolioData';
import { Cpu, Code2, Database, Globe, BarChart3, Terminal } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function Skills() {
  const [filterLevel, setFilterLevel] = useState("All");

  const levelBadges = {
    "Hands-on Experience": "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    "Working Knowledge": "bg-cyan-500/10 text-cyan-400 border-cyan-500/30",
    "Familiar": "bg-slate-500/10 text-slate-400 border-slate-500/30",
  };

  const getDomainIcon = (id) => {
    switch (id) {
      case 'lang':
        return <Code2 className="w-4 h-4 text-cyan-400" />;
      case 'ml':
        return <Cpu className="w-4 h-4 text-emerald-400" />;
      case 'analytics':
        return <BarChart3 className="w-4 h-4 text-amber-400" />;
      case 'web':
        return <Globe className="w-4 h-4 text-cyan-400" />;
      case 'db':
        return <Database className="w-4 h-4 text-indigo-400" />;
      case 'tools':
        return <Terminal className="w-4 h-4 text-purple-400" />;
      default:
        return <Cpu className="w-4 h-4 text-cyan-400" />;
    }
  };

  return (
    <section id="skills" className="py-16 sm:py-20 lg:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <ScrollReveal direction="up">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 sm:mb-12 gap-4">

            <div className="min-w-0">
              <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider mb-1">
                <Cpu className="w-3.5 h-3.5 shrink-0" />
                <span>DATA & INTELLIGENCE</span>
              </div>

              <h2 className="text-[clamp(1.75rem,7vw,2.25rem)] sm:text-5xl font-extrabold text-white tracking-tight break-words">
                Learning. Building. Evolving.
              </h2>

              <p className="text-xs sm:text-sm text-slate-400 mt-2 sm:mt-1 max-w-xl leading-relaxed">
                The technologies, tools, and technical foundations I bring together across Data Science, Data Analytics, and Artificial Intelligence.
              </p>
            </div>

            {/* Responsive Filter Tabs */}
            <div
              role="group"
              aria-label="Filter skills by proficiency level"
              className="grid grid-cols-2 sm:flex sm:items-center gap-1.5 p-1 rounded-xl bg-[#11131c] border border-white/[0.08] text-xs font-mono w-full sm:w-auto self-start lg:self-auto shrink-0 shadow-sm"
            >
              {["All", "Hands-on Experience", "Working Knowledge", "Familiar"].map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setFilterLevel(level)}
                  aria-pressed={filterLevel === level}
                  aria-label={level === "All" ? "All Levels" : level}
                  className={`px-3 py-1.5 min-h-[44px] lg:min-h-0 rounded-lg text-center transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                    filterLevel === level
                      ? "bg-cyan-500/20 text-cyan-300 font-medium shadow-inner"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {level === "All" ? "All Levels" : level.split(" ")[0]}
                </button>
              ))}
            </div>

          </div>
        </ScrollReveal>

        {/* Responsive Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">

          {skillsData.map((category, idx) => {
            const filteredSkills = category.skills.filter((s) =>
              filterLevel === "All" ? true : s.level === filterLevel
            );

            if (filteredSkills.length === 0) return null;

            return (
              <ScrollReveal
                key={category.id || idx}
                direction="pop"
                delay={idx * 70}
              >
                <div className="h-full min-w-0 rounded-2xl bg-[#11131c] border border-white/[0.08] hover:border-cyan-500/40 p-4 sm:p-6 transition-all duration-300 flex flex-col justify-between group hover:shadow-xl hover:shadow-cyan-500/5 lg:hover:-translate-y-1">

                  {/* Card Header Box */}
                  <div className="min-w-0">

                    <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-white/[0.06] mb-4">

                      <div className="flex items-center gap-2.5 min-w-0">

                        <div className="p-2 shrink-0 rounded-lg bg-white/[0.03] border border-white/[0.06] group-hover:border-cyan-500/30 transition-colors">
                          {getDomainIcon(category.id)}
                        </div>

                        <div className="min-w-0">
                          <span className="text-[10px] font-mono text-slate-500 block">
                            Domain 0{idx + 1}
                          </span>

                          <h3 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors leading-tight break-words">
                            {category.category}
                          </h3>
                        </div>

                      </div>

                      <span className="shrink-0 text-xs font-mono px-2 py-0.5 rounded-full bg-white/[0.04] text-slate-400 border border-white/[0.06]">
                        {filteredSkills.length}
                      </span>

                    </div>

                    {/* Responsive Skill Badges */}
                    <div className="flex flex-wrap gap-2 pt-1">

                      {filteredSkills.map((skill, sIdx) => (
                        <div
                          key={sIdx}
                          className="inline-flex flex-wrap items-center gap-1.5 sm:gap-2 max-w-full min-w-0 px-2.5 sm:px-3 py-1.5 rounded-lg bg-[#0c0e14] border border-white/[0.06] hover:border-cyan-400/30 hover:bg-[#141724] transition-all text-xs text-slate-200"
                        >
                          <span className="font-medium min-w-0 [overflow-wrap:anywhere]">
                            {skill.name}
                          </span>

                          <span
                            className={`shrink-0 whitespace-nowrap text-[9px] px-1.5 py-0.5 rounded font-mono ${
                              levelBadges[skill.level] || "text-slate-400"
                            }`}
                          >
                            {skill.level === "Hands-on Experience"
                              ? "Hands-on"
                              : skill.level === "Working Knowledge"
                                ? "Working"
                                : "Familiar"}
                          </span>

                        </div>
                      ))}

                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-5 pt-3 border-t border-white/[0.04] text-[11px] font-mono text-slate-500 flex flex-wrap items-center justify-between gap-2">

                    <span className="text-emerald-400/80 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 shrink-0 rounded-full bg-emerald-400" />
                      Verified Stack
                    </span>

                    <span className="text-slate-600 shrink-0">
                      0{idx + 1} / 06
                    </span>

                  </div>

                </div>
              </ScrollReveal>
            );
          })}

        </div>

      </div>
    </section>
  );
}
