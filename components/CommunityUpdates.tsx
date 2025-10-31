
import React from 'react';
import type { UpdatePost } from '../types';
import { useLanguage } from '../context/LanguageContext';

const mockUpdates: UpdatePost[] = [
  {
    title: 'Summer Event & New Minigames!',
    excerpt: 'Get ready for a massive summer event starting next week! We are introducing three new minigames, exclusive seasonal rewards, and much more...',
    date: 'July 26, 2024',
    author: 'Admin',
  },
  {
    title: 'Patch v1.20.4 - Server Updates',
    excerpt: 'All Java servers have been updated to the latest version. This patch includes bug fixes, performance improvements, and new anti-cheat measures.',
    date: 'July 22, 2024',
    author: 'Dev Team',
  },
  {
    title: 'Community Build Contest Winners',
    excerpt: 'The winners for our "Medieval Fantasy" build contest have been chosen! A huge congratulations to the top 3 builders. Check out their amazing creations.',
    date: 'July 18, 2024',
    author: 'Moderator',
  },
];

const UpdateCard: React.FC<{ post: UpdatePost }> = ({ post }) => {
  const { t } = useLanguage();
  return (
    <div className="bg-brand-glass border border-white/10 rounded-xl shadow-lg backdrop-blur-md p-6 flex flex-col h-full transition-all duration-300 hover:border-brand-emerald/50 hover:-translate-y-1">
      <h3 className="text-lg font-bold font-orbitron text-white mb-2">{post.title}</h3>
      <div className="text-xs text-brand-light/60 mb-3">
        <span>{post.date}</span> &bull; By <span>{post.author}</span>
      </div>
      <p className="text-brand-light/90 text-sm flex-grow mb-4">{post.excerpt}</p>
      <button className="mt-auto text-brand-emerald font-semibold hover:underline self-start">
        {t('readMore')} &rarr;
      </button>
    </div>
  );
};

const CommunityUpdates: React.FC = () => {
  const { t } = useLanguage();
  return (
    <section className="my-16">
      <h2 className="text-3xl font-orbitron font-bold text-center mb-8">{t('updatesTitle')}</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {mockUpdates.map(post => (
          <UpdateCard key={post.title} post={post} />
        ))}
      </div>
    </section>
  );
};

export default CommunityUpdates;