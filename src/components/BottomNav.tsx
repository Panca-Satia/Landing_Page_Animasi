import React from 'react';
import { Home, Zap, Palette, Info, Camera } from 'lucide-react';
import { motion } from 'framer-motion';

const BottomNav = () => {
  const navItems = [
    { icon: Home, label: 'Home', id: 'hero' },
    { icon: Info, label: 'Specs', id: 'specs' },
    { icon: Zap, label: 'Power', id: 'tech' },
    { icon: Palette, label: 'Color', id: 'customizer' },
    { icon: Camera, label: 'Gallery', id: 'gallery' },
  ];

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav 
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 0.8 }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 bg-black/40 backdrop-blur-xl border border-white/10 rounded-full flex items-center gap-8 shadow-2xl"
    >
      {navItems.map((item) => (
        <button
          key={item.label}
          onClick={() => scrollTo(item.id)}
          className="group flex flex-col items-center gap-1 text-white/60 hover:text-red-500 transition-colors"
        >
          <item.icon size={20} className="group-hover:scale-110 transition-transform" />
          <span className="text-[10px] font-medium uppercase tracking-wider">{item.label}</span>
        </button>
      ))}
    </motion.nav>
  );
};

export default BottomNav;
