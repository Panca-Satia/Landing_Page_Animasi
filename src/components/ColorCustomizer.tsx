import { motion } from 'framer-motion';
import { useState } from 'react';

const colors = [
  { name: 'Dynamic Red', hex: '#dc2626', hue: 0 },
  { name: 'Cyber Yellow', hex: '#fbbf24', hue: 60 },
  { name: 'Neon Blue', hex: '#3b82f6', hue: 200 },
  { name: 'Stealth Grey', hex: '#4b5563', hue: 150 },
  { name: 'Deep Purple', hex: '#8b5cf6', hue: 280 },
];

const ColorCustomizer = () => {
  const [selectedColor, setSelectedColor] = useState(colors[0]);

  return (
    <section id="customizer" className="min-h-screen bg-black py-24 px-6 overflow-hidden flex flex-col justify-center">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <motion.h2 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-5xl md:text-8xl font-black text-white uppercase italic mb-8 leading-none"
            >
              Define Your <br />
              <span style={{ color: selectedColor.hex }} className="transition-colors duration-500">Identity</span>
            </motion.h2>
            
            <div className="flex flex-wrap gap-4 mb-12">
              {colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color)}
                  className={`relative w-16 h-16 rounded-2xl transition-all duration-300 ${
                    selectedColor.name === color.name ? 'scale-110 border-2 border-white' : 'scale-100 border border-white/10 opacity-60'
                  }`}
                  style={{ backgroundColor: color.hex }}
                >
                  {selectedColor.name === color.name && (
                    <motion.div 
                      layoutId="activeColor"
                      className="absolute -inset-2 border-2 border-white rounded-[20px]"
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="space-y-2">
              <p className="text-white/40 text-xs uppercase tracking-widest font-bold">Selected Finish</p>
              <p className="text-3xl font-bold text-white uppercase italic">{selectedColor.name}</p>
            </div>
          </div>

          <div className="relative order-1 lg:order-2">
            <motion.div
              animate={{ 
                filter: `hue-rotate(${selectedColor.hue}deg) brightness(1.1) saturate(1.2)`,
                scale: [1, 1.02, 1]
              }}
              transition={{ 
                filter: { duration: 0.8 },
                scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
              }}
              className="relative z-10"
            >
              <img 
                src="/images/cyberster-hero.jpg" 
                alt="Cyberster Customization" 
                className="w-full h-auto rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)]"
              />
            </motion.div>
            
            {/* Background Glow */}
            <div 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full blur-[120px] opacity-20 transition-colors duration-1000"
              style={{ backgroundColor: selectedColor.hex }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ColorCustomizer;
