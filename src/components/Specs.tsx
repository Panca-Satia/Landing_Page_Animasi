import { motion } from 'framer-motion';
import { useState } from 'react';
import { Info, Zap, Battery, Shield } from 'lucide-react';

const hotspots = [
  { id: 1, x: '25%', y: '45%', title: 'Intelligent AWD', desc: 'Dual motor configuration delivering 544HP.', icon: Zap },
  { id: 2, x: '50%', y: '80%', title: 'Next-Gen Battery', desc: '77kWh ultra-thin battery pack with fast charging.', icon: Battery },
  { id: 3, x: '75%', y: '40%', title: 'Scissor Doors', desc: 'Iconic electric wing doors for ultimate style.', icon: Info },
  { id: 4, x: '30%', y: '65%', title: 'Brembo Braking', desc: 'High-performance braking for maximum control.', icon: Shield },
];

const Specs = () => {
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null);

  return (
    <section id="specs" className="min-h-screen bg-black py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 italic uppercase">Precision Engineering</h2>
          <div className="h-1 w-24 bg-red-600" />
        </motion.div>

        <div className="relative aspect-[16/9] w-full max-w-5xl mx-auto rounded-3xl overflow-hidden group">
          <img 
            src="/images/cyberster-rear.jpg" 
            alt="MG Cyberster Engineering" 
            className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700"
          />
          <div className="absolute inset-0 bg-black/40" />

          {/* Scanning Line Effect */}
          <motion.div 
            animate={{ top: ['0%', '100%', '0%'] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute left-0 right-0 h-[2px] bg-cyan-500/50 shadow-[0_0_15px_#06b6d4] z-10 pointer-events-none"
          />
          
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)] opacity-60" />

          {/* Hotspots */}
          {hotspots.map((spot) => (
            <div 
              key={spot.id}
              className="absolute"
              style={{ left: spot.x, top: spot.y }}
            >
              <button
                onMouseEnter={() => setActiveHotspot(spot.id)}
                onMouseLeave={() => setActiveHotspot(null)}
                onClick={() => setActiveHotspot(activeHotspot === spot.id ? null : spot.id)}
                className="relative flex items-center justify-center"
              >
                <motion.div 
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-8 h-8 rounded-full bg-red-600/30 backdrop-blur-sm border border-red-600/50"
                />
                <div className="absolute w-3 h-3 rounded-full bg-red-600" />
              </button>

              {activeHotspot === spot.id && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-64 p-4 bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl z-40 pointer-events-none"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <spot.icon className="text-red-600" size={18} />
                    <h4 className="text-white font-bold uppercase text-sm">{spot.title}</h4>
                  </div>
                  <p className="text-white/60 text-xs leading-relaxed">{spot.desc}</p>
                </motion.div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: '0-100 km/h', value: '3.2s' },
            { label: 'Max Torque', value: '725 Nm' },
            { label: 'Top Speed', value: '200 km/h' },
            { label: 'Charging', value: '10-80% 38m' },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-6 border border-white/5 bg-white/5 rounded-2xl backdrop-blur-sm"
            >
              <p className="text-white/40 text-[10px] uppercase tracking-widest mb-1">{item.label}</p>
              <p className="text-2xl font-bold text-white">{item.value}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Specs;
