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
      className="w-full"
    >
      {children}
    </motion.div>
  );
}

export default function HowWeWork() {
  const steps = [
    {
      num: '01',
      title: 'You Brief Us',
      desc: 'Tell us what you need — a mockup, a reference site, or just a description. We handle the rest.'
    },
    {
      num: '02',
      title: 'We Build It',
      desc: 'Our engineering team architects, codes, and tests your project with clean, maintainable code.'
    },
    {
      num: '03',
      title: 'You Own It',
      desc: 'Full source code, documentation, and live deployment. Your project, your code, zero lock-in.'
    }
  ];

  return (
    <section id="process" className="relative z-10 section-padding px-6 md:px-12 lg:px-24 max-w-6xl mx-auto border-t border-border">
      
      {/* Section Header */}
      <div className="text-left mb-16 max-w-3xl">
        <RevealSection>
          <span className="font-body text-[10px] text-text-3 uppercase tracking-[0.2em] block mb-3">
            Our Workflow
          </span>
          <h2 className="font-display text-[32px] md:text-[50px] font-normal italic text-text leading-[1.1] mb-6">
            How it works
          </h2>
          <p className="font-body text-text-2 text-[15px] md:text-[16px] leading-relaxed max-w-xl font-light">
            A lean, transparent, and disciplined pipeline designed to transition ideas into live code instantly.
          </p>
        </RevealSection>
      </div>

      {/* Steps Row with Desktop Connecting Line */}
      <div className="relative w-full">
        
        {/* Midpoint Connecting Line (desktop only) */}
        <div className="hidden md:block absolute top-[40px] left-[5%] right-[10%] h-[1px] bg-border z-0"></div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
          {steps.map((step, i) => (
            <div key={i} className="w-full">
              <RevealSection delay={i * 0.15}>
                <div className="relative z-10 flex flex-col items-start text-left bg-transparent group select-none">
                  
                  {/* Giant Number masking the background line */}
                  <span 
                    className="font-display text-[4.8rem] md:text-[5.2rem] font-black text-border leading-none mb-6 select-none bg-bg pr-6 group-hover:text-text transition-colors duration-300 z-10"
                  >
                    {step.num}
                  </span>

                  {/* Step Title */}
                  <h3 className="font-body text-[12px] md:text-[13px] font-bold text-text uppercase tracking-[0.12em] mb-3">
                    {step.title}
                  </h3>

                  {/* Step Description */}
                  <p className="font-body text-text-2 text-[13px] md:text-[14px] leading-relaxed font-light max-w-[280px] md:max-w-xs">
                    {step.desc}
                  </p>

                </div>
              </RevealSection>
            </div>
          ))}
        </div>

      </div>

    </section>
  );
}
