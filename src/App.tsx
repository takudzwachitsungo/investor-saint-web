import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutUs } from './components/AboutUs';
import { WhoWeServe } from './components/WhoWeServe';
import { Products } from './components/Products';
import { ServicesOrbit } from './components/ServicesOrbit';
import { Philosophy } from './components/Philosophy';
import { ValueProposition } from './components/ValueProposition';
import { Clients } from './components/Clients';
import { Testimonials } from './components/Testimonials';
import { Team } from './components/Team';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';
export function App() {
  return (
    <div className="w-full min-h-screen bg-canvas font-inter">
      <Navbar />
      <main>
        <Hero />
        <WhoWeServe />
        <AboutUs />
        <Products />
        <ServicesOrbit />
        <Philosophy />
        <ValueProposition />
        <Clients />
        <Testimonials />
        <Team />
        <CTASection />
      </main>
      <Footer />
    </div>);

}