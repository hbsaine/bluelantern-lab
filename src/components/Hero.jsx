import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
  const heroRef = useRef(null);
  const taglineRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const chars = heroRef.current.querySelectorAll('.char');
    
    // Animate characters on mount
    gsap.fromTo(chars,
      { y: 120, opacity: 0, rotateX: -85 },
      { 
        y: 0, 
        opacity: 1, 
        rotateX: 0, 
        stagger: 0.02, 
        duration: 0.9, 
        ease: 'power4.out', 
        delay: 0.25 
      }
    );

    // Tagline fades up after headline
    gsap.fromTo(taglineRef.current,
      { y: 30, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 0.8, 
        ease: 'power3.out', 
        delay: 0.8 
      }
    );

    // CTAs fade up after tagline
    gsap.fromTo(ctaRef.current,
      { y: 30, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 0.8, 
        ease: 'power3.out', 
        delay: 1.0 
      }
    );
  }, []);

  const handleScrollToProjects = (e) => {
    e.preventDefault();
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollToContact = (e) => {
    e.preventDefault();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const headlineLine1 = "Fast websites.".split("");
  const headlineReal = "Real".split("");
  const headlineCode = " code.".split("");

  return (
    <section className="relative w-full z-10 pt-36 pb-16 px-6 md:px-12 lg:px-24 max-w-6xl mx-auto flex flex-col justify-between items-start">
      
      {/* Grid-breaking element: rotated Est. label in top right */}
      <div className="absolute top-[180px] right-6 md:right-12 lg:right-24 hidden md:block select-none pointer-events-none z-10">
        <span className="block font-body text-[10px] uppercase tracking-[0.25em] text-text-3 transform rotate-90 origin-right">
          [ EST. 2026 ]
        </span>
      </div>

      {/* Main Asymmetric Content Container */}
      <div className="w-full flex flex-col items-start text-left max-w-4xl z-10">
        
        {/* Headline split into chars for GSAP reveal */}
        <h1 
          ref={heroRef} 
          className="font-display font-black text-text leading-[0.9] tracking-tight mb-12 overflow-hidden select-none"
          style={{ fontSize: 'clamp(4.2rem, 8.5vw, 9.5rem)' }}
        >
          {/* Line 1 */}
          <div className="block overflow-hidden pb-2">
            {headlineLine1.map((char, i) => (
              <span key={i} className="char inline-block origin-bottom transform">
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </div>
          
          {/* Line 2 with beautiful Fraunces Italic */}
          <div className="block overflow-hidden pb-2">
            <em className="font-light italic pr-2">
              {headlineReal.map((char, i) => (
                <span key={i} className="char inline-block origin-bottom transform">
                  {char}
                </span>
              ))}
            </em>
            {headlineCode.map((char, i) => (
              <span key={i} className="char inline-block origin-bottom transform">
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </div>
        </h1>

        {/* Tagline sits below headline with 48px gap (mt-12) */}
        <p 
          ref={taglineRef} 
          className="font-body text-[17px] md:text-[20px] text-text-2 font-medium max-w-[480px] leading-relaxed mb-12 opacity-0"
        >
          Custom React applications and AI-powered dashboards for businesses that move fast.
        </p>

        {/* Action Button Strip */}
        <div 
          ref={ctaRef} 
          className="flex flex-col sm:flex-row gap-8 sm:gap-12 justify-start items-start sm:items-center w-full opacity-0 relative z-20"
        >
          {/* Primary CTA */}
          <a
            href="#contact"
            onClick={handleScrollToContact}
            className="btn-physical flex items-center justify-center h-[52px] px-8 bg-text text-bg font-body font-semibold text-[13px] tracking-wider uppercase border border-text hover:bg-surface hover:text-text cursor-pointer"
            style={{ borderRadius: '2px' }}
            data-cursor-magnetic
          >
            Start a Project →
          </a>

          {/* Secondary CTA */}
          <a
            href="#projects"
            onClick={handleScrollToProjects}
            className="font-body text-[12px] font-bold tracking-widest text-text uppercase underline-hover"
            data-cursor-magnetic
          >
            View Work
          </a>
        </div>

        {/* Stats bar horizontal text list */}
        <div className="w-full border-t border-border mt-20 pt-8 flex flex-col sm:flex-row flex-wrap gap-y-3 gap-x-6 items-start sm:items-center justify-between text-text-3 font-body text-[10px] md:text-[11px] uppercase tracking-[0.18em]">
          <span>3 Projects</span>
          <span className="hidden sm:inline opacity-30">·</span>
          <span>300+ Users</span>
          <span className="hidden sm:inline opacity-30">·</span>
          <span>24hr Delivery</span>
          <span className="hidden sm:inline opacity-30">·</span>
          <span>100% Code Ownership</span>
        </div>

      </div>

    </section>
  );
}
