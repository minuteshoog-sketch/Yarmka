import React, { useState, useEffect } from 'react';
import { ServerType } from '../types';
import type { Server, User } from '../types';
import { JavaIcon } from './icons/JavaIcon';
import { BedrockIcon } from './icons/BedrockIcon';
import { useLanguage } from '../context/LanguageContext';
import Pagination from './Pagination';

const generateServers = (count: number): Server[] => {
  const servers: Server[] = [];
  const names = ['EmberCraft', 'PixelVerse', 'BlockyRealms', 'NetherCore', 'SkyBlock Saga', 'Aetherium', 'QuantumCraft', 'MysticLands', 'ObsidianPVP', 'DiamondHalls', 'IronPeak', 'GoldenValley', 'LapisLagoon', 'RedstoneRepublic', 'EmeraldEnclave', 'Solaris SMP', 'LunarVerse', 'Galacticraft', 'TerraFirma', 'Vortex Network'];
  const javaDescriptions = ['The ultimate survival experience.', 'Competitive SkyWars and BedWars.', 'A friendly, community-focused SMP.', 'Hardcore factions and raiding.', 'Unique MMORPG with custom quests.', 'Relaxed vanilla with quality of life plugins.'];
  const bedrockDescriptions = ['Cross-play enabled minigames.', 'Creative plots and build battles.', 'Survival islands and challenges.', 'City roleplay with jobs and economy.', 'Parkour maps and leaderboards.', 'Join our growing Bedrock community!'];

  for (let i = 0; i < count; i++) {
    const namePart1 = names[Math.floor(Math.random() * names.length)];
    const namePart2 = ['Realms', 'Network', 'MC', 'Craft', 'World', 'Saga'][Math.floor(Math.random() * 6)];
    const type = Math.random() > 0.4 ? ServerType.Java : ServerType.Bedrock;
    const premium = Math.random() > 0.35;
    const maxPlayers = Math.floor(Math.random() * 400 + 100) * 5;
    const playerCount = Math.floor(Math.random() * maxPlayers * 0.9);
    
    servers.push({
      name: `${namePart1} ${namePart2}`,
      type: type,
      ip: `play.${namePart1.toLowerCase().replace(' ', '')}.com`,
      playerCount: playerCount,
      maxPlayers: maxPlayers,
      status: Math.random() > 0.1 ? 'Online' : 'Offline',
      description: type === ServerType.Java ? javaDescriptions[Math.floor(Math.random() * javaDescriptions.length)] : bedrockDescriptions[Math.floor(Math.random() * bedrockDescriptions.length)],
      premium: premium,
    });
  }
  // Add some famous servers to the list
  const famousServers: Server[] = [
      { name: 'Hypixel Network', type: ServerType.Java, ip: 'mc.hypixel.net', playerCount: 85321, maxPlayers: 150000, status: 'Online', description: 'The largest Minecraft server with a huge variety of high-quality minigames.', premium: true },
      { name: 'CubeCraft Games', type: ServerType.Java, ip: 'play.cubecraft.net', playerCount: 4210, maxPlayers: 10000, status: 'Online', description: 'Awesome minigames available for Java players. Fun guaranteed!', premium: true },
      { name: 'The Hive', type: ServerType.Bedrock, ip: 'geo.hivebedrock.network', playerCount: 22500, maxPlayers: 40000, status: 'Online', description: 'One of the most popular Bedrock servers with unique modes like Treasure Wars and SkyWars.', premium: true },
      { name: 'NetherGames', type: ServerType.Bedrock, ip: 'play.nethergames.org', playerCount: 15000, maxPlayers: 25000, status: 'Online', description: 'A massive Bedrock community with a focus on competitive game modes.', premium: true },
      { name: 'JartexNetwork', type: ServerType.Java, ip: 'play.jartexnetwork.com', playerCount: 1890, maxPlayers: 3000, status: 'Online', description: 'One of the best cracked servers with many game modes like SkyWars, BedWars, and Factions.', premium: false },
      { name: 'PikaNetwork', type: ServerType.Java, ip: 'play.pika-network.net', playerCount: 2543, maxPlayers: 5000, status: 'Online', description: 'A friendly cracked community with classic game modes including Survival and OP Prison.', premium: false },
  ];

  return [...famousServers, ...servers.slice(famousServers.length)];
};


const mockServers: Server[] = generateServers(222);
const SERVERS_PER_PAGE = 12;

const ServerCard: React.FC<{ server: Server, onCopyIp: (ip: string) => void, isCopied: boolean }> = ({ server, onCopyIp, isCopied }) => {
  const { t } = useLanguage();
  const isOnline = server.status === 'Online';
  const playerPercentage = isOnline ? (server.playerCount / server.maxPlayers) * 100 : 0;

  return (
    <div className="bg-brand-glass border border-white/10 rounded-xl shadow-lg backdrop-blur-md p-6 flex flex-col h-full transition-all duration-300 hover:border-brand-cyan/50 hover:-translate-y-2">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold font-orbitron text-white truncate pr-2">{server.name}</h3>
        {server.type === ServerType.Java ? <JavaIcon className="w-8 h-8 flex-shrink-0" /> : <BedrockIcon className="w-8 h-8 flex-shrink-0" />}
      </div>
      <p className="text-brand-light/80 text-sm flex-grow mb-4">{server.description}</p>
      <div className="space-y-4 mt-auto">
        <div className="flex items-center justify-between text-sm">
          <span className={`font-bold ${isOnline ? 'text-brand-emerald' : 'text-red-500'}`}>
            {isOnline ? t('statusOnline') : t('statusOffline')}
          </span>
          <span className="text-white font-mono">{server.playerCount} / {server.maxPlayers}</span>
        </div>
        <div className="w-full bg-black/30 rounded-full h-2.5">
          <div
            className={`${isOnline ? 'bg-brand-emerald' : 'bg-red-500'} h-2.5 rounded-full transition-all duration-500`}
            style={{ width: `${playerPercentage}%` }}
          ></div>
        </div>
        <button 
          onClick={() => onCopyIp(server.ip)}
          className={`w-full font-semibold py-2 px-4 rounded-lg transition-colors duration-300 ${isCopied ? 'bg-brand-emerald text-white' : 'bg-brand-cyan/20 border border-brand-cyan text-brand-cyan hover:bg-brand-cyan hover:text-brand-dark'}`}
        >
          {isCopied ? t('ipCopied') : `${t('copyIp')}: ${server.ip}`}
        </button>
      </div>
    </div>
  );
};

type ServerCategory = 'premium' | 'cracked';
type PlatformFilter = 'All' | ServerType.Java | ServerType.Bedrock;

interface ServerListProps {
  user: User | null;
}

const ServerList: React.FC<ServerListProps> = ({ user }) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<ServerCategory>('premium');
  const [platformFilter, setPlatformFilter] = useState<PlatformFilter>(
    user?.platform === 'PC' ? ServerType.Java : user?.platform === 'Mobile' ? ServerType.Bedrock : 'All'
  );
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedIp, setCopiedIp] = useState<string | null>(null);

  const handleCopyIp = (ip: string) => {
    navigator.clipboard.writeText(ip);
    setCopiedIp(ip);
    setTimeout(() => setCopiedIp(null), 2000); // Reset after 2 seconds
  };
  
  const filteredServers = mockServers
    .filter(s => (activeTab === 'premium' ? s.premium : !s.premium))
    .filter(s => platformFilter === 'All' || s.type === platformFilter)
    .filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()));

  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab, platformFilter, searchTerm]);

  const totalPages = Math.ceil(filteredServers.length / SERVERS_PER_PAGE);
  const paginatedServers = filteredServers.slice((currentPage - 1) * SERVERS_PER_PAGE, currentPage * SERVERS_PER_PAGE);

  const TabButton: React.FC<{ category: ServerCategory; label: string }> = ({ category, label }) => (
    <button
      onClick={() => setActiveTab(category)}
      className={`px-6 py-2 rounded-lg font-bold transition-all duration-300 ${
        activeTab === category
          ? 'bg-brand-cyan text-brand-dark shadow-cyan-glow'
          : 'bg-black/30 text-brand-light hover:bg-black/50'
      }`}
    >
      {label}
    </button>
  );

  const FilterButton: React.FC<{ filter: PlatformFilter; label: string }> = ({ filter, label }) => (
    <button
      onClick={() => setPlatformFilter(filter)}
      className={`px-4 py-1 text-sm rounded-full font-semibold transition-colors duration-300 ${
        platformFilter === filter
          ? 'bg-brand-emerald text-white'
          : 'bg-black/20 text-brand-light/70 hover:bg-black/40'
      }`}
    >
      {label}
    </button>
  );

  return (
    <section id="server-list" className="my-12 scroll-mt-24 container mx-auto">
      <h2 className="text-3xl font-orbitron font-bold text-center mb-4">{t('serversTitle')}</h2>
      
      <div className="flex justify-center items-center gap-4 mb-4">
        <TabButton category="premium" label={t('premiumServers')} />
        <TabButton category="cracked" label={t('crackedServers')} />
      </div>
      
      <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-8 mb-8">
        <div className="flex items-center gap-3">
          <FilterButton filter="All" label={t('filterAll')} />
          <FilterButton filter={ServerType.Java} label={t('filterJava')} />
          <FilterButton filter={ServerType.Bedrock} label={t('filterBedrock')} />
        </div>
         <div className="w-full md:w-auto md:max-w-xs">
            <input
              type="text"
              placeholder={t('searchServersPlaceholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-brand-glass border-2 border-white/20 rounded-lg px-4 py-2 text-brand-light placeholder:text-brand-light/50 focus:outline-none focus:ring-2 focus:ring-brand-cyan focus:border-brand-cyan transition-all"
            />
          </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {paginatedServers.map((server, index) => (
          <ServerCard key={`${server.name}-${server.ip}-${index}`} server={server} onCopyIp={handleCopyIp} isCopied={copiedIp === server.ip} />
        ))}
      </div>
      
       {totalPages > 1 && (
        <div className="mt-12">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      )}
    </section>
  );
};

export default ServerList;