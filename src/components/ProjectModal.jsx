
import React, { useEffect } from 'react';
import {
  X,
  ExternalLink,
  Github,
  CheckCircle,
  Server,
  HelpCircle,
  Layers,
  Lightbulb,
  Target,
  Database,
  BarChart3,
  Code2
} from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  const detailedStack = project.technologyStack;
  const hasDetailedContent =
    project.overview ||
    project.keyFeatures ||
    project.technicalArchitecture ||
    project.dataScienceFutureScope ||
    project.vision;

  const SectionHeading = ({ icon: Icon, children, color = 'cyan' }) => (
    <div className={`flex items-center gap-2 text-${color}-400 text-xs sm:text-sm font-mono font-semibold mb-3`}>
      <Icon className="w-4 h-4 shrink-0" />
      <h3>{children}</h3>
    </div>
  );

  const InfoSection = ({ icon: Icon, title, children, color = 'cyan' }) => (
    <section className="space-y-2">
      <SectionHeading icon={Icon} color={color}>
        {title}
      </SectionHeading>
      {children}
    </section>
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#11131c] border border-cyan-500/40 shadow-2xl p-5 sm:p-8 space-y-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="sticky top-0 float-right z-10 -mt-1 -mr-1 p-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.12] text-slate-400 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Project header */}
        <header className="pr-10 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
              {project.displayCategory || project.category}
            </span>

            {project.badge && (
              <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/[0.05] text-slate-300 border border-white/[0.08]">
                {project.badge}
              </span>
            )}

            <span className="text-xs font-mono text-slate-400">
              {project.status}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
            {project.name}
          </h2>

          {project.domain && (
            <p className="text-xs sm:text-sm font-mono text-cyan-300/80">
              {project.domain}
            </p>
          )}

          {project.context && (
            <p className="text-xs sm:text-sm text-slate-400">
              {project.context}
            </p>
          )}
        </header>

        {/* Overview */}
        {(project.overview || project.description) && (
          <InfoSection icon={Layers} title="Project Overview">
            <p className="text-sm text-slate-300 leading-7">
              {project.overview || project.description}
            </p>
          </InfoSection>
        )}

        {/* Problem statement */}
        {project.problem && (
          <div className="p-4 sm:p-5 rounded-xl bg-rose-500/[0.04] border border-rose-500/20">
            <SectionHeading icon={HelpCircle} color="rose">
              Problem Statement
            </SectionHeading>
            <p className="text-sm text-slate-300 leading-7">
              {project.problem}
            </p>
          </div>
        )}

        {/* Proposed solution */}
        {project.solution && (
          <InfoSection icon={Lightbulb} title="Proposed Solution">
            <p className="text-sm text-slate-300 leading-7">
              {project.solution}
            </p>
          </InfoSection>
        )}

        {/* Key features */}
        {project.keyFeatures?.length > 0 && (
          <InfoSection icon={CheckCircle} title="Key Features">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.keyFeatures.map((feature, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-3 rounded-lg bg-white/[0.03] border border-white/[0.06]"
                >
                  <CheckCircle className="w-4 h-4 mt-0.5 text-emerald-400 shrink-0" />
                  <p className="text-sm text-slate-300 leading-6">{feature}</p>
                </div>
              ))}
            </div>
          </InfoSection>
        )}

        {/* Technical architecture and contribution */}
        {(project.technicalArchitecture || project.contribution) && (
          <div className="p-4 sm:p-5 rounded-xl bg-cyan-500/[0.04] border border-cyan-500/20">
            <SectionHeading icon={Server}>
              Technical Architecture & My Contribution
            </SectionHeading>

            {project.technicalArchitecture && (
              <p className="text-sm text-slate-300 leading-7 mb-3">
                {project.technicalArchitecture}
              </p>
            )}

            {project.contribution && (
              <p className="text-sm text-slate-400 leading-7">
                <strong className="text-slate-200">My contribution:</strong>{' '}
                {project.contribution}
              </p>
            )}

            {project.contributionDetails?.length > 0 && (
              <ul className="space-y-2 mt-3">
                {project.contributionDetails.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-slate-300 leading-6">
                    <span className="text-cyan-400 mt-1">▹</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Technology stack */}
        <InfoSection icon={Code2} title="Technology Stack">
          {detailedStack && !Array.isArray(detailedStack) ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Object.entries(detailedStack).map(([category, technologies]) => (
                <div
                  key={category}
                  className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"
                >
                  <h4 className="text-xs font-mono text-cyan-300 mb-3 capitalize">
                    {category.replace(/([A-Z])/g, ' $1')}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {technologies.map((technology, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-mono px-2.5 py-1 rounded-lg bg-white/[0.05] text-slate-200 border border-white/[0.08]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {(project.stack || []).map((technology, idx) => (
                <span
                  key={idx}
                  className="text-xs font-mono px-2.5 py-1 rounded-lg bg-white/[0.04] text-slate-200 border border-white/[0.08]"
                >
                  {technology}
                </span>
              ))}
            </div>
          )}
        </InfoSection>

        {/* Data science and future scope */}
        {project.dataScienceFutureScope?.length > 0 && (
          <div className="p-4 sm:p-5 rounded-xl bg-violet-500/[0.04] border border-violet-500/20">
            <SectionHeading icon={BarChart3} color="violet">
              Data Science & Future Scope
            </SectionHeading>

            <div className="space-y-4">
              {project.dataScienceFutureScope.map((item, idx) => (
                <div key={idx}>
                  <h4 className="text-sm font-semibold text-slate-200 mb-1">
                    {item.title}
                  </h4>
                  <p className="text-sm text-slate-400 leading-7">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Project vision */}
        {project.vision && (
          <div className="p-4 sm:p-5 rounded-xl bg-emerald-500/[0.04] border border-emerald-500/20">
            <SectionHeading icon={Target} color="emerald">
              Project Vision
            </SectionHeading>
            <p className="text-sm text-slate-300 leading-7">
              {project.vision}
            </p>
          </div>
        )}

        {/* Existing highlights for other projects */}
        {!hasDetailedContent && project.highlights?.length > 0 && (
          <InfoSection icon={CheckCircle} title="Key Highlights">
            <div className="space-y-2">
              {project.highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-start gap-2 text-sm text-slate-300">
                  <CheckCircle className="w-4 h-4 mt-0.5 text-emerald-400 shrink-0" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </InfoSection>
        )}

        {/* Repository and demo links */}
        {(project.github || project.liveDemo) && (
          <div className="pt-5 border-t border-white/[0.08] flex flex-wrap items-center gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-xs font-mono text-white transition-colors"
              >
                <Github className="w-4 h-4" />
                View GitHub Repository
                <ExternalLink className="w-3 h-3" />
              </a>
            )}

            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-xs font-mono text-slate-950 font-semibold transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </a>
            )}
          </div>
        )}

        <div className="pt-2 flex justify-end">
          <button
            onClick={onClose}
            className="text-xs font-mono text-slate-400 hover:text-white transition-colors"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
}
