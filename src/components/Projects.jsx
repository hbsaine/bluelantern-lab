import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import akpsiImg from '../assets/akpsi.png';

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

export default function Projects() {
  const projects = [
    {
      num: '01',
      title: 'AKPsi Career Network',
      category: 'Business Analytics Platform',
      description: 'Real-time analytics dashboard serving 300+ fraternity members. Tracks alumni connections, company relationships, and recruiter pipelines across 384 alumni and 267 companies.',
      tech: ['React', 'Vite', 'Recharts', 'Airtable', 'Azure SWA'],
      metric: '300+ active users',
      link: 'https://wonderful-hill-02f680a0f.7.azurestaticapps.net',
      image: akpsiImg,
      isPlaceholder: false
    },
    {
      num: '02',
      title: 'PathKeeper',
      category: 'AI Command Center',
      description: 'Desktop AI accountability system with dual-model intelligence. Features 18+ integrated tools, task management, Google integrations, and an AI chief of staff managing your workflow.',
      tech: ['Electron', 'React', 'TS', 'SQLite', 'Anthropic', 'Gemini'],
      metric: '18 integrated AI tools',
      link: 'https://github.com/hbsaine/PathKeeper',
      isPlaceholder: true,
      terminalHeader: '~/pathkeeper > init --agent=strategist',
      terminalLines: [
        { label: 'STATUS', val: 'ACTIVE (STREAK: 12d)', color: 'text-[#e8c547]' },
        { label: 'MODELS', val: 'SONNET_3.5 + GEMINI_2.0' },
        { label: 'SYSTEM', val: 'STRICT_CONSTRAINT_ENGINE' },
        { label: 'METRICS', val: '18_INTEGRATED_TOOLS' }
      ]
    },
    {
      num: '03',
      title: 'AI Agent Arena',
      category: 'Real-Time Observability Dashboard',
      description: 'Live monitoring dashboard for AI agent swarms. Visualizes agent topology, task assignments, code diffs, and decision flows as multiple AI agents collaborate in real time.',
      tech: ['Node.js', 'Express', 'React', 'D3.js', 'WebSocket'],
      metric: '4-agent orchestration',
      link: 'https://github.com/hbsaine/agent-arena',
      isPlaceholder: true,
      terminalHeader: '~/agent-arena > swarm --observe --verbose',
      terminalLines: [
        { label: 'STATUS', val: '4_ACTIVE_SWARM_AGENTS', color: 'text-[#e8c547]' },
        { label: 'TOPOLOGY', val: 'DYNAMIC_MESH_GRAPH' },
        { label: 'STREAM', val: '1,450 EVENTS/SEC' },
        { label: 'OBSERVE', val: 'REAL-TIME DIFF BUFFERS' }
      ]
    }
  ];

  return (
    <section id="projects" className="relative z-10 section-padding px-6 md:px-12 lg:px-24 max-w-6xl mx-auto border-t border-border">
      
      {/* Section Header */}
      <div className="text-left mb-16 max-w-3xl">
        <RevealSection>
          <span className="font-body text-[10px] text-text-3 uppercase tracking-[0.2em] block mb-3">
            Portfolio Showcase
          </span>
          <h2 className="font-display text-[32px] md:text-[50px] font-bold text-text leading-[1.1] mb-6">
            Selected Work
          </h2>
          <p className="font-body text-text-2 text-[15px] md:text-[16px] leading-relaxed max-w-xl font-light">
            A showcase of highly functional, custom-coded applications built from scratch and serving active users.
          </p>
        </RevealSection>
      </div>

      {/* Stacked Editorial Zig-Zag Layout */}
      <div className="flex flex-col gap-24 md:gap-36">
        {projects.map((project, i) => {
          const isFlipped = i % 2 === 1;

          return (
            <div key={i} className="w-full">
              <RevealSection delay={0.1}>
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-stretch relative py-12 border-b border-border last:border-b-0">
                  
                  {/* Absolute Ghost Number */}
                  <span 
                    className={`absolute -top-12 ${isFlipped ? 'right-0 lg:right-auto lg:left-0' : 'left-0'} font-display text-[7rem] md:text-[9rem] font-black text-border leading-none opacity-30 select-none pointer-events-none z-0`}
                  >
                    {project.num}
                  </span>

                  {/* Media / Preview container - Left on normal, Right on flipped (Desktop) */}
                  <div className={`w-full lg:w-[55%] z-10 flex items-center justify-center ${isFlipped ? 'lg:order-last' : ''}`}>
                    {project.isPlaceholder ? (
                      /* High-Contrast Charcoal Developer Terminal Center inside Surface block */
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full aspect-video border border-border bg-surface p-4 md:p-6 flex flex-col justify-between hover:shadow-md transition-all duration-300 group"
                        data-cursor-size="60px"
                        data-cursor-text="Code"
                      >
                        <div 
                          className="w-full h-full bg-[#1a1614] border border-[#faf8f3]/5 flex flex-col font-mono text-[10px] md:text-[11px] leading-normal p-4 select-none relative shadow-inner"
                          style={{ borderRadius: '3px' }}
                        >
                          {/* Window top bar */}
                          <div className="flex justify-between items-center border-b border-[#faf8f3]/10 pb-2 mb-3">
                            <div className="flex gap-1.5">
                              <span className="w-2 h-2 rounded-full bg-[#4a4540]"></span>
                              <span className="w-2 h-2 rounded-full bg-[#4a4540]"></span>
                              <span className="w-2 h-2 rounded-full bg-[#4a4540]"></span>
                            </div>
                            <span className="text-[9px] text-[#8a837a] tracking-wider uppercase font-semibold">dev_session</span>
                          </div>

                          {/* Terminal command line */}
                          <div className="flex items-center gap-2 text-[#faf8f3] mb-3">
                            <span className="text-[#e8c547]">&gt;</span>
                            <span className="font-bold">{project.terminalHeader}</span>
                          </div>

                          {/* Code content values */}
                          <div className="flex flex-col gap-2 text-[10px]">
                            {project.terminalLines.map((line, idx) => (
                              <div key={idx} className="flex justify-between border-b border-[#faf8f3]/5 pb-1.5 last:border-b-0 last:pb-0">
                                <span className="text-[#8a837a]">{line.label}:</span>
                                <span className={line.color || 'text-[#faf8f3]'}>{line.val}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </a>
                    ) : (
                      /* Real Project Image preview */
                      <a 
                        href={project.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="block aspect-video w-full border border-border bg-surface overflow-hidden group select-none shadow-sm hover:shadow-md transition-all duration-300"
                        data-cursor-size="60px"
                        data-cursor-text="Open"
                      >
                        <img 
                          src={project.image} 
                          alt={project.title} 
                          className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                      </a>
                    )}
                  </div>

                  {/* Description/Text container - Right on normal, Left on flipped (Desktop) */}
                  <div className="w-full lg:w-[45%] z-10 flex flex-col justify-center">
                    
                    {/* Key Stat / Category Header info */}
                    <div className="flex items-center gap-3 mb-4 flex-wrap">
                      <span className="font-body text-[9px] text-text-3 uppercase tracking-widest font-bold">
                        {project.category}
                      </span>
                      <span className="text-border select-none">•</span>
                      <span className="font-body text-[9px] text-text uppercase tracking-widest font-semibold px-2 py-0.5 bg-surface border border-border" style={{ borderRadius: '2px' }}>
                        {project.metric}
                      </span>
                    </div>

                    {/* Name in Serif */}
                    <h3 className="font-display text-[26px] md:text-[34px] font-bold text-text mb-4 leading-tight">
                      {project.title}
                    </h3>

                    {/* Paragraph desc */}
                    <p className="font-body text-text-2 text-[14px] leading-relaxed mb-6 font-light max-w-[420px]">
                      {project.description}
                    </p>

                    {/* Tech stack trace */}
                    <div className="font-body text-[10px] text-text-3 tracking-widest uppercase mb-8">
                      {project.tech.join("  ·  ")}
                    </div>

                    {/* Action link */}
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-[11px] font-bold tracking-widest text-text uppercase underline-hover w-fit"
                      data-cursor-magnetic
                    >
                      View Project →
                    </a>

                  </div>

                </div>
              </RevealSection>
            </div>
          );
        })}
      </div>

    </section>
  );
}
