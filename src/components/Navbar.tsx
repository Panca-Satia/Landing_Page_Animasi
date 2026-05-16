import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 w-full z-[100] px-8 py-6 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent backdrop-blur-[2px]"
    >
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 border-2 border-red-600 rounded-full flex items-center justify-center font-black italic text-lg tracking-tighter">
          MG
        </div>
        <span className="text-white font-black tracking-widest text-sm uppercase hidden md:block">Cyberster</span>
      </div>

      <nav className="hidden md:flex gap-10">
        {['Experience', 'Innovation', 'Design', 'Configure'].map((link) => (
          <a key={link} href="#" className="text-xs uppercase tracking-[0.3em] font-medium text-white/60 hover:text-red-600 transition-colors">
            {link}
          </a>
        ))}
      </nav>

      <button className="px-6 py-2 border border-white/20 rounded-full text-[10px] uppercase tracking-widest font-bold hover:bg-white hover:text-black transition-all">
        Find Dealer
      </button>
    </motion.header>
  );
};

export default Navbar;
