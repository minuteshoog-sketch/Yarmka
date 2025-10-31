
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface PlatformSelectModalProps {
  onSelect: (platform: 'PC' | 'Mobile') => void;
}

const PlatformSelectModal: React.FC<PlatformSelectModalProps> = ({ onSelect }) => {
  const { t } = useLanguage();

  const PlatformButton: React.FC<{ platform: 'PC' | 'Mobile'; label: string; imageSrc: string; }> = ({ platform, label, imageSrc }) => (
    <button
      onClick={() => onSelect(platform)}
      className="group w-full flex flex-col items-center justify-center bg-black/30 rounded-lg transition-all duration-300 hover:bg-black/50 hover:-translate-y-1 border-2 border-transparent hover:border-brand-cyan overflow-hidden"
    >
      <div className="w-full h-40 overflow-hidden">
        <img 
          src={imageSrc} 
          alt={label} 
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <span className="text-lg font-bold font-orbitron py-4">{label}</span>
    </button>
  );

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
      aria-labelledby="platform-modal-title"
      role="dialog"
      aria-modal="true"
    >
      <div 
        className="fixed inset-0"
        aria-hidden="true"
      ></div>

      <div className="relative bg-brand-glass border border-white/10 rounded-2xl shadow-xl w-full max-w-2xl m-4 p-8 text-brand-light">
        <div className="text-center">
            <h3 className="text-2xl font-orbitron font-semibold leading-6" id="platform-modal-title">
                {t('platformModalTitle')}
            </h3>
            <p className="mt-2 text-md text-brand-light/70">
                {t('platformModalSubtitle')}
            </p>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <PlatformButton 
            platform="PC"
            label={t('platformPC')}
            imageSrc="https://www.minecraft.net/content/dam/games/minecraft/screenshots/More-Together-Java.jpg"
          />
          <PlatformButton 
            platform="Mobile"
            label={t('platformMobile')}
            imageSrc="https://www.minecraft.net/content/dam/games/minecraft/screenshots/More-Together-Bedrock.jpg"
          />
        </div>
      </div>
    </div>
  );
};

export default PlatformSelectModal;