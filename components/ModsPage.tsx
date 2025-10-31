import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CurseForgeIcon } from './icons/CurseForgeIcon';
import { ModrinthIcon } from './icons/ModrinthIcon';
import { MCPEDLIcon } from './icons/MCPEDLIcon';
import { PlanetMinecraftIcon } from './icons/PlanetMinecraftIcon';
import { SKLauncherIcon } from './icons/SKLauncherIcon'; // Using as placeholder for Skindex
import { MinecraftIcon } from './icons/MinecraftIcon'; // Using as placeholder for NameMC

const platforms = {
  modding: [
    { name: 'CurseForge', description: 'curseforgeDesc', link: 'https://www.curseforge.com/minecraft', icon: <CurseForgeIcon className="h-12 text-orange-500" />, tags: ['tagJava', 'tagModpacks', 'tagTextures'] },
    { name: 'Modrinth', description: 'modrinthDesc', link: 'https://modrinth.com/', icon: <ModrinthIcon className="h-12" />, tags: ['tagJava', 'tagModpacks'] },
    { name: 'MCPEDL', description: 'mcpedlDesc', link: 'https://mcpedl.com/', icon: <MCPEDLIcon className="h-12" />, tags: ['tagBedrock', 'tagAddons', 'tagTextures'] },
  ],
  skins: [
    { name: 'The Skindex', description: 'skindexDesc', link: 'https://www.minecraftskins.com/', icon: <SKLauncherIcon className="h-12" />, tags: ['tagSkins', 'tagJava', 'tagBedrock'] },
    { name: 'NameMC', description: 'namemcDesc', link: 'https://namemc.com/', icon: <MinecraftIcon className="h-12" />, tags: ['tagSkins', 'tagJava'] },
    { name: 'Planet Minecraft', description: 'planetmcDesc', link: 'https://www.planetminecraft.com/', icon: <PlanetMinecraftIcon className="h-12" />, tags: ['tagSkins', 'tagTextures', 'tagJava'] },
  ],
};

const Section: React.FC<{ title: string; children: React.ReactNode; }> = ({ title, children }) => (
  <div className="bg-brand-glass border border-white/10 rounded-2xl shadow-lg backdrop-blur-md p-8">
    <h2 className="text-3xl font-orbitron font-bold text-white mb-8 text-center">{title}</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {children}
    </div>
  </div>
);

const ResourceCard: React.FC<{ name: string; description: string; link: string; icon: React.ReactNode; tags: string[] }> = ({ name, description, link, icon, tags }) => {
  const { t } = useLanguage();
  return (
    <div className="bg-black/30 p-6 rounded-lg flex flex-col h-full transition-all duration-300 hover:bg-black/50 border border-transparent hover:border-brand-cyan/50 hover:-translate-y-1">
      <div className="flex items-center gap-4 mb-4">
        <div className="flex-shrink-0 w-16 h-16 bg-brand-dark rounded-lg flex items-center justify-center">{icon}</div>
        <h3 className="text-xl font-bold text-white font-orbitron">{name}</h3>
      </div>
      <p className="text-sm text-brand-light/70 flex-grow mb-4">{description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {tags.map(tag => (
          <span key={tag} className="text-xs font-semibold bg-brand-cyan/20 text-brand-cyan px-2 py-1 rounded-full">{t(tag as any)}</span>
        ))}
      </div>
      <a href={link} target="_blank" rel="noopener noreferrer" className="mt-auto w-full text-center bg-brand-cyan text-brand-dark font-bold py-2 px-4 rounded-lg text-sm transition-transform transform hover:scale-105 no-underline">
        {t('visitWebsite')}
      </a>
    </div>
  );
};

const ModsPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-orbitron font-extrabold text-white uppercase tracking-widest mb-4">
          {t('modsPageTitle')}
        </h1>
        <p className="text-lg text-brand-light/80 max-w-2xl mx-auto mb-12">
          {t('modsPageSubtitle')}
        </p>
      </div>

      <div className="space-y-12">
        <Section title={t('moddingPlatforms')}>
          {platforms.modding.map(platform => (
            <ResourceCard
              key={platform.name}
              name={platform.name}
              description={t(platform.description as any)}
              link={platform.link}
              icon={platform.icon}
              tags={platform.tags}
            />
          ))}
        </Section>
        
        <Section title={t('skinResourcePlatforms')}>
          {platforms.skins.map(platform => (
            <ResourceCard
              key={platform.name}
              name={platform.name}
              description={t(platform.description as any)}
              link={platform.link}
              icon={platform.icon}
              tags={platform.tags}
            />
          ))}
        </Section>
      </div>
    </div>
  );
};

export default ModsPage;