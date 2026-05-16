import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const carScale = useTransform(scrollYProgress, [0, 1], [1, 1.5]);
  const carY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const carBlur = useTransform(scrollYProgress, [0, 0.5], [0, 10]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const textScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.8]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.4, 0.9]);

  return (
    <section id="hero" ref={containerRef} className="relative h-screen w-full overflow-hidden bg-black">
      {/* Background Cinematic Visual */}
      <motion.div 
        style={{ scale: carScale, y: carY, filter: `blur(${carBlur}px)` }}
        className="absolute inset-0 w-full h-full"
      >
        <motion.div 
          style={{ opacity: overlayOpacity }}
          className="absolute inset-0 bg-black z-10" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black z-10" />
        <img 
          src="/images/cyberster-hero.jpg" 
          alt="MG Cyberster Hero" 
          className="w-full h-full object-cover"
        />
        
        {/* Speed Lines */}
        <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ x: '-100%', opacity: 0 }}
              animate={{ 
                x: '200%', 
                opacity: [0, 0.5, 0],
              }}
              transition={{ 
                duration: Math.random() * 2 + 1,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: "linear"
              }}
              className="absolute h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"
              style={{ 
                top: `${Math.random() * 100}%`,
                width: `${Math.random() * 300 + 100}px`,
                left: 0
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* Hero Content */}
      <div className="relative z-20 h-full flex flex-col items-center justify-center px-6 pt-20">
        <motion.div
          style={{ opacity: textOpacity, scale: textScale }}
          className="text-center"
        >
          <motion.h1 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-6xl md:text-9xl font-black text-white tracking-tighter uppercase italic"
          >
            MG <span className="text-red-600">Cyberster</span>
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="mt-4 text-lg md:text-2xl text-white/70 font-light tracking-[0.2em] uppercase"
          >
            The Electric Roadster Reborn
          </motion.p>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-32 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <div className="w-[1px] h-20 bg-gradient-to-b from-red-600 to-transparent" />
          <span className="text-[10px] text-white/40 tracking-[0.3em] uppercase rotate-90 origin-left mt-4">Scroll</span>
        </motion.div>
      </div>

      {/* Side HUD Elements */}
      <div className="absolute top-1/2 -translate-y-1/2 left-10 hidden lg:flex flex-col gap-8 z-30">
        {[ '0-100 km/h: 3.2s', 'Range: 580km', 'Dual Motor AWD' ].map((stat, i) => (
          <motion.div
            key={stat}
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 + i * 0.2, duration: 0.8 }}
            className="flex items-center gap-4"
          >
            <div className="w-2 h-2 rounded-full bg-red-600 shadow-[0_0_10px_#dc2626]" />
            <span className="text-white/60 text-xs font-mono tracking-widest uppercase">{stat}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
