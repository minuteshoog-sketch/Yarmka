
import React, { useState } from 'react';
import type { User } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { EditIcon } from './icons/EditIcon';
import EditProfileModal from './EditProfileModal';

interface DashboardPageProps {
  user: User;
  onProfileUpdate: (updatedUser: User) => void;
}

const WelcomeWidget: React.FC<{ user: User; onEdit: () => void; }> = ({ user, onEdit }) => {
    const { t } = useLanguage();
    return (
        <div className="bg-brand-glass border border-white/10 rounded-2xl shadow-lg backdrop-blur-md p-6 flex flex-col sm:flex-row items-center gap-6">
            <img 
                src={user.avatar} 
                alt="User Avatar" 
                className="w-24 h-24 rounded-full border-2 border-brand-cyan shadow-cyan-glow flex-shrink-0"
            />
            <div className="flex-grow text-center sm:text-left">
                <h2 className="text-2xl font-orbitron font-bold text-white">{t('welcomeUser')} {user.minecraftUsername}!</h2>
                <p className="text-brand-emerald font-semibold mt-1">{user.rank}</p>
                <p className="text-brand-light/70 mt-1 text-sm">{t('primaryPlatform')}: <span className="font-semibold text-brand-light">{user.platform === 'PC' ? t('platformPC') : t('platformMobile')}</span></p>
            </div>
            <button onClick={onEdit} className="flex items-center gap-2 bg-brand-cyan/80 text-brand-dark font-bold py-2 px-4 rounded-lg hover:bg-brand-cyan transition-colors">
                <EditIcon className="w-5 h-5"/>
                <span>{t('editProfile')}</span>
            </button>
        </div>
    );
};

const UserDetailsWidget: React.FC<{ user: User }> = ({ user }) => {
    const { t } = useLanguage();
    return (
        <div className="bg-brand-glass border border-white/10 rounded-2xl shadow-lg backdrop-blur-md p-6 h-full">
            <h3 className="text-xl font-orbitron font-bold text-white mb-4">{t('userDetails')}</h3>
            <div className="space-y-4">
                <div>
                    <p className="text-sm text-brand-light/70">{t('discordUsername')}</p>
                    <p className="font-semibold text-brand-light">{user.discordUsername || 'N/A'}</p>
                </div>
                <div>
                    <p className="text-sm text-brand-light/70">{t('country')}</p>
                    <p className="font-semibold text-brand-light">{user.country || 'N/A'}</p>
                </div>
                <div>
                    <p className="text-sm text-brand-light/70">{t('bio')}</p>
                    <p className="text-brand-light/90 italic text-sm">{user.bio || 'No bio yet.'}</p>
                </div>
            </div>
        </div>
    );
}

const StatsWidget: React.FC<{ user: User }> = ({ user }) => {
    const { t } = useLanguage();
    return (
        <div className="bg-brand-glass border border-white/10 rounded-2xl shadow-lg backdrop-blur-md p-6 h-full">
            <h3 className="text-xl font-orbitron font-bold text-white mb-4">{t('quickStats')}</h3>
            <div className="space-y-3">
                <div className="flex justify-between items-baseline">
                    <span className="text-brand-light/80">{t('totalPlaytime')}:</span>
                    <span className="font-bold font-orbitron text-lg text-brand-cyan">{user.playtime}</span>
                </div>
                <div className="flex justify-between items-baseline">
                    <span className="text-brand-light/80">{t('favGameMode')}:</span>
                    <span className="font-bold font-orbitron text-lg text-brand-emerald">{user.favoriteGameMode}</span>
                </div>
            </div>
        </div>
    );
};

const AchievementsWidget: React.FC<{ user: User }> = ({ user }) => {
    const { t } = useLanguage();
    return (
        <div className="bg-brand-glass border border-white/10 rounded-2xl shadow-lg backdrop-blur-md p-6">
            <h3 className="text-xl font-orbitron font-bold text-white mb-4">{t('achievements')}</h3>
            {user.achievements.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {user.achievements.map((ach, index) => (
                        <div key={index} className="bg-black/30 p-3 rounded-lg text-brand-light transition-colors hover:bg-black/50">
                            🏆 {ach}
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-brand-light/70">{t('noAchievements')}</p>
            )}
        </div>
    );
};


const DashboardPage: React.FC<DashboardPageProps> = ({ user, onProfileUpdate }) => {
  const { t } = useLanguage();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  
  const handleSave = (updatedUser: User) => {
    onProfileUpdate(updatedUser);
    setIsEditModalOpen(false);
  }

  return (
    <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl md:text-5xl font-orbitron font-extrabold text-white uppercase tracking-widest mb-8 text-center">
            {t('dashboardTitle')}
        </h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <div className="lg:col-span-3">
                <WelcomeWidget user={user} onEdit={() => setIsEditModalOpen(true)} />
            </div>
            <div className="lg:col-span-1 space-y-6">
                <StatsWidget user={user} />
                <UserDetailsWidget user={user} />
            </div>
            <div className="lg:col-span-2">
                <AchievementsWidget user={user} />
            </div>
        </div>

        {isEditModalOpen && (
            <EditProfileModal 
              user={user}
              onClose={() => setIsEditModalOpen(false)}
              onSave={handleSave}
            />
        )}
    </div>
  );
};

export default DashboardPage;