
import React, { useState } from 'react';
import type { User } from '../types';
import { useLanguage, languages } from '../context/LanguageContext';
import { MenuIcon } from './icons/MenuIcon';
import { CloseIcon } from './icons/CloseIcon';
import { ChevronDownIcon } from './icons/ChevronDownIcon';
import { GlobeIcon } from './icons/GlobeIcon';


interface HeaderProps {
  user: User | null;
  onLogout: () => void;
  navigate: (page: string) => void;
  currentPage: string;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout, navigate, currentPage }) => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setProfileMenuOpen] = useState(false);
  const [isLangMenuOpen, setLangMenuOpen] = useState(false);
  
  const { language, setLanguage, t } = useLanguage();
  const currentLangName = languages.find(lang => lang.code === language)?.name || 'English';

  const navLinks = [
    { key: 'Home', text: t('navHome') },
    { key: 'Servers', text: t('navServers') },
    { key: 'Downloads', text: t('navDownloads') },
    { key: 'Mods', text: t('navMods') },
    { key: 'News', text: t('navNews')},
    { key: 'Community', text: t('navCommunity') },
  ];

  const NavLink: React.FC<{ pageKey: string, pageText: string }> = ({ pageKey, pageText }) => {
    const isActive = currentPage === pageKey;
    return (
        <button
            onClick={() => {
                navigate(pageKey);
                setMobileMenuOpen(false);
            }}
            className={`font-medium transition-colors duration-300 px-3 py-2 rounded-md text-sm ${isActive ? 'text-brand-cyan bg-black/20' : 'text-brand-light hover:text-brand-cyan'}`}
        >
            {pageText}
        </button>
    );
  }
  
  return (
    <header className="sticky top-0 z-50 p-4">
      <div className="container mx-auto bg-brand-glass border border-white/10 rounded-xl shadow-lg backdrop-blur-lg">
        <div className="flex items-center justify-between px-4 py-2">
          <button onClick={() => navigate('Home')} className="text-2xl font-orbitron font-bold text-white tracking-wider">
            Yar<span className="text-brand-cyan">mka</span>
          </button>
          
          <nav className="hidden lg:flex items-center space-x-2">
            {navLinks.map(link => <NavLink key={link.key} pageKey={link.key} pageText={link.text} />)}
          </nav>
          
          <div className="hidden lg:flex items-center space-x-4">
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setLangMenuOpen(!isLangMenuOpen)}
                className="flex items-center space-x-2 p-2 bg-black/20 rounded-lg hover:bg-black/40 transition-colors duration-300"
              >
                <GlobeIcon className="w-5 h-5" />
                <span className="font-medium text-sm">{currentLangName}</span>
                <ChevronDownIcon className={`w-5 h-5 transition-transform duration-300 ${isLangMenuOpen ? 'rotate-180' : ''}`} />
              </button>
              {isLangMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-brand-glass border border-white/10 rounded-lg shadow-xl backdrop-blur-xl animate-fade-in-down max-h-60 overflow-y-auto">
                  {languages.map(lang => (
                    <button key={lang.code} onClick={() => { setLanguage(lang.code); setLangMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-sm text-brand-light hover:bg-black/30 transition-colors">{lang.name}</button>
                  ))}
                </div>
              )}
            </div>

            {/* Auth section */}
            {user && (
              <div className="relative">
                <button
                  onClick={() => setProfileMenuOpen(!isProfileMenuOpen)}
                  className="flex items-center space-x-2 p-2 bg-black/20 rounded-lg hover:bg-black/40 transition-colors duration-300"
                >
                  <img src={user.avatar} alt="User Avatar" className="w-8 h-8 rounded-full" />
                  <span className="font-medium">{user.minecraftUsername}</span>
                  <ChevronDownIcon className={`w-5 h-5 transition-transform duration-300 ${isProfileMenuOpen ? 'rotate-180' : ''}`} />
                </button>
                {isProfileMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-brand-glass border border-white/10 rounded-lg shadow-xl backdrop-blur-xl animate-fade-in-down">
                    <button onClick={() => { navigate('Dashboard'); setProfileMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-sm text-brand-light hover:bg-black/30 transition-colors">{t('dashboardLink')}</button>
                    <button onClick={() => { onLogout(); setProfileMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-sm text-brand-light hover:bg-black/30 transition-colors">{t('logoutLink')}</button>
                  </div>
                )}
              </div>
            )}
          </div>
          
          <div className="lg:hidden">
            <button onClick={() => setMobileMenuOpen(!isMobileMenuOpen)} className="text-white">
              {isMobileMenuOpen ? <CloseIcon className="w-8 h-8"/> : <MenuIcon className="w-8 h-8"/>}
            </button>
          </div>
        </div>
        
        {isMobileMenuOpen && (
          <div className="lg:hidden p-4 border-t border-white/10 animate-fade-in-down">
            <nav className="flex flex-col space-y-2 items-center">
              {navLinks.map(link => <NavLink key={link.key} pageKey={link.key} pageText={link.text} />)}

              {/* Language Selector for mobile */}
              <div className="relative w-full pt-4 border-t border-white/10 mt-2">
                <button onClick={() => setLangMenuOpen(!isLangMenuOpen)} className="w-full flex justify-between items-center p-2 bg-black/20 rounded-lg hover:bg-black/40 transition-colors duration-300">
                    <div className="flex items-center space-x-2">
                        <GlobeIcon className="w-5 h-5 text-brand-light" />
                        <span className="font-medium text-sm text-brand-light">{t('languageLabel')}: {currentLangName}</span>
                    </div>
                    <ChevronDownIcon className={`w-5 h-5 text-brand-light transition-transform duration-300 ${isLangMenuOpen ? 'rotate-180' : ''}`} />
                </button>
                {isLangMenuOpen && (
                    <div className="mt-2 w-full bg-brand-dark/50 border border-white/10 rounded-lg shadow-xl backdrop-blur-xl max-h-40 overflow-y-auto">
                        {languages.map(lang => (
                            <button key={lang.code} onClick={() => { setLanguage(lang.code); setLangMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-sm text-brand-light hover:bg-black/30 transition-colors">{lang.name}</button>
                        ))}
                    </div>
                )}
              </div>

              <div className="pt-4 w-full">
                {user && (
                   <div className="flex flex-col items-center space-y-2">
                      <div className="flex items-center space-x-2">
                         <img src={user.avatar} alt="User Avatar" className="w-8 h-8 rounded-full" />
                         <span className="font-medium">{user.minecraftUsername}</span>
                      </div>
                       <button onClick={() => { navigate('Dashboard'); setMobileMenuOpen(false); }} className="w-full text-center py-2 text-brand-light bg-black/30 rounded-lg">{t('dashboardLink')}</button>
                       <button onClick={() => { onLogout(); setMobileMenuOpen(false); }} className="w-full text-center py-2 text-brand-light bg-black/30 rounded-lg">{t('logoutLink')}</button>
                   </div>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
       <style>{`
          @keyframes fade-in-down {
            0% {
              opacity: 0;
              transform: translateY(-10px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-fade-in-down {
            animation: fade-in-down 0.3s ease-out forwards;
          }
        `}</style>
    </header>
  );
};

export default Header;