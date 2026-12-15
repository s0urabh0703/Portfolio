
import React, { useState } from 'react';
import { projectsData } from '../data/portfolioData';
import {
  Layers,
  Github,
  ArrowUpRight,
  FolderOpen,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function Projects({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    "Machine Learning",
    "Data Science",
    "Web Development",
    "Data Analytics",
  ];

  const filteredProjects = projectsData.filter((p) =>
    activeCategory === "All"
      ? true
      : p.category === activeCategory
  );

  return (
    <section
      id="projects"
      className="py-16 sm:py-20 lg:py-24 relative"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <ScrollReveal direction="up">
          <div className="flex flex-col xl:flex-row
            xl:items-end justify-between
            mb-8 sm:mb-12 gap-5">

            <div className="min-w-0">

              <div className="flex items-center gap-2
                text-cyan-400 font-mono text-xs
                uppercase tracking-wider mb-1">

                <Layers className="w-3.5 h-3.5 shrink-0" />

                <span>Engineering Work</span>

              </div>

              <h2 className="text-3xl sm:text-4xl
                font-extrabold text-white tracking-tight">

                Featured Projects

              </h2>

              <p className="text-xs sm:text-sm
                text-slate-400 mt-2 max-w-xl
                leading-relaxed">

                Authentic applications, hackathon prototypes,
                and analytical pipelines. Click any project
                name or button for detailed architecture
                breakdowns.

              </p>

            </div>

            {/* Responsive Category Filters */}
            <div
              role="group"
              aria-label="Filter projects by category"
              className="grid grid-cols-2 sm:flex
                sm:flex-wrap sm:items-center
                gap-1.5 p-1.5 rounded-xl
                bg-[#11131c] border border-white/[0.08]
                text-xs font-mono w-full sm:w-fit
                xl:shrink-0"
            >

              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={activeCategory === cat}
                  className={`px-2 sm:px-3 py-2
                    min-h-[44px] lg:min-h-0
                    rounded-lg text-center
                    transition-all duration-200
                    focus-visible:outline
                    focus-visible:outline-2
                    focus-visible:outline-cyan-400
                    ${cat === "All"
                      ? "col-span-2"
                      : ""
                    }
                    ${
                      activeCategory === cat
                        ? "bg-cyan-500/20 text-cyan-300 font-medium shadow-inner"
                        : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.03]"
                    }`}
                >

                  {cat === "All" ? "All Projects" : cat}

                </button>
              ))}

            </div>

          </div>
        </ScrollReveal>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1
          md:grid-cols-2 lg:grid-cols-3
          gap-4 sm:gap-6">

          {filteredProjects.map((project, idx) => (
            <ScrollReveal
              key={project.id}
              direction="pop"
              delay={idx * 80}
            >

              <article className="relative rounded-2xl
                bg-[#11131c] border border-white/[0.08]
                hover:border-cyan-500/40
                transition-all duration-300
                flex flex-col group
                hover:shadow-xl hover:shadow-cyan-500/10
                motion-safe:lg:hover:-translate-y-1
                overflow-hidden h-full min-w-0">

                {/* Decorative Top Accent */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0
                    h-[2px] bg-gradient-to-r
                    from-transparent via-cyan-500/60
                    to-transparent
                    opacity-60 group-hover:opacity-100
                    transition-opacity duration-300"
                />

                {/* Project Information */}
                <div className="p-4 sm:p-5 pb-3 flex-1">

                  {/* Project Badges */}
                  <div className="flex flex-wrap
                    items-center justify-between
                    gap-2 mb-4">

                    <span className="text-[10px]
                      sm:text-[11px] font-mono
                      px-2 py-1 rounded-md
                      bg-white/[0.04]
                      border border-white/[0.08]
                      text-slate-300
                      max-w-full break-words">

                      {project.badge}

                    </span>

                    <span className={`inline-flex
                      items-center gap-1.5
                      text-[10px] font-mono
                      px-2 py-1 rounded-md
                      border max-w-full break-words
                      ${
                        project.status.includes('Completed')
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          : 'bg-amber-500/10 text-amber-300 border-amber-500/20'
                      }`}>

                      <span
                        aria-hidden="true"
                        className={`w-1.5 h-1.5 shrink-0
                          rounded-full ${
                            project.status.includes('Completed')
                              ? 'bg-emerald-400'
                              : 'bg-amber-400'
                          }`}
                      />

                      {project.status}

                    </span>

                  </div>

                  {/* Accessible Clickable Project Title */}
                  <h3 className="text-base sm:text-lg
                    font-bold text-white leading-snug">

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="w-full flex items-start
                        justify-between gap-2
                        text-left min-h-[44px]
                        hover:text-cyan-400
                        transition-colors
                        group/title rounded-md
                        focus-visible:outline
                        focus-visible:outline-2
                        focus-visible:outline-cyan-400"
                      aria-label={`View details for ${project.name}`}
                    >

                      <span className="min-w-0
                        [overflow-wrap:anywhere]">

                        {project.name}

                      </span>

                      <ArrowUpRight
                        aria-hidden="true"
                        className="w-4 h-4 mt-1
                          text-cyan-400 shrink-0
                          opacity-80
                          lg:opacity-0
                          lg:group-hover/title:opacity-100
                          lg:group-focus-visible/title:opacity-100
                          transition-opacity"
                      />

                    </button>

                  </h3>

                  {/* Project Context */}
                  <p className="text-xs font-mono
                    text-cyan-400/80 mt-1 mb-3
                    leading-relaxed
                    break-words lg:line-clamp-1">

                    {project.context}

                  </p>

                  {/* Project Description */}
                  <p className="text-sm lg:text-xs
                    text-slate-400 leading-relaxed
                    break-words lg:line-clamp-3">

                    {project.description}

                  </p>

                </div>

                {/* Technology Stack */}
                <div className="px-4 sm:px-5
                  pt-2 pb-4">

                  <div className="flex flex-wrap gap-1.5">

                    {project.stack.slice(0, 4).map(
                      (tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[10px]
                            font-mono px-2 py-1
                            rounded-md
                            bg-white/[0.03]
                            text-slate-300
                            border border-white/[0.05]
                            max-w-full
                            [overflow-wrap:anywhere]"
                        >

                          {tech}

                        </span>
                      )
                    )}

                    {project.stack.length > 4 && (
                      <span className="inline-flex
                        items-center text-[10px]
                        font-mono px-2 py-1
                        rounded-md text-cyan-400/80
                        bg-cyan-500/[0.05]
                        border border-cyan-500/10">

                        +{project.stack.length - 4}

                      </span>
                    )}

                  </div>

                </div>

                {/* Bottom Actions */}
                <div className="p-3 sm:p-4
                  border-t border-white/[0.06]
                  bg-[#0c0e14]/50
                  flex items-center gap-2
                  text-xs font-mono">

                  {/* View Details */}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="flex-1 min-w-0
                      min-h-[44px] lg:min-h-[38px]
                      px-3 py-2 rounded-lg
                      bg-cyan-500/[0.08]
                      border border-cyan-500/15
                      text-cyan-400
                      hover:text-cyan-300
                      hover:bg-cyan-500/15
                      hover:border-cyan-500/30
                      flex items-center justify-center
                      gap-2 font-medium
                      transition-all duration-200
                      focus-visible:outline
                      focus-visible:outline-2
                      focus-visible:outline-cyan-400"
                    aria-label={`View details for ${project.name}`}
                  >

                    <span>View Details</span>

                    <ArrowUpRight
                      aria-hidden="true"
                      className="w-3.5 h-3.5 shrink-0"
                    />

                  </button>

                  {/* GitHub Repository */}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0
                        min-h-[44px] lg:min-h-[38px]
                        px-3 py-2 rounded-lg
                        bg-white/[0.03]
                        border border-white/[0.08]
                        text-slate-400
                        hover:text-white
                        hover:bg-white/[0.07]
                        flex items-center justify-center
                        gap-1.5
                        transition-all duration-200
                        focus-visible:outline
                        focus-visible:outline-2
                        focus-visible:outline-cyan-400"
                      aria-label={`GitHub repository for ${project.name} (opens in a new tab)`}
                    >

                      <Github
                        aria-hidden="true"
                        className="w-4 h-4 shrink-0"
                      />

                      <span>Code</span>

                    </a>
                  )}

                </div>

              </article>

            </ScrollReveal>
          ))}

        </div>

        {/* Empty Category State */}
        {filteredProjects.length === 0 && (
          <div
            role="status"
            className="py-12 px-4 text-center
              rounded-2xl bg-[#11131c]/50
              border border-dashed border-white/10"
          >

            <div className="w-12 h-12 mx-auto
              rounded-xl bg-cyan-500/10
              border border-cyan-500/20
              flex items-center justify-center mb-4">

              <FolderOpen className="w-6 h-6 text-cyan-400" />

            </div>

            <h3 className="text-base font-semibold
              text-white">

              No projects in this category yet

            </h3>

            <p className="text-sm text-slate-400
              mt-2">

              Explore the other categories to discover
              more of my work.

            </p>

            <button
              type="button"
              onClick={() => setActiveCategory("All")}
              className="mt-5 px-4 py-2
                min-h-[44px] rounded-lg
                bg-cyan-500/10
                border border-cyan-500/20
                text-cyan-400 text-xs font-mono
                hover:bg-cyan-500/20
                transition-colors
                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-cyan-400"
            >

              View All Projects

            </button>

          </div>
        )}

      </div>
    </section>
  );
}
