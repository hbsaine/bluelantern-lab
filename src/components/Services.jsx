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
      className="h-full"
    >
      {children}
    </motion.div>
  );
}

export default function Services() {
  const services = [
    {
      num: '01',
      title: 'Custom React Websites',
      description: 'Production-grade landing pages and multi-page sites. Mobile-first, SEO-optimized, deployed live.',
      price: '$55',
      features: ['Mobile-First Layouts', 'Next-Gen SEO Architecture', 'Vercel Edge Deployment', 'Lighthouse 95+ Score'],
      tech: ['React', 'Tailwind', 'Vite', 'Vercel']
    },
    {
      num: '02',
      title: 'AI-Powered Dashboards',
      description: 'Interactive business tools with real-time data, AI integration, and automated workflows.',
      price: '$150',
      features: ['Real-Time WebSockets', 'Anthropic & Gemini APIs', 'SQLite Embedded DB', 'Intelligent Workflows'],
      tech: ['React', 'Node.js', 'SQLite', 'Anthropic API', 'Gemini API']
    }
  ];

  return (
    <section id="services" className="relative z-10 section-padding px-6 md:px-12 lg:px-24 max-w-6xl mx-auto border-t border-border">
      
      {/* Header section */}
      <div className="text-left mb-16 max-w-3xl">
        <RevealSection>
          <span className="font-body text-[10px] text-text-3 uppercase tracking-[0.2em] block mb-3">
            Services
          </span>
          <h2 className="font-display text-[32px] md:text-[50px] font-normal italic text-text leading-[1.1] mb-6">
            What we build
          </h2>
          <p className="font-body text-text-2 text-[15px] md:text-[16px] leading-relaxed max-w-xl font-light">
            Premium production engineering scaled to deliver elite websites and intelligence dashboards on record timelines.
          </p>
        </RevealSection>
      </div>

      {/* Two Columns Grid with offset right-column */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
        {services.map((service, i) => (
          <div 
            key={i} 
            className={`w-full ${i === 1 ? 'md:mt-16' : ''}`}
          >
            <RevealSection delay={i * 0.15}>
              <div 
                className="btn-physical relative bg-surface border border-border rounded-[4px] p-8 md:p-10 flex flex-col justify-between h-full group select-none hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(26,22,20,0.06)] transition-all duration-300"
                data-cursor-magnetic
              >
                
                {/* Number Overlay in Top Right */}
                <span className="absolute top-6 right-8 font-display text-[4.5rem] font-black text-border leading-none opacity-40 select-none pointer-events-none">
                  {service.num}
                </span>

                {/* Card Top Block */}
                <div>
                  <span className="block font-body text-[10px] text-text-3 uppercase tracking-widest mb-6">
                    SERVICE {service.num}
                  </span>
                  
                  <h3 className="font-body text-[18px] md:text-[20px] font-bold text-text mb-4">
                    {service.title}
                  </h3>
                  
                  <p className="font-body text-text-2 text-[13px] md:text-[14px] leading-relaxed font-light mb-8 max-w-[280px] md:max-w-[320px]">
                    {service.description}
                  </p>
                </div>

                {/* Bullet Points */}
                <div className="mb-10">
                  <span className="block font-body text-[9px] text-text-3 uppercase tracking-wider mb-4">Features</span>
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-text-2 text-[12px] md:text-[13px]">
                        <span className="text-text-3 select-none">—</span>
                        <span className="font-body font-light leading-snug">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Strip: Price & Tech */}
                <div className="border-t border-border pt-6 mt-auto">
                  <div className="flex justify-between items-baseline mb-4">
                    <span className="font-body text-[9px] text-text-3 uppercase tracking-wider">Starting At</span>
                    <span className="font-display text-[2.2rem] font-bold text-text leading-none">
                      {service.price}
                    </span>
                  </div>
                  
                  <div className="font-body text-[10px] text-text-3 tracking-wide">
                    {service.tech.join("  ·  ")}
                  </div>
                </div>

              </div>
            </RevealSection>
          </div>
        ))}
      </div>

    </section>
  );
}
