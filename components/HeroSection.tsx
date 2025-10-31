
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const HeroSection: React.FC = () => {
  const { t } = useLanguage();

  const handleViewServersClick = () => {
    const serverListElement = document.getElementById('server-list');
    if (serverListElement) {
      serverListElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="text-center my-16 md:my-24">
      <div className="bg-brand-glass border border-white/10 rounded-2xl shadow-lg backdrop-blur-md p-8 md:p-12 lg:p-16 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-orbitron font-extrabold text-white uppercase tracking-widest mb-4">
          {t('welcomeTo')} <span className="text-brand-cyan">Yar</span><span className="text-brand-emerald">mka</span>
        </h1>
        <p className="text-lg md:text-xl text-brand-light max-w-2xl mx-auto mb-8">
          {t('heroSubtitle')}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="https://discord.gg/eNuf8pa5x" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto bg-brand-cyan text-brand-dark font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-cyan-glow hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-brand-cyan focus:ring-opacity-50 no-underline">
            {t('joinDiscord')}
          </a>
          <button 
            onClick={handleViewServersClick}
            className="w-full sm:w-auto bg-brand-emerald text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-emerald-glow hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-brand-emerald focus:ring-opacity-50"
          >
            {t('viewServers')}
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;