import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, Download, ExternalLink, FileText, Printer } from 'lucide-react';

export default function ResumeModal({ onClose }) {
  const resumeUrl = '/resume.pdf';
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => { onCloseRef.current = onClose; }, [onClose]);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const body = document.body;
    const previousOverflow = body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    closeRef.current?.focus({ preventScroll: true });

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
      }
      if (event.key !== 'Tab') return;
      const items = Array.from(dialogRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), iframe, [tabindex="0"]'
      ) || []).filter((item) => item.getClientRects().length > 0);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (!dialogRef.current?.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      body.style.overflow = previousOverflow;
      document.documentElement.style.overflow = previousRootOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, []);

  const actionClass = 'inline-flex min-h-[44px] min-w-0 items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-mono text-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400';

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-md p-2 sm:p-4 lg:p-6" onClick={onClose}>
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="resume-modal-title" onClick={(event) => event.stopPropagation()}
        className="relative flex w-full max-w-4xl max-h-[calc(100dvh-1rem)] sm:max-h-[calc(100dvh-2rem)] lg:h-[92dvh] lg:max-h-[calc(100dvh-3rem)] flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0e1017] shadow-2xl">
        <header className="shrink-0 border-b border-white/[0.08] bg-[#141622] px-3 py-2 sm:px-5">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <h2 id="resume-modal-title" className="font-mono text-xs font-bold tracking-wide text-cyan-400">RESUME PREVIEW</h2>
              <p className="mt-1 text-xs text-slate-400">Printable &amp; Downloadable</p>
            </div>
            <button ref={closeRef} type="button" onClick={onClose} aria-label="Close resume preview" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-slate-300 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400">
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain lg:flex lg:flex-col lg:overflow-hidden">
          <div className="grid grid-cols-1 gap-2 border-b border-white/[0.08] bg-[#141622] p-3 min-[360px]:grid-cols-2 lg:shrink-0 lg:flex lg:justify-end lg:px-5">
            <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className={`${actionClass} border border-white/10 bg-white/[0.05] text-slate-200 hover:bg-white/10`}>
              <Printer className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
              <span>Open / Print PDF</span><ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
            </a>
            <a href={resumeUrl} download="Sourabh_Dewangan_Resume.pdf" className={`${actionClass} bg-cyan-500 font-semibold text-slate-950 hover:bg-cyan-400`}>
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" /><span>Download PDF</span>
            </a>
          </div>
          <div className="p-5 text-center sm:p-8 lg:hidden">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-500/25 bg-cyan-500/10">
              <FileText className="h-8 w-8 text-cyan-400" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-bold text-white">Sourabh Dewangan</h3>
            <p className="mt-1 font-mono text-xs text-cyan-300">Resume · PDF Document</p>
            <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-slate-300">Open the PDF in your device's viewer for the best reading and printing experience, or download a copy for later.</p>
            <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className={`${actionClass} mx-auto mt-5 w-full max-w-sm border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20`}>
              <FileText className="h-4 w-4 shrink-0" aria-hidden="true" /> View Resume <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
          <div className="hidden min-h-0 flex-1 bg-[#202124] lg:block">
            <iframe src={resumeUrl} title="Sourabh Dewangan Resume" className="h-full w-full border-0" />
          </div>
          <p className="hidden shrink-0 border-t border-white/[0.08] px-4 py-2 text-xs text-slate-400 lg:block">Preview not displaying? Use Open / Print PDF or Download PDF above.</p>
        </div>
      </div>
    </div>, document.body
  );
}
