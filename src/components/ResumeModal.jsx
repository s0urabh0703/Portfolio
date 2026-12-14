
import React, { useEffect } from 'react';
import { X, Download, Printer } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function ResumeModal({ onClose }) {
  const resumeUrl = '/resume.pdf';

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const handlePrint = () => {
    window.open(resumeUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Resume Preview"
        className="relative w-full max-w-4xl h-[92vh] flex flex-col rounded-2xl bg-[#0e1017] border border-white/[0.12] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >

        {/* Modal Top Bar */}
        <div className="px-4 sm:px-6 py-4 border-b border-white/[0.08] bg-[#141622] flex flex-wrap items-center justify-between gap-3">

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold text-cyan-400">
              RESUME PREVIEW
            </span>

            <span className="text-[11px] text-slate-400 hidden sm:inline">
              • Printable & Downloadable
            </span>
          </div>

          {/* Resume Actions */}
          <div className="flex items-center gap-2">

            {/* Print / PDF Button */}
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-xs font-mono text-slate-200 transition-colors cursor-pointer"
              title="Open PDF for printing"
            >
              <Printer className="w-3.5 h-3.5 text-cyan-400" />
              <span>Print / PDF</span>
            </button>

            {/* Download Resume Button */}
            <a
              href={resumeUrl}
              download="Sourabh_Dewangan_Resume.pdf"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-xs font-mono text-slate-950 font-semibold transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
              aria-label="Close resume preview"
            >
              <X className="w-5 h-5" />
            </button>

          </div>
        </div>

        {/* Original Resume PDF Preview */}
        <div className="flex-1 min-h-0 bg-[#202124]">
          <iframe
            src={resumeUrl}
            title="Sourabh Dewangan Resume"
            className="w-full h-full border-0"
          />
        </div>

      </div>
    </div>
  );
}
