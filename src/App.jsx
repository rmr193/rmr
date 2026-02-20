import { useState } from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Blog from './components/Blog';
import './App.css';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [settingsActivated, setSettingsActivated] = useState(false);

  const handlePreloaderComplete = () => {
    setIsLoading(false);
  };

  const handleSettingsClick = () => {
    setSettingsActivated(true);
  };

  const navigateToSection = (sectionId) => {
    if (sectionId === activeSection || isTransitioning) return;

    setIsTransitioning(true);

    // Start exit animation, then switch section
    setTimeout(() => {
      setActiveSection(sectionId);
      // Allow entrance animation to complete
      setTimeout(() => {
        setIsTransitioning(false);
      }, 100);
    }, 300);
  };

  const renderSection = () => {
    const sectionProps = {
      navigateToSection,
      settingsActivated,
    };

    switch (activeSection) {
      case 'home':
        return <Hero {...sectionProps} />;
      case 'about':
        return <About {...sectionProps} />;
      case 'portfolio':
        return <Portfolio {...sectionProps} />;
      case 'contact':
        return <Contact {...sectionProps} />;
      case 'blog':
        return <Blog {...sectionProps} />;
      default:
        return <Hero {...sectionProps} />;
    }
  };

  if (isLoading) {
    return <Preloader onComplete={handlePreloaderComplete} />;
  }

  return (
    <div className="bg-[#1e1e1e] h-screen w-screen overflow-hidden relative">
      <Navbar
        activeSection={activeSection}
        navigateToSection={navigateToSection}
        onSettingsClick={handleSettingsClick}
        settingsActivated={settingsActivated}
      />

      {/* Main Content Container */}
      <div
        className={`h-full w-full transition-all duration-300 ease-in-out ${isTransitioning
          ? 'opacity-0 scale-95'
          : 'opacity-100 scale-100'
          }`}
      >
        {renderSection()}
      </div>
    </div>
  );
}

export default App;
