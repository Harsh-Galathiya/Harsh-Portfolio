import { useEffect } from 'react';
import Navbar from './components/Navbar/Navbar';
import Logos from './components/Logos/Logos';
import Marquee from './components/Marquee/Marquee';
import Footer from './components/Footer/Footer';
import Hero from './sections/Hero/Hero';
import About from './sections/About/About';
import Services from './sections/Services/Services';
import Process from './sections/Process/Process';
import Projects from './sections/Projects/Projects';
import Metrics from './sections/Metrics/Metrics';
import GithubShowcase from './sections/GithubShowcase/GithubShowcase';
import Skills from './sections/Skills/Skills';
import SocialProof from './sections/SocialProof/SocialProof';
import Testimonials from './sections/Testimonials/Testimonials';
import Contact from './sections/Contact/Contact';

function App() {
  useEffect(() => {
    // Scroll reveal logic
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
        }
      });
    }, { threshold: 0.05 });
    
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    
    return () => {
      document.querySelectorAll('.reveal').forEach(el => obs.unobserve(el));
      obs.disconnect();
    };
  }, []);

  return (
    <>
      {/* BACKGROUND DECORATIVE BLOBS */}
      <div className="blob blob1"></div>
      <div className="blob blob2"></div>
      <div className="blob blob3"></div>

      {/* NAVIGATION BAR */}
      <Navbar />

      {/* MAIN SECTIONS CONTAINER */}
      <main>
        <Hero />
        <Logos />
        <Marquee />
        <About />
        <Services />
        <Process />
        <Projects />
        <Metrics />
        <GithubShowcase />
        <Skills />
        <SocialProof />
        <Testimonials />
        <Contact />
      </main>

      {/* FOOTER */}
      <Footer />
    </>
  );
}

export default App;
