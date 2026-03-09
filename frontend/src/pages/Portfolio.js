import React, { useState, useEffect, useRef } from 'react';
import Starfield from '../components/Starfield';
import Navbar from '../components/Navbar';
import Character from '../components/Character';
import HeroSection from '../components/sections/HeroSection';
import AboutSection from '../components/sections/AboutSection';
import SkillsSection from '../components/sections/SkillsSection';
import ProjectsSection from '../components/sections/ProjectsSection';
import ExperienceSection from '../components/sections/ExperienceSection';
import ServicesSection from '../components/sections/ServicesSection';
import ContactSection from '../components/sections/ContactSection';
import Footer from '../components/Footer';
import ScrollTop from '../components/ScrollTop';
import './Portfolio.css';

const SECTIONS = ['home','about','skills','projects','experience','services','contact'];

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [charX, setCharX] = useState(10);
  const [charY, setCharY] = useState(50);
  const [direction, setDirection] = useState(1);

  // Observe sections and move character
  useEffect(() => {
    const observers = [];
    SECTIONS.forEach((id, idx) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          setActiveSection(id);
          // Move character horizontally based on section index
          const xPositions = [10, 25, 45, 62, 75, 88, 92];
          const yPositions = [50, 45, 55, 48, 52, 46, 50];
          setCharX(xPositions[idx]);
          setCharY(yPositions[idx]);
          setDirection(idx % 2 === 0 ? 1 : -1);
        }
      }, { threshold: 0.3 });
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach(o => o.disconnect());
  }, []);

  return (
    <div className="portfolio">
      <Starfield />
      <div className="nebula-bg"><div className="nb nb1"/><div className="nb nb2"/><div className="nb nb3"/></div>
      <div className="scanlines" />

      {/* Floating character that traverses the page */}
      <Character x={charX} y={charY} direction={direction} section={activeSection} />

      <Navbar active={activeSection} />

      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ServicesSection />
        <ContactSection />
      </main>
      <Footer />
      <ScrollTop />
    </div>
  );
}
