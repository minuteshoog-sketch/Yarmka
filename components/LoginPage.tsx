import React, { useState } from 'react';
import { useLanguage, languages } from '../context/LanguageContext';
import { GlobeIcon } from './icons/GlobeIcon';
import { ChevronDownIcon } from './icons/ChevronDownIcon';
import { GoogleIcon } from './icons/GoogleIcon';
import { MicrosoftIcon } from './icons/MicrosoftIcon';
import { UserCircleIcon } from './icons/UserCircleIcon';
import TermsModal from './TermsModal';

interface LoginPageProps {
    onGoogleLogin: () => void;
    onGuestLogin: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onGoogleLogin, onGuestLogin }) => {
    const { language, setLanguage, t } = useLanguage();
    const [isLangMenuOpen, setLangMenuOpen] = useState(false);
    const [agreedToTerms, setAgreedToTerms] = useState(false);
    const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);
    const currentLangName = languages.find(lang => lang.code === language)?.name || 'English';
    
    return (
        <div className="relative z-20 flex flex-col items-center justify-center min-h-screen p-4">
             {/* Language Selector */}
            <div className="absolute top-4 right-4">
              <div className="relative">
                <button
                  onClick={() => setLangMenuOpen(!isLangMenuOpen)}
                  className="flex items-center space-x-2 p-2 bg-brand-glass border border-white/10 rounded-lg hover:bg-black/40 transition-colors duration-300"
                >
                  <GlobeIcon className="w-5 h-5" />
                  <span className="font-medium text-sm text-brand-light">{currentLangName}</span>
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
            </div>

            <div className="w-full max-w-sm bg-brand-glass border border-white/10 rounded-2xl shadow-lg backdrop-blur-md p-8 text-center">
                <h1 className="text-3xl font-orbitron font-bold text-white tracking-wider mb-2">
                    Yar<span className="text-brand-cyan">mka</span>
                </h1>
                <h2 className="text-lg font-semibold text-brand-light/90 mb-6">
                    {t('loginPageTitle')}
                </h2>

                <div className="space-y-4">
                    <button 
                      onClick={onGoogleLogin}
                      disabled={!agreedToTerms}
                      className="w-full flex items-center justify-center space-x-3 bg-white/90 hover:bg-white text-gray-800 font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                      <GoogleIcon className="w-6 h-6" />
                      <span>{t('signIn')}</span>
                    </button>
                    <a 
                      href={agreedToTerms ? "https://www.minecraft.net/login" : undefined}
                      onClick={(e) => !agreedToTerms && e.preventDefault()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full flex items-center justify-center space-x-3 bg-[#5E5E5E] hover:bg-[#6d6d6d] text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 no-underline ${!agreedToTerms ? 'opacity-50 cursor-not-allowed transform-none' : ''}`}
                    >
                      <MicrosoftIcon className="w-6 h-6" />
                      <span>{t('loginWithMicrosoft')}</span>
                    </a>
                     <button 
                      onClick={onGuestLogin}
                      disabled={!agreedToTerms}
                      className="w-full flex items-center justify-center space-x-3 bg-brand-cyan/20 hover:bg-brand-cyan/40 border border-brand-cyan text-brand-cyan font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                      <UserCircleIcon className="w-6 h-6" />
                      <span>{t('continueAsGuest')}</span>
                    </button>
                </div>

                <div className="mt-6">
                  <div className="flex items-center justify-center">
                    <input
                      id="terms"
                      name="terms"
                      type="checkbox"
                      checked={agreedToTerms}
                      onChange={(e) => setAgreedToTerms(e.target.checked)}
                      className="h-4 w-4 rounded border-gray-300 bg-brand-dark/50 text-brand-cyan focus:ring-brand-cyan"
                    />
                    <label htmlFor="terms" className="ml-2 block text-sm text-brand-light/80">
                      {t('termsAgreement')}{' '}
                      <button onClick={() => setIsTermsModalOpen(true)} className="font-medium text-brand-cyan hover:underline p-0 bg-transparent border-none">
                        {t('termsLink')}
                      </button>
                    </label>
                  </div>
                </div>
            </div>
            {isTermsModalOpen && <TermsModal onClose={() => setIsTermsModalOpen(false)} />}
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
        </div>
    );
};

export default LoginPage;