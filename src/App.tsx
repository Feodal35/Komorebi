/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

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
  return (
    <SmoothScroll>
      <div className="bg-grain" />
      <Nav />
      <main>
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
