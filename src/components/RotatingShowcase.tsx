import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const RotatingShowcase = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const rotateY = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const z = useTransform(scrollYProgress, [0, 0.5, 1], [-500, 0, -500]);

  return (
    <section ref={containerRef} className="h-screen bg-black flex flex-col items-center justify-center overflow-hidden perspective-1000">
      <div className="relative w-full max-w-4xl aspect-[16/9] preserve-3d">
        <motion.div
          style={{ rotateY, z }}
          className="w-full h-full relative"
        >
          {/* We'll use multiple instances of the image to create a 'pseudo-3D' effect or just rotate one nicely */}
          <div className="absolute inset-0 backface-hidden">
            <img 
              src="/images/cyberster-hero.jpg" 
              alt="Cyberster Front" 
              className="w-full h-full object-contain"
            />
          </div>
          <div className="absolute inset-0 backface-hidden rotate-y-180">
            <img 
              src="/images/cyberster-rear.jpg" 
              alt="Cyberster Rear" 
              className="w-full h-full object-contain"
            />
          </div>
        </motion.div>
        
        <div className="absolute inset-0 flex flex-col items-center justify-between pointer-events-none">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center mt-12"
          >
            <h2 className="text-3xl font-black text-white uppercase italic">360° Vision</h2>
            <p className="text-white/40 text-xs tracking-widest uppercase">Every angle, perfected</p>
          </motion.div>
          
          <div className="mb-12 flex gap-4">
            <div className="w-12 h-1 bg-red-600" />
            <div className="w-12 h-1 bg-white/20" />
            <div className="w-12 h-1 bg-white/20" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default RotatingShowcase;
