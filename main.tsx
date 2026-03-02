import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Film } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroAbout from './components/HeroAbout';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 400);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 120);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] bg-editor-bg flex flex-col items-center justify-center"
    >
      <div className="absolute inset-0 bg-grid opacity-10" />
      
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 text-center"
      >
        <motion.div
          animate={{ rotateY: [0, 360] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="w-16 h-16 bg-netflix-red rounded-xl flex items-center justify-center mx-auto mb-6"
          style={{ perspective: '500px' }}
        >
          <Film size={28} className="text-white" />
        </motion.div>

        <h1 className="text-2xl font-black tracking-tight mb-1">
          <span className="text-white">FELIPE</span>
          <span className="text-netflix-red ml-2">EDITOR</span>
        </h1>
        <p className="text-xs font-mono text-text-muted mb-8">Loading creative assets...</p>

        {/* Progress Bar */}
        <div className="w-64 mx-auto">
          <div className="flex justify-between text-[10px] font-mono text-text-muted mb-2">
            <span>RENDERING</span>
            <span>{Math.min(Math.round(progress), 100)}%</span>
          </div>
          <div className="h-1 bg-editor-panel rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-netflix-red rounded-full"
              style={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
        </div>

        {/* Fake log messages */}
        <div className="mt-6 text-[10px] font-mono text-text-muted/50 space-y-1">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: progress > 20 ? 1 : 0 }}
          >
            ✓ Timeline loaded
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: progress > 50 ? 1 : 0 }}
          >
            ✓ Effects compiled
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: progress > 80 ? 1 : 0 }}
          >
            ✓ Preview rendering complete
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="noise-overlay">
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Navbar />
          <main>
            <HeroAbout />
            <Projects />
            <Skills />
            <Contact />
          </main>
          <Footer />
        </motion.div>
      )}
    </div>
  );
}

export default App;
