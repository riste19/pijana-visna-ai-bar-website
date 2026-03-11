import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/Menu';
import Atmosphere from './components/Atmosphere';
import ToastGenerator from './components/ToastGenerator';
import Reservation from './components/Reservation';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, {
      threshold: 0.15, // Trigger when 15% of the element is visible
      rootMargin: "0px 0px -50px 0px" // Offset slightly to trigger before bottom
    });

    // Select all elements with the 'reveal' class
    const hiddenElements = document.querySelectorAll('.reveal');
    hiddenElements.forEach((el) => observer.observe(el));

    return () => {
      hiddenElements.forEach((el) => observer.unobserve(el));
      observer.disconnect();
    };
  }, []); // Run once on mount

  return (
    <div className="min-h-screen bg-cherry-black text-white font-sans selection:bg-cherry-bright selection:text-white">
      <Navbar />
      <Hero />
      <MenuSection />
      <Reservation />
      <ToastGenerator />
      <Atmosphere />
      <Footer />
    </div>
  );
}

export default App;