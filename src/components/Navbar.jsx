import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, FileText, Github, Linkedin } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';


export default function Navbar({ onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navbarRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when switching to desktop
  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)');

    const handleResize = (event) => {
      if (event.matches) {
        setMobileMenuOpen(false);
      }
    };

    mediaQuery.addEventListener('change', handleResize);

    return () => {
      mediaQuery.removeEventListener('change', handleResize);
    };
  }, []);

  // Close mobile menu when tapping outside or pressing Escape
useEffect(() => {
  if (!mobileMenuOpen) return;

  const handleOutsideClick = (event) => {
    if (
      navbarRef.current &&
      !navbarRef.current.contains(event.target)
    ) {
      setMobileMenuOpen(false);
    }
  };

  const handleEscape = (event) => {
    if (event.key === 'Escape') {
      setMobileMenuOpen(false);
    }
  };

  document.addEventListener('pointerdown', handleOutsideClick);
  document.addEventListener('keydown', handleEscape);

  return () => {
    document.removeEventListener('pointerdown', handleOutsideClick);
    document.removeEventListener('keydown', handleEscape);
  };
}, [mobileMenuOpen]);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Certifications", href: "#certifications" },
    { name: "Contact", href: "#contact" },
  ];

  return (
  <nav
    ref={navbarRef}
    className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#090a0f]/85 backdrop-blur-md border-b border-white/[0.08] shadow-lg shadow-black/20 py-3.5"
          : mobileMenuOpen
            ? "bg-[#090a0f] py-3.5"
            : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-2">

        {/* Brand */}
        <a
          href="#"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-2 group shrink-0"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-emerald-400 p-[1px] flex items-center justify-center">
            <div className="w-full h-full bg-[#090a0f] rounded-[7px] flex items-center justify-center group-hover:bg-transparent transition-colors">
              <span className="font-mono text-xs font-bold text-cyan-400 group-hover:text-black transition-colors">
                SD
              </span>
            </div>
          </div>

          <span className="font-mono text-sm tracking-tight text-slate-200 group-hover:text-cyan-400 transition-colors">
            sourabh.dev
            <span className="text-cyan-400 animate-pulse">_</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-7">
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
              type="button"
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

        {/* Mobile Navigation Buttons */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">

          {/* Mobile CV Button */}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenResume();
            }}
            className="flex items-center justify-center gap-1 px-3 min-h-[44px] text-xs rounded bg-white/[0.05] border border-white/10 text-cyan-400"
            aria-label="Open resume"
          >
            <FileText className="w-3 h-3" />
            <span>CV</span>
          </button>

          {/* Hamburger Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(prev => !prev)}
            className="flex items-center justify-center min-w-[44px] min-h-[44px] text-slate-400 hover:text-white rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>

        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-navigation"
        hidden={!mobileMenuOpen}
        className="lg:hidden bg-[#0e1017] border-b border-white/[0.08] px-5 py-4 mt-2 space-y-1 max-h-[calc(100dvh-100px)] overflow-y-auto overscroll-contain"
      >
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center min-h-[44px] py-2 text-sm text-slate-300 hover:text-cyan-400 font-medium"
          >
            {link.name}
          </a>
        ))}

        <div className="pt-2 border-t border-white/10 flex items-center gap-4">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="text-xs text-slate-400 flex items-center gap-1.5 min-h-[44px]"
          >
            <Github className="w-3.5 h-3.5 text-cyan-400" />
            GitHub
          </a>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-xs text-slate-400 flex items-center gap-1.5 min-h-[44px]"
          >
            <Linkedin className="w-3.5 h-3.5 text-cyan-400" />
            LinkedIn
          </a>
        </div>
      </div>
    </nav>
  );
}
