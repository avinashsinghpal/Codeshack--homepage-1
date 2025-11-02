import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import BackgroundCards from './components/BackgroundCards';
import SplashCursor from './components/SplashCursor';
import './App.css';

function App() {
  const backgroundCardsRef = useRef(null);
  const navbarRef = useRef(null);
  const heroSectionRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();

    // Animate Navbar - slide down from top
    if (navbarRef.current) {
      gsap.set(navbarRef.current, { opacity: 0, y: -50 });
      tl.to(
        navbarRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: 'power1.out',
        },
        '-=0.8'
      );
    }

    // Animate HeroSection - fade in and slide up
    if (heroSectionRef.current) {
      const h1 = heroSectionRef.current.querySelector('h1');
      const p = heroSectionRef.current.querySelector('p');
      
      if (h1) gsap.set(h1, { opacity: 0, y: 30 });
      if (p) gsap.set(p, { opacity: 0, y: 30 });
      
      tl.to(
        [h1, p].filter(Boolean),
        {
          opacity: 1,
          y: 0,
          duration: 1.5,
          ease: 'power1.out',
          stagger: 0.3,
        },
        '-=0.8'
      );
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      <SplashCursor />
      <BackgroundCards ref={backgroundCardsRef} />
      <div ref={navbarRef}>
        <Navbar />
      </div>
      <div ref={heroSectionRef}>
        <HeroSection />
      </div>
    </div>
  );
}

export default App;
