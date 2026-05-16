import Hero from './components/Hero';
import Specs from './components/Specs';
import Tech from './components/Tech';
import Interior from './components/Interior';
import ColorCustomizer from './components/ColorCustomizer';
import RotatingShowcase from './components/RotatingShowcase';
import BottomNav from './components/BottomNav';
import Navbar from './components/Navbar';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useEffect } from 'react';
import Lenis from 'lenis';

function App() {
  useEffect(() => {
    const lenis = new Lenis();
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main className="bg-black text-white selection:bg-red-600 selection:text-white">
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-red-600 origin-left z-[60]"
        style={{ scaleX }}
      />
      
      <Navbar />

      <Hero />
      <Specs />
      <RotatingShowcase />
      <Interior />
      <Tech />
      <ColorCustomizer />
      
      {/* Footer / CTA Section */}
      <section id="gallery" className="py-24 bg-black text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-9xl font-black text-white uppercase italic mb-12">Experience <span className="text-red-600">The Future</span></h2>
          <button className="group relative px-12 py-5 bg-red-600 overflow-hidden rounded-full">
            <span className="relative z-10 text-xl font-bold uppercase tracking-widest">Book Your Drive</span>
            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <span className="absolute inset-0 flex items-center justify-center text-black font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">Contact Us</span>
          </button>
        </motion.div>
        
        <div className="mt-32 border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-4xl font-black italic">MG <span className="text-red-600">CYBERSTER</span></div>
          <div className="flex gap-8 text-white/40 text-xs uppercase tracking-[0.2em]">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Legal</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
          <p className="text-white/20 text-[10px] uppercase tracking-widest">© 2024 MG Motor. All rights reserved.</p>
        </div>
      </section>

      <BottomNav />
    </main>
  );
}

export default App;
