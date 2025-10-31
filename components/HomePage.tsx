
import React from 'react';
import HeroSection from './HeroSection';
import CommunityUpdates from './CommunityUpdates';

const HomePage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <HeroSection />
      <CommunityUpdates />
    </div>
  );
};

export default HomePage;