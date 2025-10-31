
import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CloseIcon } from './icons/CloseIcon';
import { SpinnerIcon } from './icons/SpinnerIcon';
import { CurvedTopIcon } from './icons/CurvedTopIcon';


interface LoginModalProps {
  onClose: () => void;
  onLoginSuccess: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ onClose, onLoginSuccess }) => {
  const { t } = useLanguage();
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleMockLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      setIsLoggingIn(true);
      setTimeout(() => {
        onLoginSuccess();
      }, 1500); // Simulate network delay
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-in"
      aria-labelledby="login-modal-title"
      role="dialog"
      aria-modal="true"
    >
      <div 
        className="fixed inset-0"
        aria-hidden="true"
        onClick={!isLoggingIn ? onClose : undefined}
      ></div>

      <div className="relative bg-brand-glass border border-white/10 rounded-2xl shadow-xl w-full max-w-sm m-4 text-brand-light overflow-hidden">
        <CurvedTopIcon className="absolute top-0 left-0 w-full h-auto text-brand-dark/50" />
        
        {!isLoggingIn && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-brand-light/50 hover:text-brand-light transition-colors z-10"
            aria-label="Close"
          >
            <CloseIcon className="w-6 h-6" />
          </button>
        )}

        <div className="p-8 pt-16">
          <div className="text-center mb-6">
              <h3 className="text-2xl font-orbitron font-semibold leading-6" id="login-modal-title">
                  {t('loginModalTitle')}
              </h3>
          </div>

          {isLoggingIn ? (
            <div className="flex flex-col items-center justify-center py-8 space-y-4">
              <SpinnerIcon className="w-12 h-12 text-brand-cyan" />
              <p className="font-semibold">{t('signingIn')}</p>
            </div>
          ) : (
            <form onSubmit={handleMockLogin} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-brand-light/80 mb-1">{t('emailLabel')}</label>
                <input 
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-brand-dark/50 border-2 border-white/20 rounded-lg px-3 py-2 text-brand-light focus:outline-none focus:ring-2 focus:ring-brand-cyan focus:border-brand-cyan transition-all"
                  placeholder="alex@example.com"
                />
              </div>
               <div>
                <label htmlFor="password" className="block text-sm font-medium text-brand-light/80 mb-1">{t('passwordLabel')}</label>
                <input 
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-brand-dark/50 border-2 border-white/20 rounded-lg px-3 py-2 text-brand-light focus:outline-none focus:ring-2 focus:ring-brand-cyan focus:border-brand-cyan transition-all"
                  placeholder="********"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-brand-cyan text-brand-dark font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-cyan-glow hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-brand-cyan focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!email || !password}
              >
                {t('signInButton')}
              </button>
            </form>
          )}
        </div>
      </div>
      <style>{`
        @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
            animation: fadeIn 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default LoginModal;