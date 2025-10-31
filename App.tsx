import React, { useState } from 'react';
import type { User } from './types';
import Header from './components/Header';
import HomePage from './components/HomePage';
import DashboardPage from './components/ProfilePage';
import DownloadsPage from './components/DownloadsPage';
import NewsPage from './components/NewsPage';
import ModsPage from './components/ModsPage';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';
import PlatformSelectModal from './components/PlatformSelectModal';
import LoginPage from './components/LoginPage';
import ServerList from './components/ServerList';
import Breadcrumbs from './components/Breadcrumbs';
import GlassCurve from './components/GlassCurve';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState('Home');
  const [pageKey, setPageKey] = useState('home-init');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isPlatformModalOpen, setIsPlatformModalOpen] = useState(false);
  const [tempUser, setTempUser] = useState<Omit<User, 'platform'> | null>(null);

  const navigate = (page: string) => {
    setPageKey(`${page.toLowerCase()}-${Date.now()}`);
    setCurrentPage(page);
  };

  const handleGoogleLogin = () => {
    setIsLoginModalOpen(true);
  };
  
  const handleGuestLogin = () => {
    const randomId = Math.floor(1000 + Math.random() * 9000);
    const guestUser = {
      name: `Guest#${randomId}`,
      email: `guest_${randomId}@yarmka.gg`,
      avatar: `https://picsum.photos/seed/${randomId}/100/100`,
      minecraftUsername: `Guest#${randomId}`,
      rank: 'Wanderer',
      achievements: [],
      playtime: '0h',
      favoriteGameMode: 'Survival',
      discordUsername: `guest${randomId}`,
      country: 'Earth',
      bio: 'Just exploring the world of Yarmka!',
    };
    setTempUser(guestUser);
    setIsPlatformModalOpen(true);
  };

  const handleLoginSuccess = () => {
    const baseUser = {
      name: 'Alex',
      email: 'alex@example.com',
      avatar: 'https://picsum.photos/seed/alex/100/100',
      minecraftUsername: 'SteveTheMiner',
      rank: 'Diamond Veteran',
      achievements: ['The End?', 'Adventuring Time', 'Monster Hunter', 'We Need to Go Deeper'],
      playtime: '1,240h',
      favoriteGameMode: 'SkyWars',
      discordUsername: 'SteveTheMiner#1234',
      country: 'USA',
      bio: 'Veteran player since Alpha. Love building castles and exploring caves. Looking for a team for the next big build!',
    };
    setTempUser(baseUser);
    setIsLoginModalOpen(false);
    setIsPlatformModalOpen(true);
  };

  const handlePlatformSelect = (platform: 'PC' | 'Mobile') => {
    if (tempUser) {
      setUser({ ...tempUser, platform });
      setTempUser(null);
      setIsPlatformModalOpen(false);
      navigate('Dashboard');
    }
  };
  
  const handleProfileUpdate = (updatedUser: User) => {
    setUser(updatedUser);
  };

  const logout = () => {
    setUser(null);
    navigate('Home');
  };

  const renderPage = () => {
    if (!user) return null;
    switch (currentPage) {
      case 'Dashboard':
        return <DashboardPage user={user} onProfileUpdate={handleProfileUpdate} />;
      case 'Downloads':
        return <DownloadsPage />;
      case 'News':
        return <NewsPage />;
      case 'Mods':
        return <ModsPage />;
      case 'Servers':
        return <ServerList user={user} />;
      case 'Community': // Falls through to Home
      case 'Home':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="relative min-h-screen font-sans bg-brand-dark text-brand-light overflow-x-hidden">
      <div 
        className="absolute top-0 left-0 w-full h-full bg-cover bg-center bg-fixed z-0" 
        style={{ backgroundImage: `url('https://picsum.photos/seed/minecraft/1920/1080')` }}
      >
        <div className="absolute top-0 left-0 w-full h-full bg-black/60 backdrop-blur-sm"></div>
      </div>

      <GlassCurve position="top" />
      
      {user ? (
        <div className="relative z-20 flex flex-col min-h-screen">
          <Header user={user} onLogout={logout} navigate={navigate} currentPage={currentPage} />
          <main className="flex-grow">
            <Breadcrumbs currentPage={currentPage} navigate={navigate} />
            <div key={pageKey} className="animate-page-transition">
              {renderPage()}
            </div>
          </main>
          <Footer />
        </div>
      ) : (
        <LoginPage onGoogleLogin={handleGoogleLogin} onGuestLogin={handleGuestLogin} />
      )}
      
      {isLoginModalOpen && (
        <LoginModal 
          onClose={() => setIsLoginModalOpen(false)} 
          onLoginSuccess={handleLoginSuccess} 
        />
      )}
      {isPlatformModalOpen && (
        <PlatformSelectModal onSelect={handlePlatformSelect} />
      )}
       <GlassCurve position="bottom" />
       <style>{`
        @keyframes page-transition {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-page-transition {
          animation: page-transition 0.5s ease-out forwards;
        }
       `}</style>
    </div>
  );
};

export default App;