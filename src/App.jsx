import React, { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './pages/Home';
import CuttingTools from './pages/CuttingTools';
import DrillingTools from './pages/DrillingTools';

// Scroll to top whenever route changes
const ScrollToTopRoute = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

// Floating button that appears when user scrolls down
const FloatingScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Show button when scrolled 300px down
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          transition={{ duration: 0.2 }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-[90] w-12 h-12 bg-[#F97316] text-white rounded-full shadow-[0_4px_15px_rgba(249,115,22,0.4)] flex items-center justify-center hover:bg-[#EA580C] hover:shadow-[0_8px_25px_rgba(234,88,12,0.5)] hover:-translate-y-1 transition-all cursor-pointer"
          aria-label="Scroll to top"
        >
          <ArrowUp size={24} strokeWidth={2.5} />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

function App() {
  return (
    <div className="flex flex-col min-h-screen relative">
      <ScrollToTopRoute />
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products/cutting-tools" element={<CuttingTools />} />
          <Route path="/products/drilling-tools" element={<DrillingTools />} />
        </Routes>
      </main>
      <Footer />
      <FloatingScrollToTop />
    </div>
  );
}

export default App;
