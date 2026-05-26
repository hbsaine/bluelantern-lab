import React from 'react';
import { Cursor } from 'react-creative-cursor';
import 'react-creative-cursor/dist/styles.css';

import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Services from './components/Services';
import Projects from './components/Projects';
import HowWeWork from './components/HowWeWork';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-bg overflow-x-hidden selection:bg-text selection:text-bg">
      
      {/* Premium Magnetic Gelly Cursor */}
      <Cursor 
        isGelly={true} 
        gellyAnimationAmount={6} 
        cursorBackgroundColor="#1a1614" 
        cursorSize={12} 
        animationDuration={0.6}
        magneticAnimationDuration={0.4}
        magneticAnimationAmount={0.15}
      />

      {/* Sticky Top Typography Navigation */}
      <Navigation />

      {/* Structural Main wrapper */}
      <main className="relative z-10 flex flex-col min-h-screen">
        
        {/* Sections in Exact Required Layout Order */}
        <Hero />
        
        <Services />
        
        <Projects />
        
        <HowWeWork />
        
        <CTA />
        
      </main>

      {/* Global Footer */}
      <Footer />
      
    </div>
  );
}
