import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

function RevealSection({ children, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  return (
    <motion.div
      ref={ref}
      initial={{ y: 60, opacity: 0 }}
      animate={inView ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay }}
      className="w-full flex flex-col items-start lg:items-center"
    >
      {children}
    </motion.div>
  );
}

export default function CTA() {
  const fiverrUrl = "https://www.fiverr.com/bluelantern_lab";
  const emailAddress = "hab.saine@gmail.com";

  return (
    <section id="contact" className="w-full bg-surface border-y border-border py-28 md:py-36 px-6 md:px-12 lg:px-24 select-none">
      <div className="max-w-4xl mx-auto flex flex-col items-start lg:items-center justify-center text-left lg:text-center">
        <RevealSection>
          
          {/* Main Huge Typography Header */}
          <h2 
            className="font-display font-light italic text-text leading-[1.0] mb-8 select-none"
            style={{ fontSize: 'clamp(3.2rem, 6.5vw, 7.5rem)' }}
          >
            Ready to build?
          </h2>

          {/* Subtext info */}
          <p className="font-body text-text-2 text-[15px] md:text-[17px] font-light max-w-xl mb-12 leading-relaxed">
            Tell us about your project. We respond within 2 hours. Let's create something remarkable.
          </p>

          {/* Response CTAs */}
          <div className="flex flex-col sm:flex-row gap-8 sm:gap-12 items-start sm:items-center justify-start lg:justify-center w-full">
            
            {/* Primary Fiverr button */}
            <a
              href={fiverrUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-physical flex items-center justify-center h-[52px] px-8 bg-text text-bg font-body font-semibold text-[13px] tracking-wider uppercase border border-text hover:bg-bg hover:text-text cursor-pointer"
              style={{ borderRadius: '2px' }}
              data-cursor-magnetic
            >
              Start on Fiverr →
            </a>

            {/* Email link */}
            <a
              href={`mailto:${emailAddress}?subject=Project Brief for Bluelantern Lab`}
              className="font-body text-[12px] font-bold tracking-widest text-text uppercase underline-hover"
              data-cursor-magnetic
            >
              Send an Email →
            </a>

          </div>

        </RevealSection>
      </div>
    </section>
  );
}
