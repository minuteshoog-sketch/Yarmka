
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface BreadcrumbsProps {
  currentPage: string;
  navigate: (page: string) => void;
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ currentPage, navigate }) => {
  const { t } = useLanguage();

  if (currentPage === 'Home') {
    return null; // Don't show breadcrumbs on the home page
  }

  return (
    <div className="container mx-auto px-4 pt-4">
      <div className="text-sm text-brand-light/70 bg-brand-glass/80 border border-white/10 rounded-lg px-4 py-2 inline-block">
        <button onClick={() => navigate('Home')} className="hover:text-brand-cyan transition-colors">
          {t('breadcrumbHome')}
        </button>
        <span className="mx-2">/</span>
        <span className="font-semibold text-brand-light">{currentPage}</span>
      </div>
    </div>
  );
};

export default Breadcrumbs;