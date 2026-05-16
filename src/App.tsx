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

export default function App() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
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
      <div className="bg-grain fixed inset-0 z-[9999] pointer-events-none" />
      
      {/* Ambient Mouse Glow */}
      <motion.div 
        style={{
          left: smoothX,
          top: smoothY,
        }}
        className="fixed w-[600px] h-[600px] -ml-[300px] -mt-[300px] rounded-full bg-gold/5 blur-[120px] pointer-events-none z-0 mix-blend-soft-light"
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
