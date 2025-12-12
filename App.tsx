import React, { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { HowItWorks } from './pages/HowItWorks';
import { Categories } from './pages/Categories';
import { About } from './pages/About';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'how-it-works':
        return <HowItWorks />;
      case 'categories':
        return <Categories />;
      case 'about':
        return <About />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] overflow-x-hidden selection:bg-emerald-100 selection:text-emerald-900">
      {/* Background Decor - Responsive sizing */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[60vh] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-100/60 via-teal-50/40 to-transparent"></div>
        <div className="absolute -top-[10%] -right-[10%] w-[80vw] md:w-[600px] h-[80vw] md:h-[600px] bg-emerald-200/20 rounded-full blur-[80px] md:blur-[120px]"></div>
        <div className="absolute top-[10%] -left-[10%] w-[70vw] md:w-[500px] h-[70vw] md:h-[500px] bg-teal-200/20 rounded-full blur-[60px] md:blur-[100px]"></div>
      </div>

      <Header currentPage={currentPage} onNavigate={setCurrentPage} />

      {/* Main Content Container 
          Mobile: Safe area handled by container padding (24px)
          Desktop: Max width 1140px
      */}
      <main className="flex-grow container mx-auto py-8 tablet-p:py-12 relative z-10 flex flex-col items-center">
        <div className="w-full max-w-[360px] tablet-p:max-w-[640px] tablet-l:max-w-[820px] desktop-sm:max-w-[1140px] transition-all duration-300">
          {renderPage()}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;