import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Summary } from './components/Summary';
import { CoreSkills } from './components/CoreSkills';
import { Achievements } from './components/Achievements';
import { Certifications } from './components/Certifications';
import { CareerJourney } from './components/CareerJourney';
import { RoleSpotlights } from './components/RoleSpotlights';
import { Education } from './components/Education';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#110c17] text-[#dad1e6] font-sans antialiased selection:bg-[#f94caf] selection:text-black">
      {/* Navigation */}
      <Navbar />

      {/* Main Sections */}
      <main>
        <Hero />
        <Summary />
        <CoreSkills />
        <Achievements />
        <Certifications />
        <CareerJourney />
        <RoleSpotlights />
        <Education />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
