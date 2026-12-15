
import React, { useState } from 'react';
import { experienceData } from '../data/portfolioData';
import {
  Briefcase,
  ArrowUpRight,
  ChevronRight
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import ExperienceModal from './ExperienceModal';

export default function Experience() {
  const [selectedExp, setSelectedExp] = useState(null);

  return (
    <section id="experience" className="py-16 sm:py-20 lg:py-24 relative bg-[#090a0f]/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <ScrollReveal direction="up">
          <div className="mb-8 sm:mb-12">

            <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider mb-2">
              <Briefcase className="w-3.5 h-3.5 shrink-0" />
              <span>Competitive Engineering & Innovation</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Hackathons & Innovation
            </h2>

            <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-xl">
              Real-world challenges. Collaborative engineering.
              Innovative solutions.
            </p>

          </div>
        </ScrollReveal>

        {/* Compact Timeline */}
        <div className="relative border-l border-white/10 ml-2 sm:ml-4 pl-4 sm:pl-8 space-y-5">

          {experienceData.map((item, idx) => (
            <ScrollReveal
              key={item.id || idx}
              direction="up"
              delay={idx * 100}
            >

              <div className="relative group">

                {/* Timeline Dot */}
                <div className="absolute -left-[23px] sm:-left-[39px] top-5 w-4 h-4 rounded-full bg-[#090a0f] border-2 border-cyan-400 group-hover:bg-cyan-400 transition-colors shadow-[0_0_8px_rgba(6,182,212,0.6)]" />

                <div className="min-w-0 p-3 sm:p-5 rounded-xl bg-[#11131c] border border-white/[0.08] hover:border-cyan-500/40 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/5">

                  {/* SIH - Title Only */}
                  {item.placeholder ? (

                    <h3 className="text-base sm:text-lg font-bold text-white break-words">
                      {item.role}
                    </h3>

                  ) : (

                    <>

                      {/* Title & Year */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">

                        <h3>
                          <button
                            type="button"
                            onClick={() => setSelectedExp(item)}
                            className="text-base sm:text-lg font-bold text-white break-words hover:text-cyan-400 transition-colors flex items-start gap-1.5 text-left group/head min-h-[44px] items-center focus-visible:outline focus-visible:outline-cyan-400"
                          >
                            <span className="min-w-0 [overflow-wrap:anywhere]">{item.role}</span>

                            <ArrowUpRight className="w-4 h-4 text-cyan-400 shrink-0 group-hover/head:translate-x-0.5 group-hover/head:-translate-y-0.5 transition-transform" />

                          </button>
                        </h3>

                        {item.period && (
                          <span className="text-xs font-mono text-cyan-400">
                            {item.period}
                          </span>
                        )}

                      </div>

                      {/* Project Name */}
                      {item.projectName && (
                        <h4 className="text-sm font-semibold text-cyan-300 mb-1.5">
                          {item.projectName}
                        </h4>
                      )}

                      {/* Category */}
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-400 mb-3">

                        {item.type && (
                          <span>{item.type}</span>
                        )}

                        {item.badge && (
                          <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] text-slate-300">
                            {item.badge}
                          </span>
                        )}

                      </div>

                      {/* Short Description */}
                      {item.description && (
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed lg:line-clamp-2 mb-3">
                          {item.description}
                        </p>
                      )}

                      {/* Compact Technology Tags */}
                      {item.stack?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-3">

                          {item.stack.slice(0, 5).map((tech, techIdx) => (
                            <span
                              key={techIdx}
                              className="px-2 py-0.5 rounded-md bg-cyan-500/[0.05] border border-cyan-500/15 text-cyan-300 text-[10px] font-mono max-w-full [overflow-wrap:anywhere]"
                            >
                              {tech}
                            </span>
                          ))}

                          {item.stack.length > 5 && (
                            <span className="px-2 py-0.5 rounded-md bg-white/[0.03] border border-white/[0.06] text-slate-400 text-[10px] font-mono max-w-full [overflow-wrap:anywhere]">
                              +{item.stack.length - 5} more
                            </span>
                          )}

                        </div>
                      )}

                      {/* Footer */}
                      <div className="pt-3 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2">

                        <button
                          type="button"
                          onClick={() => setSelectedExp(item)}
                          className="text-xs font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-medium transition-colors min-h-[44px] px-3 py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 focus-visible:outline focus-visible:outline-cyan-400"
                        >
                          <span>
                            {item.id === 'chegg-expert'
                              ? 'Explore Experience'
                              : 'Explore Case Study'}
                          </span>

                          <ChevronRight className="w-3.5 h-3.5 shrink-0" />

                        </button>

                        {item.status && (
                          <span className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400">

                            <span className="w-1.5 h-1.5 shrink-0 rounded-full bg-emerald-400" />

                            {item.status}

                          </span>
                        )}

                      </div>

                    </>

                  )}

                </div>

              </div>

            </ScrollReveal>
          ))}

        </div>

      </div>

      {/* Detailed Case Study Modal */}
      {selectedExp && (
        <ExperienceModal
          experience={selectedExp}
          onClose={() => setSelectedExp(null)}
        />
      )}

    </section>
  );
}
