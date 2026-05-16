import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const Tech = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section id="tech" ref={containerRef} className="min-h-screen bg-black flex flex-col justify-center relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/cyberster-tech.jpg" 
          alt="Tech background" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          style={{ opacity }}
        >
          <h2 className="text-4xl md:text-7xl font-black text-white uppercase italic leading-none mb-6">
            Electric <br />
            <span className="text-red-600">Evolution</span>
          </h2>
          <p className="text-white/60 text-lg max-w-md mb-8">
            Engineered with a state-of-the-art 77kWh battery architecture, providing an immersive grand touring experience with zero emissions and exhilarating response.
          </p>
          
          <div className="space-y-6">
            {[
              { label: 'Battery Capacity', value: '77 kWh', progress: 77 },
              { label: 'Energy Density', value: 'High Density Cells', progress: 92 },
              { label: 'Thermal Management', value: 'Liquid Cooled', progress: 85 }
            ].map((stat) => (
              <div key={stat.label}>
                <div className="flex justify-between text-xs text-white/40 uppercase mb-2">
                  <span>{stat.label}</span>
                  <span>{stat.value}</span>
                </div>
                <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${stat.progress}%` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-red-600 shadow-[0_0_10px_#dc2626]"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          style={{ x }}
          className="relative hidden md:block"
        >
          <div className="absolute -inset-20 bg-blue-500/10 blur-[100px] rounded-full" />
          <div className="relative border border-white/10 p-4 rounded-3xl bg-black/40 backdrop-blur-xl">
             <div className="aspect-square rounded-2xl overflow-hidden">
                <img 
                  src="/images/cyberster-tech.jpg" 
                  alt="Tech focus" 
                  className="w-full h-full object-cover"
                />
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Tech;
