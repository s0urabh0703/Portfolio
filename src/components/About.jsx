import React, { useState, useRef } from 'react';
import { currentlyExploring } from '../data/portfolioData';
import { BookOpen, Code2, Compass, Layers, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function About() {
  // Array of photos you can easily replace in public/images/ or URL
  const myPhotos = [
    {
      id: 1,
      title: "Building & Engineering",
      subtitle: "Hackathons & Prototyping",
      tag: "Hackathon / Lab",
      caption: "Developing RiskMesh for Razorpay AI Buildathon & RAKSHAM IIT Delhi",
      src: "/photos/photo1.jpg", // drop your photo in public/photos/photo1.jpg
      fallbackColor: "from-cyan-900/40 via-slate-900 to-black",
      badge: "01 / 03"
    },
    {
      id: 2,
      title: "Data Science & Code",
      subtitle: "Amity University MP",
      tag: "Academic / Tech",
      caption: "Class of 2027 • Specializing in Data Science & Machine Learning",
      src: "/photos/photo2.jpg", // drop your photo in public/photos/photo2.jpg
      fallbackColor: "from-emerald-900/40 via-slate-900 to-black",
      badge: "02 / 03"
    },
    {
      id: 3,
      title: "Collaboration & Mentoring",
      subtitle: "Chegg SME & Tech Events",
      tag: "Mentorship",
      caption: "Problem solving, analyzing complex code edge cases & communicating ideas",
      src: "/photos/photo3.jpg", // drop your photo in public/photos/photo3.jpg
      fallbackColor: "from-purple-900/40 via-slate-900 to-black",
      badge: "03 / 03"
    }
  ];

  const [activePhoto, setActivePhoto] = useState(0);

  const nextPhoto = () => {
    setActivePhoto((prev) => (prev + 1) % myPhotos.length);
  };

  const prevPhoto = () => {
    setActivePhoto((prev) => (prev - 1 + myPhotos.length) % myPhotos.length);
  };

  // Track a single pointer gesture without triggering extra renders.
  const gesture = useRef(null);

  const handlePointerDown = (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    gesture.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerUp = (event) => {
    const start = gesture.current;
    if (!start || start.id !== event.pointerId) return;
    gesture.current = null;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;

    // Horizontal swipes navigate; vertical gestures do not.
    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      if (dx > 0) prevPhoto();
      else nextPhoto();
    } else if (Math.abs(dx) < 10 && Math.abs(dy) < 10) {
      nextPhoto();
    }
  };

  const handlePointerCancel = (event) => {
    if (gesture.current?.id === event.pointerId) gesture.current = null;
  };

  const handlePhotoKeyDown = (event) => {
    if (['Enter', ' ', 'ArrowRight', 'ArrowLeft'].includes(event.key)) {
      event.preventDefault();
      if (event.key === 'ArrowLeft') prevPhoto();
      else nextPhoto();
    }
  };

  return (
    <section id="about" className="py-16 sm:py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header with Scroll Reveal */}
        <ScrollReveal direction="up">
          <div className="mb-12">
            <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider mb-1">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Background & Ethos</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">About Me</h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Narrative Column */}
          <div className="lg:col-span-7 min-w-0 space-y-5 text-slate-300 leading-relaxed text-sm sm:text-base">
            <ScrollReveal direction="up" delay={100}>
              <p>
                I'm a Computer Science and Engineering undergraduate specializing in <strong className="text-cyan-300 font-medium">Data Science</strong> at Amity University Madhya Pradesh, Gwalior.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={200}>
              <p className="text-slate-400">
                An analytical and detail-oriented individual with hands-on experience in <span className="text-slate-200">Python, SQL, Machine Learning, and Data Analytics</span> through academic projects and practical learning. I enjoy exploring data, identifying meaningful patterns, developing predictive models, and building technology-driven solutions to real-world problems.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={300}>
              <p className="text-slate-400">
                With a strong interest in <strong className="text-cyan-300 font-medium">data-driven problem-solving and software development,</strong> I continuously work on strengthening my technical skills, analytical thinking, and ability to turn complex problems into practical solutions.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={400}>
              <p className="text-slate-400">
                I'm continuously strengthening my analytical and technical skills and am currently <strong className="text-slate-200 font-medium">seeking internship and entry-level opportunities in Data Science and Data Analytics</strong> where I can contribute to data-driven projects and grow as a professional.
              </p>
            </ScrollReveal>

            {/* Quick Principles */}
            <ScrollReveal direction="up" delay={350}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-4 rounded-xl bg-[#11131c] border border-white/[0.06] hover:border-cyan-500/20 transition-all">
                  <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono font-medium mb-1">
                    <Code2 className="w-4 h-4" /> Beyond the Numbers
                  </div>
                  <p className="text-xs text-slate-400">Finding the stories hidden in data and turning complex information into clear, meaningful insights.</p>
                </div>
                <div className="p-4 rounded-xl bg-[#11131c] border border-white/[0.06] hover:border-emerald-500/20 transition-all">
                  <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono font-medium mb-1">
                    <Layers className="w-4 h-4" /> From Data to Intelligence
                  </div>
                  <p className="text-xs text-slate-400">Combining analytical thinking, programming, and machine learning to build solutions that make an impact.</p>
                </div>
              </div>
            </ScrollReveal>

            {/* Relocated "Currently Exploring" Badge Strip */}
            <ScrollReveal direction="up" delay={400}>
              <div className="p-4 rounded-xl bg-[#11131c]/60 border border-white/[0.06] mt-4">
               <div className="flex items-start justify-between gap-3 mb-2.5">
                  {/* Left: Heading */}
                  <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
                    <Compass className="w-3.5 h-3.5" />
                    <span className="font-semibold uppercase tracking-wider">
                      Currently Exploring
                    </span>
                  </div>

                  {/* Right: Exploring Badge */}
                  <span className="shrink-0 px-2.5 py-1 rounded-full
                    bg-emerald-500/10 text-emerald-400
                    border border-emerald-500/20
                    text-[10px] font-mono font-semibold">
                    Exploring
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {currentlyExploring.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-white/[0.03] text-slate-300 border border-white/[0.06] text-xs font-mono flex items-center gap-1.5"
                    >
                      <span className="text-cyan-400 text-[10px]">›</span>
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>

          </div>

          {/* Right Column: Replaced with Animated Interactive 2-3 Photos Stack */}
          <div className="lg:col-span-5 min-w-0">
            <ScrollReveal direction="pop" delay={200}>
              <div className="relative">
                
                {/* Outer frame styling */}
                <div className="relative p-2.5 rounded-2xl bg-[#11131c] border border-white/[0.1] shadow-2xl overflow-hidden group">
                  
                  {/* Photo Display Window with Smooth Transitions */}
                  <div 
                    role="button"
                    tabIndex={0}
                    aria-label={`Photo ${activePhoto + 1} of ${myPhotos.length}: ${myPhotos[activePhoto].title}. Tap for next photo or use arrow keys.`}
                    onPointerDown={handlePointerDown}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerCancel}
                    onLostPointerCapture={handlePointerCancel}
                    onKeyDown={handlePhotoKeyDown}
                    onClick={(event) => { if (event.detail === 0 && !event.nativeEvent.pointerType) nextPhoto(); }}
                    className="touch-pan-y focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400 relative aspect-[4/5] w-full rounded-xl overflow-hidden cursor-pointer select-none bg-gradient-to-b from-[#181a24] to-[#0a0c12] border border-white/[0.06] flex flex-col justify-between p-3 sm:p-5"
                  >
                    
                    {/* Top status bar inside photo card */}
                    <div className="w-full flex flex-wrap gap-2 items-center justify-between text-xs font-mono z-20">
                      <span className="px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-emerald-400 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        {myPhotos[activePhoto].tag}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-slate-400 font-mono text-[11px] border border-white/10">
                        {myPhotos[activePhoto].badge}
                      </span>
                    </div>

                    {/* Image Container with Fallback Graphic if no image file */}
                    <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                      <img 
                        key={myPhotos[activePhoto].id}
                        draggable={false}
                        src={myPhotos[activePhoto].src} 
                        alt={myPhotos[activePhoto].title}
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                        className="absolute inset-0 z-10 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                      
                      {/* Stylized Modern Fallback Graphic (shows if image file is still placeholder) */}
                      <div className={`w-full h-full bg-gradient-to-br ${myPhotos[activePhoto].fallbackColor} flex flex-col items-center justify-center p-6 text-center`}>
                        <div className="w-24 h-24 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform shadow-inner">
                          <ImageIcon className="w-10 h-10 text-cyan-400/80" />
                        </div>
                        <p className="text-xs font-mono text-cyan-300 uppercase tracking-widest mb-1">Click / Tap to Cycle</p>
                        <p className="text-base font-bold text-white tracking-tight">{myPhotos[activePhoto].title}</p>
                        <p className="text-xs text-slate-400 max-w-[240px] mt-1 font-mono">{myPhotos[activePhoto].caption}</p>
                      </div>
                    </div>

                    {/* Bottom Caption Overlay */}
                    <div className="relative z-20 p-2.5 sm:p-3.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 transition-all">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h4 className="text-sm font-bold text-white tracking-tight">
                            {myPhotos[activePhoto].title}
                          </h4>
                          <p className="text-[11px] font-mono text-cyan-400">
                            {myPhotos[activePhoto].subtitle}
                          </p>
                        </div>
                        <span className="text-[11px] font-mono text-slate-400">
                          Swipe / tap ↻
                        </span>
                      </div>
                    </div>

                  </div>

                  {/* Carousel Controls & Dot Indicators */}
                  <div className="flex items-center justify-between pt-3 px-1">
                    <div className="flex items-center gap-1.5">
                      {myPhotos.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActivePhoto(idx)}
                          type="button"
                          aria-current={activePhoto === idx ? "true" : undefined}
                          className={`relative h-11 min-w-[44px] flex items-center justify-center rounded-full transition-all ${
                            activePhoto === idx ? "text-cyan-400" : "text-white/20 hover:text-white/40"
                          }`}
                          aria-label={`Go to photo ${idx + 1}`}
                        >
                          <span className={`h-1.5 rounded-full bg-current transition-all ${activePhoto === idx ? "w-6" : "w-1.5"}`} />
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-1 text-slate-400 font-mono text-xs">
                      <button
                        onClick={prevPhoto}
                        type="button"
                        className="min-w-[44px] min-h-[44px] flex items-center justify-center p-1 rounded bg-white/[0.04] hover:bg-white/[0.1] hover:text-white transition-colors"
                        aria-label="Previous photo"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={nextPhoto}
                        type="button"
                        className="min-w-[44px] min-h-[44px] flex items-center justify-center p-1 rounded bg-white/[0.04] hover:bg-white/[0.1] hover:text-white transition-colors"
                        aria-label="Next photo"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                </div>

                {/* Helpful Instruction Tip */}
                <p className="text-center text-[11px] font-mono text-slate-500 mt-2.5">
                  Swipe left or right, or tap the photo to explore.
                </p>

              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
}