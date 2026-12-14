import React, { useState, useEffect } from 'react';
import { Menu, X, Terminal, FileText, Github, Linkedin } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Navbar({ onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Certifications", href: "#certifications" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      scrolled 
        ? "bg-[#090a0f]/85 backdrop-blur-md border-b border-white/[0.08] shadow-lg shadow-black/20 py-3.5" 
        : "bg-transparent py-5"
    }`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        
        {/* Brand */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-emerald-400 p-[1px] flex items-center justify-center">
            <div className="w-full h-full bg-[#090a0f] rounded-[7px] flex items-center justify-center group-hover:bg-transparent transition-colors">
              <span className="font-mono text-xs font-bold text-cyan-400 group-hover:text-black transition-colors">SD</span>
            </div>
          </div>
          <span className="font-mono text-sm tracking-tight text-slate-200 group-hover:text-cyan-400 transition-colors">
            sourabh.dev<span className="text-cyan-400 animate-pulse">_</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-7">
          <div className="flex items-center gap-6 text-sm text-slate-300 font-medium">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="hover:text-cyan-400 transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="h-4 w-[1px] bg-white/10"></div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenResume}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-white/[0.05] hover:bg-cyan-500/10 border border-white/10 hover:border-cyan-500/30 text-slate-200 hover:text-cyan-300 transition-all"
            >
              <FileText className="w-3.5 h-3.5 text-cyan-400" />
              <span>Resume</span>
            </button>
            <a 
              href={personalInfo.github} 
              target="_blank" 
              rel="noreferrer"
              className="p-1.5 text-slate-400 hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={onOpenResume}
            className="flex items-center gap-1 px-2.5 py-1 text-xs rounded bg-white/[0.05] border border-white/10 text-cyan-400"
          >
            <FileText className="w-3 h-3" />
            <span>CV</span>
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-400 hover:text-white rounded-lg focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0e1017] border-b border-white/[0.08] px-5 py-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm text-slate-300 hover:text-cyan-400 font-medium"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2 border-t border-white/10 flex items-center gap-4">
            <a 
              href={personalInfo.github} 
              target="_blank" 
              rel="noreferrer" 
              className="text-xs text-slate-400 flex items-center gap-1.5"
            >
              <Github className="w-3.5 h-3.5 text-cyan-400" /> GitHub
            </a>
            <a 
              href={personalInfo.linkedin} 
              target="_blank" 
              rel="noreferrer" 
              className="text-xs text-slate-400 flex items-center gap-1.5"
            >
              <Linkedin className="w-3.5 h-3.5 text-cyan-400" /> LinkedIn
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
