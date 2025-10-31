import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();
  return (
    <footer className="relative z-30 p-4 mt-16">
      <div className="container mx-auto bg-brand-glass/80 border-t border-white/10 rounded-t-xl shadow-lg backdrop-blur-lg px-6 py-4 text-center text-brand-light">
        <div className="flex flex-col sm:flex-row justify-between items-center text-center sm:text-left">
          <p className="text-sm text-brand-light/70">
            {t('copyright')}
          </p>
          <p className="text-sm text-brand-light/70 mt-2 sm:mt-0">
            {t('disclaimer')}
          </p>
        </div>
         <div className="border-t border-white/10 mt-4 pt-4">
            <p className="text-sm text-brand-light/70">
                {t('developedBy')} | <a href="https://youtube.com/@yar_mka?si=nQKR7oitv_z--Gs9" target="_blank" rel="noopener noreferrer" className="text-brand-cyan hover:underline">{t('developerYouTube')}</a>
            </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;