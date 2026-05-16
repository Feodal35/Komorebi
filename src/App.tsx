/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';
import SmoothScroll from './components/SmoothScroll';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { SignatureVisual } from './components/SignatureVisual';
import { ProcessHorizontal } from './components/ProcessHorizontal';
import { Substance } from './components/Substance';
import { Collection } from './components/Collection';
import { Origin } from './components/Origin';
import { Sanctuary } from './components/Sanctuary';
import { Quote } from './components/Quote';
import { Footer } from './components/Footer';

import { Preloader } from './components/Preloader';

export default function App() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 100 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <SmoothScroll>
      <Preloader />
      
      {/* Global Cinematic Atmosphere Overlay */}
      <div className="fixed inset-0 z-[9999] pointer-events-none">
        <div className="absolute inset-0 bg-grain opacity-[0.04] mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0908]/20 via-transparent to-[#0a0908]/20 pointer-events-none" />
      </div>
      
      {/* Dynamic Ambient Mouse Presence */}
      <motion.div 
        style={{
          left: smoothX,
          top: smoothY,
        }}
        className="fixed w-[800px] h-[800px] -ml-[400px] -mt-[400px] rounded-full bg-gold/[0.04] blur-[150px] pointer-events-none z-0 mix-blend-plus-lighter"
      />

      <Nav />
      <main className="relative z-10">
        <Hero />
        <SignatureVisual />
        <ProcessHorizontal />
        <Substance />
        <Collection />
        <Origin />
        <Sanctuary />
        <Quote />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
