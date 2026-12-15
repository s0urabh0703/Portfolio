import { createPortal } from 'react-dom';
import React, { useEffect, useRef } from 'react';
import {
  X,
  CheckCircle,
  Code2,
  Layers,
  Calendar,
  Award,
  Target,
  Lightbulb,
  Terminal,
  ArrowDown,
  UserRound,
  Users,
  Trophy,
  Stethoscope,
  TrendingUp,
  Mic,
  Pill,
  Brain,
  Gauge,
  Route,
  Map,
  BellRing,
  Siren,
  WifiOff,
  Cpu
} from 'lucide-react';

// Icons for individual project modules
const featureIcons = {
  'AI Symptom Checker': Stethoscope,
  'Predictive Patient Risk Model': TrendingUp,
  'Automated Clinical Documentation': Mic,
  'AI Medicine Information': Pill,

  'AI-Based Threat Extraction': Brain,
  'Dynamic Safety Index': Gauge,
  'Risk-Adjusted Route Optimization': Route,
  'Geospatial Safety Heatmaps': Map,
  'Crowdsourced Incident Reporting': Users,
  'Proactive Safety Alerts': BellRing,
  'SOS & Live Location Sharing': Siren,
  'Offline Safety Support': WifiOff
};

export default function ExperienceModal({ experience, onClose }) {

  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => { onCloseRef.current = onClose; }, [onClose]);
  const isOpen = Boolean(experience && !experience.placeholder);

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement;
    const body = document.body;
    const scrollY = window.scrollY;
    const scrollX = window.scrollX;
    const saved = {};
    for (const key of ['overflow', 'position', 'top', 'left', 'width']) saved[key] = body.style[key];
    Object.assign(body.style, { overflow: 'hidden', position: 'fixed', top: `-${scrollY}px`, left: `-${scrollX}px`, width: '100%' });
    closeRef.current?.focus({ preventScroll: true });
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); onCloseRef.current(); return; }
      if (e.key !== 'Tab') return;
      const nodes = Array.from(dialogRef.current?.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), [tabindex="0"]') || []).filter(el => el.getClientRects().length);
      const first = nodes[0], last = nodes[nodes.length - 1];
      if (!first) { e.preventDefault(); return; }
      if (!dialogRef.current.contains(document.activeElement) || (e.shiftKey && document.activeElement === first) || (!e.shiftKey && document.activeElement === last)) {
        e.preventDefault(); (e.shiftKey ? last : first).focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      Object.assign(body.style, saved);
      window.scrollTo({ top: scrollY, left: scrollX, behavior: 'instant' });
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, [isOpen]);

  if (!experience || experience.placeholder) return null;

  const isProposed = experience.status === 'Idea Submitted';

  const isProfessional = experience.id === 'chegg-expert';

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="experience-modal-title"
        className="relative w-full max-w-3xl max-h-[92vh] supports-[height:100dvh]:max-h-[calc(100dvh-24px)] sm:supports-[height:100dvh]:max-h-[calc(100dvh-48px)] flex flex-col rounded-2xl bg-[#11131c] border border-cyan-500/30 shadow-2xl shadow-black/80 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >

        {/* Sticky Terminal Header */}
        <div className="shrink-0 px-3 sm:px-6 py-2 bg-[#181b28] border-b border-white/[0.08] flex items-center justify-between">

          <div className="flex items-center gap-2 min-w-0">

            <div className="w-2.5 h-2.5 shrink-0 rounded-full bg-rose-500/80" />
            <div className="w-2.5 h-2.5 shrink-0 rounded-full bg-amber-500/80" />
            <div className="w-2.5 h-2.5 shrink-0 rounded-full bg-emerald-500/80" />

            <span className="ml-1 min-w-0 break-all text-[10px] sm:text-xs font-mono text-slate-400">
              {isProfessional
                ? 'experience_details'
                : 'hackathon_case_study'}
            </span>

          </div>

          <button
            type="button"
            ref={closeRef}
            onClick={onClose}
            className="shrink-0 min-w-[44px] min-h-[44px] flex items-center justify-center p-1.5 rounded-md hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

        </div>

        {/* Scrollable Modal Content */}
        <div className="flex-1 min-h-0 min-w-0 overflow-y-auto overscroll-contain p-3 sm:p-7 space-y-5 sm:space-y-6 [overflow-wrap:anywhere]">

          {/* Event Header */}
          <div>

            <div className="flex flex-wrap items-center gap-2 mb-3">

              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-cyan-400 uppercase tracking-widest">

                <Terminal className="w-3.5 h-3.5" />

                {isProfessional
                  ? 'Professional Experience'
                  : 'Technical Case Study'}

              </span>

              {experience.period && (
                <span className="flex items-center gap-1 text-xs font-mono text-slate-400">

                  <Calendar className="w-3 h-3 text-cyan-400" />

                  {experience.period}

                </span>
              )}

            </div>

            <h2
              id="experience-modal-title"
              className="text-xl sm:text-2xl font-bold text-white leading-tight"
            >
              {experience.role}
            </h2>

            {experience.projectName && (
              <h3 className="text-base sm:text-lg font-semibold text-cyan-300 mt-2">
                {experience.projectName}
              </h3>
            )}

            <div className="flex flex-wrap items-center gap-2 mt-3">

              {experience.type && (
                <span className="text-[11px] font-mono px-2 py-1 rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  {experience.type}
                </span>
              )}

              {experience.badge && (
                <span className="text-[11px] font-mono px-2 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-slate-300">
                  {experience.badge}
                </span>
              )}

            </div>

            {experience.status && (
              <div className="flex items-center gap-1.5 mt-3 text-xs font-mono text-emerald-400">

                <CheckCircle className="w-3.5 h-3.5" />

                {experience.status}

              </div>
            )}

            {experience.description && (
              <p className="mt-4 text-sm text-slate-400 leading-relaxed">
                {experience.description}
              </p>
            )}

          </div>


          {/* Team Information */}
          {(experience.teamName ||
            experience.teamId ||
            experience.problemId) && (

            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">

              {[
                {
                  label: 'Team Name',
                  value: experience.teamName
                },
                {
                  label: 'Team ID',
                  value: experience.teamId
                },
                {
                  label: 'Problem ID',
                  value: experience.problemId
                }
              ]
                .filter((item) => item.value)
                .map((item) => (

                  <div
                    key={item.label}
                    className="p-3 rounded-lg bg-white/[0.025] border border-white/[0.06]"
                  >

                    <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wide mb-1">
                      {item.label}
                    </p>

                    <p className="text-sm font-semibold text-cyan-300">
                      {item.value}
                    </p>

                  </div>

                ))}

            </div>

          )}

          {/* Problem Statement */}
          {experience.problem && (

            <div className="p-4 rounded-xl bg-rose-500/[0.04] border border-rose-500/20">

              <div className="flex items-center gap-2 mb-3">

                <Target className="w-4 h-4 shrink-0 text-rose-400" />

                <h4 className="text-sm font-semibold text-rose-300">
                  Problem Statement & Challenge
                </h4>

              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                {experience.problem}
              </p>

            </div>

          )}

          {/* Solution Overview */}
          {experience.solution && (

            <div className="p-4 rounded-xl bg-cyan-500/[0.04] border border-cyan-500/20">

              <div className="flex items-center gap-2 mb-3">

                <Lightbulb className="w-4 h-4 shrink-0 text-cyan-400" />

                <h4 className="text-sm font-semibold text-cyan-300">

                  {isProposed
                    ? 'Proposed Solution'
                    : isProfessional
                    ? 'Technical Approach'
                    : 'What We Created'}

                </h4>

              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                {experience.solution}
              </p>

            </div>

          )}

          {/* Core Module Tiles */}
          {experience.features?.length > 0 && (

            <div>

              <div className="flex items-center gap-2 mb-3">

                <Cpu className="w-4 h-4 shrink-0 text-cyan-400" />

                <h4 className="text-sm sm:text-base font-semibold text-white">

                  {isProposed
                    ? 'Proposed Core Modules'
                    : 'Core Modules'}

                </h4>

              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">

                {experience.features.map((feature, idx) => {

                  const Icon = featureIcons[feature.title] || Layers;

                  return (

                    <div
                      key={idx}
                      className="group p-4 rounded-xl bg-[#1a1e2a] border border-white/[0.05] hover:border-cyan-500/30 hover:bg-[#1c2430] transition-all duration-300"
                    >

                      <div className="w-9 h-9 flex items-center justify-center rounded-lg bg-cyan-500/10 border border-cyan-500/15 mb-3 group-hover:bg-cyan-500/15 transition-colors">

                        <Icon className="w-4 h-4 shrink-0 text-cyan-400" />

                      </div>

                      <h5 className="text-xs sm:text-sm font-semibold text-slate-100 mb-1.5">
                        {feature.title}
                      </h5>

                      <p className="text-xs text-slate-400 leading-relaxed">
                        {feature.description}
                      </p>

                    </div>

                  );

                })}

              </div>

            </div>

          )}

          {/* Visual Technical Architecture */}
          {experience.architecture?.length > 0 && (

            <div>

              <div className="flex items-center gap-2 mb-3">

                <Layers className="w-4 h-4 shrink-0 text-cyan-400" />

                <h4 className="text-sm sm:text-base font-semibold text-white">

                  {isProposed
                    ? 'Proposed Technical Architecture'
                    : 'Technical Architecture'}

                </h4>

              </div>

              <div className="p-4 sm:p-5 rounded-xl bg-[#0c0e14] border border-white/[0.06]">

                <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-4">

                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />

                  System Workflow

                </div>

                <div className="max-w-lg mx-auto">

                  {experience.architecture.map((step, idx) => (

                    <React.Fragment key={idx}>

                      <div className="flex items-center gap-3 p-3 rounded-lg bg-cyan-500/[0.05] border border-cyan-500/20 hover:border-cyan-400/40 transition-colors">

                        <span className="text-[10px] font-mono text-cyan-400/60 shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>

                        <div className="w-px h-5 bg-cyan-500/20 shrink-0" />

                        <span className="text-xs sm:text-sm text-cyan-200 leading-relaxed">
                          {step}
                        </span>

                      </div>

                      {idx < experience.architecture.length - 1 && (

                        <div className="flex justify-center py-2">

                          <ArrowDown className="w-4 h-4 shrink-0 text-slate-600" />

                        </div>

                      )}

                    </React.Fragment>

                  ))}

                </div>

              </div>

            </div>

          )}

          {/* Technology Stack */}
          {experience.stack?.length > 0 && (

            <div>

              <div className="flex items-center gap-2 mb-3">

                <Code2 className="w-4 h-4 shrink-0 text-cyan-400" />

                <h4 className="text-sm sm:text-base font-semibold text-white">

                  {experience.stackLabel || 'Technology Stack'}

                </h4>

              </div>

              <div className="flex flex-wrap gap-2">

                {experience.stack.map((tech, idx) => (

                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-lg bg-cyan-500/[0.06] border border-cyan-500/20 text-cyan-300 text-[11px] font-mono hover:bg-cyan-500/10 hover:border-cyan-500/40 transition-colors"
                  >
                    {tech}
                  </span>

                ))}

              </div>

            </div>

          )}

          {/* Individual Contributions */}
          {experience.contribution?.trim() && (

            <div className="p-4 rounded-xl bg-white/[0.025] border border-white/[0.08]">

              <div className="flex items-center gap-2 mb-3">

                <UserRound className="w-4 h-4 shrink-0 text-cyan-400" />

                <h4 className="text-sm font-semibold text-white">
                  My Role & Contributions
                </h4>

              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                {experience.contribution}
              </p>

            </div>

          )}

          {/* Key Learnings */}
          {experience.keyTakeaways?.length > 0 && (

            <div>

              <div className="flex items-center gap-2 mb-3">

                <Award className="w-4 h-4 shrink-0 text-cyan-400" />

                <h4 className="text-sm sm:text-base font-semibold text-white">
                  Key Learnings & Highlights
                </h4>

              </div>

              <div className="space-y-2">

                {experience.keyTakeaways.map((point, idx) => (

                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded-lg bg-white/[0.02] border border-white/[0.05]"
                  >

                    <CheckCircle className="w-4 h-4 shrink-0 text-emerald-400 shrink-0 mt-0.5" />

                    <p className="text-sm text-slate-300 leading-relaxed">
                      {point}
                    </p>

                  </div>

                ))}

              </div>

            </div>

          )}

          {/* Project Outcome */}
          {experience.outcome && (

            <div className="p-4 rounded-xl bg-emerald-500/[0.04] border border-emerald-500/20">

              <div className="flex items-center gap-2 mb-3">

                <Trophy className="w-4 h-4 shrink-0 text-emerald-400" />

                <h4 className="text-sm font-semibold text-emerald-300">
                  Project Outcome
                </h4>

              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                {experience.outcome}
              </p>

            </div>

          )}

        </div>

        {/* Sticky Footer */}
        <div className="shrink-0 px-3 sm:px-6 py-2 bg-[#0c0e14] border-t border-white/[0.08] flex items-center justify-between gap-3">

          <span className="hidden sm:block text-[10px] font-mono text-slate-500">
            Press ESC or click outside to dismiss
          </span>

          <span className="sm:hidden text-[10px] font-mono text-slate-500">
            {isProfessional ? "Experience" : "Case Study"}
          </span>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] shrink-0 px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-semibold transition-all active:scale-95"
          >
            Close Window
          </button>

        </div>

      </div>

    </div>,
    document.body
  );
}
