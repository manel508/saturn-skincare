import React, { useState, useEffect } from 'react';
import StarBackground from './components/UI/StarBackground';
import Arrival from './components/Act1_Arrival/Arrival';
import OrbitCanvas from './components/Act2_Orbit/OrbitCanvas';
import ProductList from './components/Act4_Products/ProductList';
import Philosophy from './components/Act5_Philosophy/Philosophy';
import Footer from './components/Act6_Closing/Footer';
import SmoothScroll from './components/UI/SmoothScroll';
import CustomCursor from './components/UI/CustomCursor';
import Preloader from './components/UI/Preloader';
import Navigation from './components/UI/Navigation';
import ScrollRing from './components/UI/ScrollRing';
import AudioEngine from './components/UI/AudioEngine';

function App() {
  const [loading, setLoading] = useState(true);
  const [isAudioEnabled, setIsAudioEnabled] = useState(false);

  // Theme State
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'dark';
    }
    return 'dark';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <>
      <Preloader onComplete={() => setLoading(false)} />

      {!loading && (
        <SmoothScroll>
          <div className="min-h-screen bg-bg-main text-text-main font-sans selection:bg-primary selection:text-white cursor-none relative transition-colors duration-500">
            <CustomCursor />
            <Navigation
              theme={theme}
              toggleTheme={toggleTheme}
              isAudioEnabled={isAudioEnabled}
              toggleAudio={() => setIsAudioEnabled(!isAudioEnabled)}
            />
            <ScrollRing />
            <AudioEngine isEnabled={isAudioEnabled} />

            {/* Global Grain Texture */}
            <div className="fixed inset-0 w-full h-full pointer-events-none z-[9000] opacity-[0.05] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

            <StarBackground theme={theme} />

            <main className="relative w-full z-10">
              <section id="arrival"><Arrival theme={theme} /></section>
              <section id="orbit"><OrbitCanvas /></section>
              <section id="products"><ProductList /></section>
              <section id="philosophy"><Philosophy /></section>
              <footer id="footer"><Footer /></footer>
            </main>
          </div>
        </SmoothScroll>
      )}
    </>
  );
}

export default App;
