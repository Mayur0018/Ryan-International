import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './pages/Home';
import CuttingTools from './pages/CuttingTools';
import DrillingTools from './pages/DrillingTools';

// Scroll to top whenever route changes
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products/cutting-tools" element={<CuttingTools />} />
          <Route path="/products/drilling-tools" element={<DrillingTools />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
