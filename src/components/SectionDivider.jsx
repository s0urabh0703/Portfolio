import React from 'react';

export default function SectionDivider({ label = "" }) {
  return (
    <div className="relative py-6 max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-center">
      {/* Outer gradient line */}
      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent relative">
        {/* Center glowing node */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 px-3 py-1 rounded-full bg-[#07080c] border border-cyan-500/30 text-[10px] font-mono text-cyan-400/90 shadow-[0_0_12px_rgba(6,182,212,0.25)]">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          {label ? <span>{label}</span> : <span>///</span>}
        </div>
      </div>
    </div>
  );
}
