import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const Interior = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.2, 1, 1.2]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      <motion.div 
        ref={containerRef}
        style={{ scale, y }}
        className="absolute inset-0 w-full h-full"
      >
        <img 
          src="/images/cyberster-interior.jpg" 
          alt="Interior Cockpit" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />
      </motion.div>

      <div className="relative z-10 h-full flex flex-col items-start justify-end p-8 md:p-24">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="max-w-2xl"
        >
          <span className="text-red-600 font-bold tracking-[0.5em] uppercase text-sm mb-4 block">Digital Cockpit</span>
          <h2 className="text-4xl md:text-7xl font-black text-white uppercase italic mb-6 leading-tight">
            Designed <br /> Around <span className="text-red-600">You</span>
          </h2>
          <p className="text-white/60 text-lg md:text-xl font-light leading-relaxed mb-8">
            A wrap-around panoramic display and driver-centric interface puts every control at your fingertips. Luxury meets futuristic performance in the most advanced cabin we've ever built.
          </p>
          <div className="flex gap-12">
            <div>
              <p className="text-2xl font-bold text-white">4</p>
              <p className="text-[10px] text-white/40 uppercase tracking-widest">Digital Displays</p>
            </div>
            <div className="w-[1px] h-12 bg-white/10" />
            <div>
              <p className="text-2xl font-bold text-white">Bose</p>
              <p className="text-[10px] text-white/40 uppercase tracking-widest">Surround Sound</p>
            </div>
            <div className="w-[1px] h-12 bg-white/10" />
            <div>
              <p className="text-2xl font-bold text-white">Nappa</p>
              <p className="text-[10px] text-white/40 uppercase tracking-widest">Leather Trim</p>
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Interactive UI element simulation */}
      <div className="absolute bottom-24 right-8 md:right-24 z-20">
         <motion.div 
           animate={{ rotate: 360 }}
           transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
           className="w-32 h-32 md:w-48 md:h-48 border border-red-600/20 rounded-full flex items-center justify-center"
         >
           <div className="w-[90%] h-[90%] border border-dashed border-red-600/40 rounded-full flex items-center justify-center">
              <span className="text-[10px] text-red-600 font-bold tracking-widest uppercase">System Active</span>
           </div>
         </motion.div>
      </div>
    </section>
  );
};

export default Interior;
