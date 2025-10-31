
import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { GooglePlayIcon } from './icons/GooglePlayIcon';
import { AppleAppStoreIcon } from './icons/AppleAppStoreIcon';
import { MinecraftIcon } from './icons/MinecraftIcon';


const Section: React.FC<{ title: string; children: React.ReactNode; className?: string }> = ({ title, children, className }) => (
  <div className={`space-y-4 ${className}`}>
    <h3 className="text-xl font-orbitron font-semibold text-brand-cyan border-b-2 border-brand-cyan/30 pb-2">{title}</h3>
    {children}
  </div>
);

const LauncherCard: React.FC<{ icon: React.ReactNode; name: string; description: string; link: string; linkText: string; }> = ({ icon, name, description, link, linkText }) => (
  <div className="bg-black/30 p-4 rounded-lg flex items-center gap-4 transition-all duration-300 hover:bg-black/50 border border-transparent hover:border-white/10">
    <div className="flex-shrink-0 w-16 h-12 flex items-center justify-center">{icon}</div>
    <div className="flex-grow">
      <h4 className="font-bold text-white">{name}</h4>
      <p className="text-sm text-brand-light/70">{description}</p>
    </div>
    <a href={link} target="_blank" rel="noopener noreferrer" className="flex-shrink-0 bg-brand-cyan text-brand-dark font-bold py-2 px-4 rounded-lg text-sm transition-transform transform hover:scale-105 no-underline">
      {linkText}
    </a>
  </div>
);


const DownloadsPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-orbitron font-extrabold text-white uppercase tracking-widest mb-4">
          {t('downloadsTitle')}
        </h1>
        <p className="text-lg text-brand-light/80 max-w-2xl mx-auto mb-12">
          {t('downloadsSubtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* PC / Java */}
        <div className="bg-brand-glass border border-white/10 rounded-2xl shadow-lg backdrop-blur-md p-8 space-y-8">
          <h2 className="text-3xl font-orbitron font-bold text-white text-center">{t('pcJavaEdition')}</h2>
          
          <Section title={t('originalVersion')}>
             <LauncherCard 
              icon={<MinecraftIcon className="w-12 h-12" />}
              name={t('officialWebsite')}
              description=""
              link="https://www.minecraft.net/en-us/store/minecraft-java-bedrock-edition-pc"
              linkText={t('buyMinecraft')}
            />
          </Section>
          
          <Section title={t('communityLaunchers')}>
            <LauncherCard 
              icon={<img src="https://tlauncher.org/images/logo-small-tl.png" alt="TLauncher Logo" className="w-12 h-12 object-contain" />}
              name="T-Launcher"
              description={t('tlauncherDescription')}
              link="https://tlauncher.org/en/"
              linkText={t('visitWebsite')}
            />
            <LauncherCard 
              icon={<img src="https://sklauncher.com/img/logo.svg" alt="SK Launcher Logo" className="w-12 h-12 object-contain" />}
              name="SK Launcher"
              description={t('sklauncherDescription')}
              link="https://sklauncher.com/"
              linkText={t('visitWebsite')}
            />
          </Section>

        </div>

        {/* Mobile / Bedrock */}
        <div className="bg-brand-glass border border-white/10 rounded-2xl shadow-lg backdrop-blur-md p-8 space-y-8">
           <h2 className="text-3xl font-orbitron font-bold text-white text-center">{t('mobileBedrockEdition')}</h2>
          
           <Section title={t('originalVersion')}>
              <div className="grid grid-cols-2 gap-4">
                  <a href="https://play.google.com/store/apps/details?id=com.mojang.minecraftpe" target="_blank" rel="noopener noreferrer" className="bg-black/30 p-4 rounded-lg flex flex-col items-center justify-center transition-all duration-300 hover:bg-black/50 hover:-translate-y-1">
                    <GooglePlayIcon className="h-10" />
                    <span className="text-xs mt-2 text-brand-light/70">{t('getItOn')} Google Play</span>
                  </a>
                  <a href="https://apps.apple.com/us/app/minecraft/id479516143" target="_blank" rel="noopener noreferrer" className="bg-black/30 p-4 rounded-lg flex flex-col items-center justify-center transition-all duration-300 hover:bg-black/50 hover:-translate-y-1">
                    <AppleAppStoreIcon className="h-10 text-white" />
                    <span className="text-xs mt-2 text-brand-light/70">{t('getItOn')} App Store</span>
                  </a>
              </div>
           </Section>

           <Section title={t('communityLaunchers')}>
              <LauncherCard 
                icon={<img src="https://github.com/PojavLauncherTeam/PojavLauncher/raw/main/app/src/main/res/mipmap-xxxhdpi/ic_launcher_round.png" alt="PojavLauncher Logo" className="w-12 h-12 object-contain rounded-full" />}
                name="PojavLauncher"
                description={t('pojavLauncherDescription')}
                link="https://pojavlauncherteam.github.io/"
                linkText={t('visitWebsite')}
              />
           </Section>
        </div>
      </div>
    </div>
  );
};

export default DownloadsPage;