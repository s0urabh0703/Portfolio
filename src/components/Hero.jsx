import React, { useState, useEffect } from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail, Terminal, MapPin, Sparkles, CheckCircle2, Play, RefreshCw } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Hero({ onOpenResume }) {
  const [terminalTab, setTerminalTab] = useState('bio');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isRunning, setIsRunning] = useState(false);
  const [runLogs, setRunLogs] = useState([]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleTerminalTilt = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 25;
    const y = (e.clientY - rect.top - rect.height / 2) / 25;
    setTilt({ x: -y, y: x });
  };

  const handleTerminalLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  
const runCodeSimulation = () => {
  if (isRunning) return;

  setIsRunning(true);
  setTerminalTab('exec');
  setRunLogs(["$ python sourabh.py --run-profile"]);

  setTimeout(() => {
    setRunLogs((prev) => [
      ...prev,
      "[1/5] Loading Data Science & Analytics profile..."
    ]);
  }, 400);

  setTimeout(() => {
    setRunLogs((prev) => [
      ...prev,
      "[2/5] Core stack: Python, SQL, ML & BI"
    ]);
  }, 850);

  setTimeout(() => {
    setRunLogs((prev) => [
      ...prev,
      "[3/5] Loading projects: Aashraya, Nexus Sentinel, Chhatravani..."
    ]);
  }, 1300);

  setTimeout(() => {
    setRunLogs((prev) => [
      ...prev,
      "[4/5] Workflow: Data → Analysis → Insights → Impact"
    ]);
  }, 1750);

  setTimeout(() => {
    setRunLogs((prev) => [
      ...prev,
      "[5/5] Candidate ready for new opportunities.",
      "Result: SUCCESS (exit_code: 0)"
    ]);

    setIsRunning(false);
  }, 2200);
};


  return (
    <section className="relative min-h-[92vh] pt-32 pb-16 flex items-center justify-center overflow-hidden bg-[#07080b]">
      
      {/* Interactive geometric background grid */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: '72px 72px',
        }}
      />

      {/* Ambient Radial Spotlight following cursor */}
      <div 
        className="absolute w-[600px] h-[600px] rounded-full pointer-events-none transition-all duration-300 ease-out opacity-25 blur-[130px]"
        style={{
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.25) 0%, rgba(16, 185, 129, 0.15) 35%, transparent 70%)',
          left: `${mousePos.x - 300}px`,
          top: `${mousePos.y - 300}px`,
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headlines & CTA */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono tracking-wide animate-fade-in-down">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              {personalInfo.availability}
            </div>

            {/* Main Greeting & Name with Staggered Slide In */}
            <div>
              <p className="text-sm font-mono text-cyan-400 mb-1 animate-fade-in-up delay-200">Hello, I'm</p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight drop-shadow-sm animate-title-reveal-1">
                {personalInfo.name}
              </h1>
              <h2 className="text-xl sm:text-2xl text-slate-300 font-medium mt-2.5 animate-fade-in-up delay-300">
                {personalInfo.headline}
              </h2>
            </div>

            {/* Supporting Text */}
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-xl animate-fade-in-up delay-300">
              {personalInfo.subHeadline}
            </p>

            {/* Education snapshot */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs font-mono text-slate-400 pt-1 animate-fade-in-up delay-400">
              <span className="flex items-center gap-1.5 text-slate-300">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" /> {personalInfo.location}
              </span>
              <span className="text-slate-600">•</span>
              <span>Amity University MP (2027)</span>
              <span className="text-slate-600">•</span>
              <span className="text-cyan-300 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-500/20">CGPA: {personalInfo.education.cgpa}</span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-3 animate-fade-in-up delay-500">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm transition-all shadow-lg shadow-cyan-500/20 hover:shadow-cyan-400/30 active:scale-95"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.09] border border-white/10 text-slate-200 text-sm font-medium transition-all active:scale-95"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>Download Resume</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.03] text-sm font-medium transition-all"
              >
                <Mail className="w-4 h-4 text-slate-400" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Quick Links */}
            <div className="flex items-center gap-4 pt-2 text-slate-400 text-xs font-mono animate-fade-in-up delay-600">
              <a 
                href={personalInfo.github} 
                target="_blank" 
                rel="noreferrer" 
                className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors"
              >
                <Github className="w-4 h-4" />  GitHub
              </a>
              <span className="text-slate-600">/</span>
              <a 
                href={personalInfo.linkedin} 
                target="_blank" 
                rel="noreferrer" 
                className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors"
              >
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
            </div>

          </div>

          {/* Right Column: 3D Gyroscopic Terminal Card with Interactive Code Runner */}
          <div className="lg:col-span-5 animate-fade-in-left delay-300">
            <div 
              onMouseMove={handleTerminalTilt}
              onMouseLeave={handleTerminalLeave}
              style={{
                transform: `perspective(1000px) rotateX(${tilt.x.toFixed(2)}deg) rotateY(${tilt.y.toFixed(2)}deg)`,
                transition: 'transform 0.15s ease-out',
              }}
              className="rounded-xl bg-[#11131c]/95 border border-white/[0.12] shadow-2xl shadow-black/80 overflow-hidden backdrop-blur-md hover:border-cyan-500/40 hover:shadow-cyan-500/10"
            >
              
              {/* Terminal header */}
              <div className="bg-[#181b28] px-4 py-3 border-b border-white/[0.07] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 font-mono text-xs text-slate-400">sourabh.py</span>
                </div>
                <div className="flex items-center gap-1 text-[11px] font-mono">
                  <button
                    onClick={() => setTerminalTab('bio')}
                    className={`px-2 py-0.5 rounded transition-colors ${terminalTab === 'bio' ? 'bg-cyan-500/20 text-cyan-300 font-semibold' : 'text-slate-400 hover:text-slate-200'}`}
                  >
                    bio
                  </button>
                  <button
                    onClick={() => setTerminalTab('stats')}
                    className={`px-2 py-0.5 rounded transition-colors ${terminalTab === 'stats' ? 'bg-cyan-500/20 text-cyan-300 font-semibold' : 'text-slate-400 hover:text-slate-200'}`}
                  >
                    specs
                  </button>
                  <button
                    onClick={() => {
                      if (runLogs.length === 0) runCodeSimulation();
                      else setTerminalTab('exec');
                    }}
                    className={`px-2 py-0.5 rounded transition-colors ${terminalTab === 'exec' ? 'bg-emerald-500/20 text-emerald-300 font-semibold' : 'text-slate-400 hover:text-slate-200'}`}
                  >
                    exec
                  </button>
                </div>
              </div>

              {/* Terminal Body */}
              <div className="p-5 font-mono text-xs leading-relaxed text-slate-300 space-y-3 min-h-[255px]">
                
{terminalTab === 'bio' && (
  <>
    <div className="text-slate-500">
      # Turning Data into Decisions
    </div>

    <div>
      <span className="text-purple-400">candidate</span> = &#123;
    </div>

    <div className="pl-4 space-y-1">

      <div>
        <span className="text-cyan-400">"name"</span>:{" "}
        <span className="text-amber-300">"Sourabh Dewangan"</span>,
      </div>

      <div>
        <span className="text-cyan-400">"role"</span>:{" "}
        <span className="text-amber-300">"Aspiring Data Scientist"</span>,
      </div>

      <div>
        <span className="text-cyan-400">"education"</span>:{" "}
        <span className="text-amber-300">"B.Tech CSE (Data Science)"</span>,
      </div>

      <div>
        <span className="text-cyan-400">"core_stack"</span>: [
        <span className="text-amber-300">"Python"</span>,{" "}
        <span className="text-amber-300">"SQL"</span>,{" "}
        <span className="text-amber-300">"C++"</span>],
      </div>

      <div>
        <span className="text-cyan-400">"focus_areas"</span>: [
        <span className="text-emerald-400">"Analytics"</span>,{" "}
        <span className="text-emerald-400">"ML"</span>,{" "}
        <span className="text-emerald-400">"BI"</span>],
      </div>

      <div>
        <span className="text-cyan-400">"exploring"</span>: [
        <span className="text-emerald-400">"Agentic AI"</span>,{" "}
        <span className="text-emerald-400">"Predictive Analytics"</span>],
      </div>

      <div>
        <span className="text-cyan-400">"mindset"</span>:{" "}
        <span className="text-amber-300">"Curiosity → Data → Impact"</span>,
      </div>

      <div>
        <span className="text-cyan-400">"available"</span>:{" "}
        <span className="text-purple-400">True</span>
      </div>

    </div>

    <div>&#125;</div>

    <div className="pt-2 text-slate-400 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2">

      <span className="flex items-center gap-1.5 text-slate-400">
        <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
        Transforming raw data into real impact.
      </span>

      <button
        onClick={runCodeSimulation}
        className="px-2 py-0.5 rounded bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 text-[10px] font-mono flex items-center gap-1 border border-emerald-500/30 transition-all"
      >
        <Play className="w-2.5 h-2.5 fill-current" />
        Run Script
      </button>

    </div>
  </>
)}


                {terminalTab === 'stats' && (
                  <>
                    <div className="text-slate-500"># Verified Academic Metrics</div>
                    <div className="space-y-2 pt-1">
                      <div className="flex justify-between items-center p-2 rounded bg-white/[0.02] border border-white/[0.04]">
                        <span className="text-slate-400">Current CGPA:</span>
                        <span className="text-cyan-400 font-bold">7.36 / 10.0</span>
                      </div>
                      <div className="flex justify-between items-center p-2 rounded bg-white/[0.02] border border-white/[0.04]">
                        <span className="text-slate-400">Graduation Year:</span>
                        <span className="text-emerald-400 font-semibold">2027</span>
                      </div>
                      <div className="flex justify-between items-center p-2 rounded bg-white/[0.02] border border-white/[0.04]">
                        <span className="text-slate-400">Hackathon Builds:</span>
                        <span className="text-amber-300 font-semibold">3 (BGI-Indore, Cyfuture, SIH)</span>
                      </div>
                      <div className="flex justify-between items-center p-2 rounded bg-white/[0.02] border border-white/[0.04]">
                        <span className="text-slate-400">Specialization:</span>
                        <span className="text-slate-200">Data Science & ML</span>
                      </div>
                    </div>
                  </>
                )}

                {terminalTab === 'exec' && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-slate-500 border-b border-white/[0.06] pb-1">
                      <span># Terminal Console Output</span>
                      <button
                        onClick={runCodeSimulation}
                        disabled={isRunning}
                        className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1 text-[10px]"
                      >
                        <RefreshCw className={`w-3 h-3 ${isRunning ? 'animate-spin' : ''}`} />
                        Rerun
                      </button>
                    </div>
                    {runLogs.map((log, idx) => (
                      <div
                        key={idx}
                        className={`text-[11px] leading-tight ${
                          log.startsWith('$') ? 'text-amber-300 font-bold' : log.includes('SUCCESS') ? 'text-emerald-400 font-bold' : 'text-slate-300'
                        }`}
                      >
                        {log}
                      </div>
                    ))}
                    {isRunning && (
                      <div className="text-xs text-cyan-400 animate-pulse">› processing simulation...</div>
                    )}
                  </div>
                )}
              </div>

              {/* Terminal Status bar */}
              <div className="px-4 py-2 bg-[#0c0e14] border-t border-white/[0.05] text-[11px] font-mono text-slate-500 flex justify-between items-center">
              <span>status: open_to_opportunities</span>
              <span className="text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> ready_to_build
              </span>
            </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
