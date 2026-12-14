import React, { useState } from 'react';
import { projectsData } from '../data/portfolioData';
import { Layers, ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function Projects({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Machine Learning", "Data Science", "Web Development", "Data Analytics"];

  const filteredProjects = projectsData.filter((p) =>
    activeCategory === "All" ? true : p.category === activeCategory
  );

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <ScrollReveal direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider mb-1">
                <Layers className="w-3.5 h-3.5" />
                <span>Engineering Work</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Featured Projects</h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-xl">
                Authentic applications, hackathon prototypes, and analytical pipelines. Click any project name or button for detailed architecture breakdowns.
              </p>
            </div>

            {/* Filter tabs */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-lg bg-[#11131c] border border-white/[0.08] text-xs font-mono">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1 rounded transition-all ${
                    activeCategory === cat
                      ? "bg-cyan-500/20 text-cyan-300 font-medium"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => (
            <ScrollReveal key={project.id} direction="pop" delay={idx * 80}>
              <div
                className="rounded-xl bg-[#11131c] border border-white/[0.08] hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between group hover:shadow-xl hover:shadow-cyan-500/10 overflow-hidden h-full"
              >
                {/* Card top banner - clicking anywhere in header or title triggers details modal */}
                <div className="p-5 pb-3">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] text-slate-300">
                      {project.badge}
                    </span>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                      project.status.includes('Completed') 
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                        : 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                    }`}>
                      {project.status}
                    </span>
                  </div>

                  {/* Clickable Project Title */}
                  <h3 
                    onClick={() => onSelectProject(project)}
                    className="text-base font-bold text-white hover:text-cyan-400 cursor-pointer transition-colors flex items-center justify-between group/title"
                    title="Click to view full project breakdown"
                  >
                    <span>{project.name}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-0 group-hover/title:opacity-100 text-cyan-400 transition-opacity shrink-0 ml-1" />
                  </h3>
                  
                  <p 
                    onClick={() => onSelectProject(project)}
                    className="text-xs font-mono text-cyan-400/80 mt-0.5 mb-3 line-clamp-1 cursor-pointer hover:underline"
                  >
                    {project.context}
                  </p>

                  <p 
                    onClick={() => onSelectProject(project)}
                    className="text-xs text-slate-400 leading-relaxed line-clamp-3 cursor-pointer hover:text-slate-300 transition-colors"
                  >
                    {project.description}
                  </p>
                </div>

                {/* Middle: Stack Pills */}
                <div className="px-5 py-2">
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.stack.slice(0, 4).map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.03] text-slate-300 border border-white/[0.05]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 4 && (
                      <span className="text-[10px] font-mono px-1.5 py-0.5 text-slate-500">
                        +{project.stack.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="p-5 pt-3 border-t border-white/[0.06] bg-[#0c0e14]/50 flex items-center justify-between text-xs font-mono">
                  <button
                    onClick={() => onSelectProject(project)}
                    className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 font-medium transition-colors cursor-pointer py-1"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-slate-400 hover:text-white flex items-center gap-1 transition-colors py-1 px-2 rounded hover:bg-white/[0.05]"
                      aria-label="GitHub Repo"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Code</span>
                    </a>
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
