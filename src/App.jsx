import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import About from './components/About';
import Experience from './components/Experience';
import Education from './components/Education';
import Skills from './components/Skills';
import Footer from './components/Footer';
import Reviews from './components/Reviews';
import ContactForm from './components/ContactForm';

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const currentHour = new Date().getHours();
    if (currentHour >= 7 && currentHour < 21) {
      setTheme('light');
    } else {
      setTheme('dark');
    }
  }, []);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const isDark = theme === 'dark';

  return (
    <div className={`min-h-screen py-4 md:py-8 px-2 md:px-4 font-['Montserrat'] ${isDark ? 'dark dark-mode bg-neutral-900 text-neutral-200' : 'bg-neutral-800 text-neutral-900'}`}>
      <div className={`max-w-[850px] min-h-[1100px] mx-auto shadow-2xl relative z-10 flex flex-col md:flex-row overflow-hidden md:overflow-visible transition-colors duration-300 ${isDark ? 'bg-[#333939] text-neutral-100 border border-neutral-700' : 'bg-white text-neutral-900'}`}>

        {/* Dashed Border - decorative */}
        <div className={`absolute inset-4 border border-dashed pointer-events-none z-20 hidden md:block transition-colors duration-300 ${isDark ? 'border-neutral-600' : 'border-neutral-400'}`}></div>

        {/* Left Sidebar */}
        <aside className={`w-full md:w-[38%] relative z-10 pt-10 pb-16 px-6 md:px-8 flex flex-col transition-colors duration-300 ${isDark ? 'bg-[#262c2c] text-neutral-300' : 'bg-[#e5e8e8]'}`}>
          {/* Top curve detail */}
          <div className={`hidden md:block absolute top-0 left-[-20%] w-[140%] h-[350px] rounded-br-[100%] rounded-bl-[20%] z-[-1] transition-colors duration-300 ${isDark ? 'bg-[#1f2424]' : 'bg-[#dadddd]'}`}></div>

          <About theme={theme} />
          <Footer theme={theme} />
        </aside>

        {/* Right Main Content */}
        <main className={`w-full md:w-[62%] relative z-10 py-12 px-8 md:px-10 flex flex-col h-full transition-colors duration-300 ${isDark ? 'bg-[#2b3030]' : 'bg-white'}`}>
          <Header theme={theme} toggleTheme={toggleTheme} />
          <Education theme={theme} />
          <Experience theme={theme} />
          <Skills theme={theme} />
          <Reviews theme={theme} />
        </main>

      </div>

      {/* Modals and Overlays */}
      <ContactForm theme={theme} />
    </div>
  );
}
export default App;