
import React, { useState, useRef } from 'react';
import { certificationsData } from '../data/portfolioData';
import {
  Award,
  ExternalLink,
  Calendar,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  ArrowUp,
  FileText,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function Certifications() {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const credentialsRef = useRef(null);
  const detailsRef = useRef(null);

  const activeCert = certificationsData[selectedIndex];

  const scrollToElement = (element) => {
    if (!element) return;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    element.scrollIntoView({
      behavior: reduceMotion ? 'instant' : 'smooth',
      block: 'start',
    });
  };

  const handleSelect = (index) => {
    setSelectedIndex(index);

    // Automatically display certificate details on mobile.
    if (window.matchMedia('(max-width: 1023px)').matches) {
      requestAnimationFrame(() => {
        scrollToElement(detailsRef.current);
      });
    }
  };

  const handleHover = (index) => {
    // Preserve hover selection only on desktop devices
    // with an accurate pointing device.
    if (
      window.matchMedia(
        '(min-width: 1024px) and (hover: hover) and (pointer: fine)'
      ).matches
    ) {
      setSelectedIndex(index);
    }
  };

  const handleBack = () => {
    scrollToElement(credentialsRef.current);
  };

  const hasCertificateLink =
    Boolean(activeCert?.link?.trim()) &&
    activeCert.link.trim() !== '#';

  return (
    <section
      id="certifications"
      className="py-16 sm:py-20 lg:py-24 relative bg-[#07080c]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">

        {/* Section Header */}
        <ScrollReveal direction="up">
          <div className="mb-8 sm:mb-12">

            <div className="flex items-center gap-2
              text-cyan-400 font-mono text-xs uppercase
              tracking-wider mb-2">

              <Award className="w-3.5 h-3.5 shrink-0" />

              <span>Verified Qualifications</span>

            </div>

            <h2 className="text-[clamp(1.75rem,7vw,2.25rem)]
              sm:text-4xl font-extrabold text-white
              tracking-tight leading-tight break-words">

              Certifications & Specialized Training

            </h2>

            <p className="text-sm text-slate-400
              mt-3 max-w-xl leading-relaxed">

              Explore my professional credentials,
              specialized training programs, curriculum
              outcomes, industry partners, and technology
              stacks.

            </p>

          </div>
        </ScrollReveal>

        {activeCert ? (

          <div className="grid grid-cols-1 lg:grid-cols-12
            gap-5 sm:gap-8 items-start">

            {/* Credential Selector */}
            <div
              ref={credentialsRef}
              className="lg:col-span-5 min-w-0
                space-y-2.5 scroll-mt-24"
            >

              {/* Selector Header */}
              <div className="flex flex-wrap items-center
                justify-between gap-2 text-[10px]
                sm:text-xs font-mono text-slate-400
                pb-2 px-1">

                <span>
                  ACCREDITED CREDENTIALS ({certificationsData.length})
                </span>

                <span className="text-cyan-400 lg:hidden">
                  Tap to inspect
                </span>

                <span className="hidden lg:inline text-cyan-400">
                  Hover / Click to switch
                </span>

              </div>

              {/* Certificate Selector Cards */}
              {certificationsData.map((cert, idx) => {
                const isActive = selectedIndex === idx;

                return (
                  <button
                    key={cert.id || idx}
                    type="button"
                    onMouseEnter={() => handleHover(idx)}
                    onClick={() => handleSelect(idx)}
                    aria-pressed={isActive}
                    aria-controls="certificate-details"
                    className={`w-full text-left
                      p-4 sm:p-5 rounded-xl cursor-pointer
                      transition-all duration-200 border
                      relative min-w-0
                      focus-visible:outline
                      focus-visible:outline-2
                      focus-visible:outline-cyan-400
                      ${
                        isActive
                          ? 'bg-[#141724] border-cyan-400/70 shadow-lg shadow-cyan-500/10'
                          : 'bg-[#0f1118]/70 border-white/[0.06] hover:bg-[#131520] hover:border-white/[0.14]'
                      }`}
                  >

                    {/* Active Indicator */}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-3
                          bottom-3 w-1 bg-cyan-400
                          rounded-r-full"
                      />
                    )}

                    {/* Issuer & Date */}
                    <div className="flex flex-wrap
                      items-start justify-between gap-2
                      text-xs font-mono mb-2">

                      <span className={`text-[11px]
                        min-w-0 break-words ${
                          isActive
                            ? 'text-cyan-300 font-semibold'
                            : 'text-slate-400'
                        }`}>

                        {cert.partner ||
                          cert.issuer?.split(',')[0]}

                      </span>

                      <span className="text-[11px]
                        text-slate-400 shrink-0">

                        {cert.date}

                      </span>

                    </div>

                    {/* Certificate Name */}
                    <span className={`block text-sm
                      sm:text-base font-bold tracking-tight
                      leading-snug break-words
                      transition-colors ${
                        isActive
                          ? 'text-white'
                          : 'text-slate-300'
                      }`}>

                      {cert.name}

                    </span>

                    {/* Selector Footer */}
                    <div className="flex items-center
                      justify-between gap-3 mt-3 pt-3
                      border-t border-white/[0.06]
                      text-[11px] font-mono">

                      <span className="text-slate-400
                        min-w-0 break-words">

                        {cert.shortSkills?.split(',')[0]}

                      </span>

                      <span className={`flex items-center
                        gap-1 shrink-0 ${
                          isActive
                            ? 'text-cyan-400'
                            : 'text-slate-400'
                        }`}>

                        <span>Inspect</span>

                        <ChevronRight
                          aria-hidden="true"
                          className="w-3.5 h-3.5"
                        />

                      </span>

                    </div>

                  </button>
                );
              })}

            </div>

            {/* Certificate Details Panel */}
            <div
              ref={detailsRef}
              id="certificate-details"
              aria-labelledby="active-certificate-title"
              className="lg:col-span-7 min-w-0
                lg:sticky lg:top-28 scroll-mt-24"
            >

              <div className="rounded-2xl bg-[#11131c]
                border border-cyan-500/30
                p-4 sm:p-6 lg:p-8
                shadow-2xl shadow-black/20
                relative overflow-hidden">

                {/* Ambient Corner Glow */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 right-0
                    w-48 h-48 bg-cyan-500/[0.07]
                    blur-3xl pointer-events-none"
                />

                <div className="relative z-10">

                  {/* Mobile Back Button */}
                  <button
                    type="button"
                    onClick={handleBack}
                    className="lg:hidden flex items-center
                      justify-center gap-2 w-full
                      min-h-[44px] px-3 py-2 mb-5
                      rounded-lg bg-white/[0.03]
                      border border-white/[0.08]
                      text-slate-400 text-xs font-mono
                      hover:text-cyan-400
                      hover:border-cyan-500/30
                      transition-colors
                      focus-visible:outline
                      focus-visible:outline-2
                      focus-visible:outline-cyan-400"
                  >

                    <ArrowUp className="w-3.5 h-3.5 shrink-0" />

                    Back to Credentials

                  </button>

                  {/* Terminal Status Header */}
                  <div className="flex flex-wrap
                    items-center justify-between gap-3
                    pb-4 border-b border-white/[0.08]
                    mb-5">

                    <div className="flex items-center
                      gap-2 min-w-0">

                      <span
                        aria-hidden="true"
                        className="relative flex
                          h-2.5 w-2.5 shrink-0"
                      >

                        <span className="motion-safe:animate-ping
                          absolute inline-flex h-full w-full
                          rounded-full bg-emerald-400
                          opacity-75" />

                        <span className="relative inline-flex
                          rounded-full h-2.5 w-2.5
                          bg-emerald-500" />

                      </span>

                      <span className="font-mono
                        text-[10px] sm:text-xs font-bold
                        text-cyan-300 uppercase
                        tracking-wider leading-relaxed">

                        Verified Curriculum Specification

                      </span>

                    </div>

                    <span className="inline-flex items-center
                      gap-1.5 text-[11px] font-mono
                      px-2.5 py-1 rounded-full
                      bg-emerald-500/10 text-emerald-400
                      border border-emerald-500/20">

                      <Calendar className="w-3 h-3 shrink-0" />

                      {activeCert.date}

                    </span>

                  </div>

                  {/* Program Title */}
                  <div className="space-y-2 mb-4">

                    <h3
                      id="active-certificate-title"
                      className="text-xl sm:text-2xl
                        font-extrabold text-white
                        tracking-tight leading-snug
                        [overflow-wrap:anywhere]"
                    >

                      {activeCert.name}

                    </h3>

                    {/* Issuing Authority */}
                    <div className="flex items-start
                      gap-2 text-xs font-mono
                      text-emerald-400">

                      <ShieldCheck
                        className="w-4 h-4 mt-0.5 shrink-0"
                      />

                      <span className="min-w-0
                        break-words leading-relaxed">

                        Issued By: {activeCert.issuer}

                      </span>

                    </div>

                  </div>

                  {/* Program Summary */}
                  {activeCert.summary && (
                    <p className="text-sm text-slate-300
                      leading-relaxed mb-5 break-words">

                      {activeCert.summary}

                    </p>
                  )}

                  {/* Verified Competencies */}
                  {activeCert.keyOutcomes?.length > 0 && (
                    <div className="p-3.5 sm:p-4
                      rounded-xl bg-[#090b10]
                      border border-white/[0.06]
                      mb-5 space-y-3">

                      <h4 className="text-[11px]
                        sm:text-xs font-mono font-semibold
                        text-cyan-400 tracking-wider
                        uppercase leading-relaxed">

                        Verified Competencies & Applied Learning

                      </h4>

                      <ul className="space-y-3">

                        {activeCert.keyOutcomes.map(
                          (outcome, oIdx) => (
                            <li
                              key={oIdx}
                              className="flex items-start
                                gap-2.5 text-xs sm:text-sm
                                text-slate-300 leading-relaxed"
                            >

                              <CheckCircle2
                                aria-hidden="true"
                                className="w-4 h-4
                                  text-emerald-400
                                  shrink-0 mt-0.5"
                              />

                              <span className="min-w-0
                                [overflow-wrap:anywhere]">

                                {outcome}

                              </span>

                            </li>
                          )
                        )}

                      </ul>

                    </div>
                  )}

                  {/* Technologies & Tools */}
                  {activeCert.tools?.length > 0 && (
                    <div className="mb-6">

                      <h4 className="text-xs font-mono
                        text-slate-400 block mb-3">

                        Core Tools & Ecosystem

                      </h4>

                      <div className="flex flex-wrap gap-2">

                        {activeCert.tools.map((tool, tIdx) => (
                          <span
                            key={tIdx}
                            className="text-[11px] sm:text-xs
                              font-mono px-2.5 sm:px-3 py-1.5
                              rounded-md bg-white/[0.04]
                              text-slate-200
                              border border-white/[0.08]
                              max-w-full
                              [overflow-wrap:anywhere]"
                          >

                            {tool}

                          </span>
                        ))}

                      </div>

                    </div>
                  )}

                  {/* Footer Actions */}
                  <div className="pt-4
                    border-t border-white/[0.08]
                    flex flex-col xl:flex-row
                    xl:items-center justify-between
                    gap-4 text-xs font-mono">

                    {/* Credential Status */}
                    <div className="flex items-center
                      gap-1.5 text-emerald-400">

                      <ShieldCheck
                        className="w-4 h-4 shrink-0"
                      />

                      <span>
                        Credential Status: Certified
                      </span>

                    </div>

                    {/* Certificate Document */}
                    {hasCertificateLink ? (

                      <a
                        href={activeCert.link}
                        className="inline-flex items-center
                          justify-center gap-2
                          min-h-[44px] px-4 py-2.5
                          rounded-lg bg-cyan-500/10
                          border border-cyan-500/25
                          text-cyan-400 hover:text-cyan-300
                          hover:bg-cyan-500/20
                          font-medium text-center
                          transition-colors
                          focus-visible:outline
                          focus-visible:outline-2
                          focus-visible:outline-cyan-400"
                      >

                        <FileText className="w-4 h-4 shrink-0" />

                        <span>View Certificate Document</span>

                        <ExternalLink
                          aria-hidden="true"
                          className="w-3.5 h-3.5 shrink-0"
                        />

                      </a>

                    ) : (

                      <span className="inline-flex
                        items-center justify-center gap-2
                        min-h-[44px] px-4 py-2.5
                        rounded-lg bg-white/[0.03]
                        border border-white/[0.06]
                        text-slate-400 text-center">

                        <FileText className="w-4 h-4 shrink-0" />

                        Certificate document unavailable

                      </span>

                    )}

                  </div>

                </div>

              </div>

            </div>

          </div>

        ) : (

          /* Empty Credentials State */
          <div className="rounded-2xl border
            border-dashed border-white/10
            bg-[#11131c] py-12 px-4 text-center">

            <Award className="w-10 h-10 text-cyan-400
              mx-auto mb-4" />

            <h3 className="text-lg font-bold text-white">
              No credentials available yet
            </h3>

            <p className="text-sm text-slate-400 mt-2">
              Certifications and specialized training
              programs will appear here.
            </p>

          </div>

        )}

      </div>
    </section>
  );
}
