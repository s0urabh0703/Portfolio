import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import ResumeModal from './components/ResumeModal';
import CustomCursor from './components/CustomCursor';
import SectionDivider from './components/SectionDivider';
import Education from "./components/Education";

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#07080b] text-slate-100 bg-grid-pattern relative selection:bg-cyan-500/20 selection:text-cyan-300">
      {/* Precision Developer Cursor */}
      <CustomCursor />

      {/* Navigation */}
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      {/* Main Sections */}
      <main>
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <SectionDivider label="ABOUT & CONTEXT" />
        <About />
        <Education />
        <SectionDivider label="TECHNICAL SKILLS" />
        <Skills />
        <SectionDivider label="FEATURED BUILDS" />
        <Projects onSelectProject={(project) => setSelectedProject(project)} />
        <SectionDivider label="EXPERIENCE & HACKATHONS" />
        <Experience />
        <SectionDivider label="ACCREDITATIONS" />
        <Certifications />
        <SectionDivider label="TRANSMIT MESSAGE" />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Project Inspector Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      {/* Interactive / Printable Resume Modal */}
      {resumeOpen && (
        <ResumeModal onClose={() => setResumeOpen(false)} />
      )}
    </div>
  );
}
