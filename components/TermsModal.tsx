
import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CloseIcon } from './icons/CloseIcon';

interface TermsModalProps {
  onClose: () => void;
}

const TermsModal: React.FC<TermsModalProps> = ({ onClose }) => {
  const { t } = useLanguage();

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-in"
      aria-labelledby="terms-modal-title"
      role="dialog"
      aria-modal="true"
    >
      <div className="fixed inset-0" aria-hidden="true" onClick={onClose}></div>

      <div className="relative bg-brand-glass border border-white/10 rounded-2xl shadow-xl w-full max-w-2xl m-4 text-brand-light flex flex-col max-h-[80vh]">
        <div className="flex items-center justify-between p-6 border-b border-white/10">
            <h3 className="text-2xl font-orbitron font-semibold" id="terms-modal-title">
            {t('termsModalTitle')}
            </h3>
            <button
                onClick={onClose}
                className="text-brand-light/50 hover:text-brand-light transition-colors"
                aria-label="Close"
            >
                <CloseIcon className="w-6 h-6" />
            </button>
        </div>
        
        <div className="p-6 overflow-y-auto">
            <p className="text-brand-light/90 whitespace-pre-wrap">
                {t('termsContent')}
            </p>
        </div>

        <div className="p-6 border-t border-white/10 text-right">
             <button
              onClick={onClose}
              className="bg-brand-cyan hover:opacity-90 text-brand-dark font-bold py-2 px-6 rounded-lg transition-opacity"
            >
              {t('close')}
            </button>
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

export default TermsModal;