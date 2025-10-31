import React from 'react';
import type { NewsArticle } from '../types';
import { useLanguage } from '../context/LanguageContext';

const mockNews: NewsArticle[] = [
  {
    title: 'Minecraft is coming to PlayStation 5!',
    excerpt: 'Get ready to explore, build, and survive in the world of Minecraft like never before! A new, native version of Minecraft is coming to PlayStation®5 – and it’s rolling out today!',
    date: 'September 04, 2024',
    author: 'Mojang Studios',
    image: 'https://www.minecraft.net/content/dam/games/minecraft/screenshots/Minecraft-PS5_1170x500.jpg.transform/minecraft-image-large/image.jpg',
    link: 'https://www.minecraft.net/en-us/article/minecraft-coming-playstation-5',
  },
  {
    title: 'The Tricky Trials Update Is Out Now!',
    excerpt: 'Take on new challenges in the trial chambers, explore new decorative blocks, get your hands on the mace, and battle the new hostile Breeze mob! The Tricky Trials Update is here!',
    date: 'June 13, 2024',
    author: 'Mojang Studios',
    image: 'https://www.minecraft.net/content/dam/games/minecraft/key-art/Tricky-Trials-Update-2_1170x500.jpg.transform/minecraft-image-large/image.jpg',
    link: 'https://www.minecraft.net/en-us/article/tricky-trials-update-out-now',
  },
  {
    title: 'Armadillo and Wolf Armor are Here!',
    excerpt: 'The armadillo has officially rolled into Minecraft! This passive mob drops scutes that you can use to craft wolf armor, giving your favorite canine companion some extra protection.',
    date: 'February 27, 2024',
    author: 'Mojang Studios',
    image: 'https://www.minecraft.net/content/dam/games/minecraft/screenshots/Minecraft-Java-Edition-Wolf-Armor_1170x500.jpg.transform/minecraft-image-large/image.jpg',
    link: 'https://www.minecraft.net/en-us/article/armadillo-wolf-armor-are-coming-minecraft',
  },
];

const NewsCard: React.FC<{ article: NewsArticle }> = ({ article }) => {
  const { t } = useLanguage();
  return (
    <div className="bg-brand-glass border border-white/10 rounded-xl shadow-lg backdrop-blur-md overflow-hidden flex flex-col transition-all duration-300 hover:border-brand-cyan/50 hover:-translate-y-2">
      <img src={article.image} alt={article.title} className="w-full h-48 object-cover" />
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold font-orbitron text-white mb-2">{article.title}</h3>
        <div className="text-xs text-brand-light/60 mb-3">
          <span>{article.date}</span> &bull; By <span>{article.author}</span>
        </div>
        <p className="text-brand-light/90 text-sm flex-grow mb-4">{article.excerpt}</p>
        <a href={article.link} target="_blank" rel="noopener noreferrer" className="mt-auto text-brand-cyan font-semibold hover:underline self-start no-underline">
          {t('readOnMinecraftNet')} &rarr;
        </a>
      </div>
    </div>
  );
};

const NewsPage: React.FC = () => {
  const { t } = useLanguage();
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-orbitron font-extrabold text-white uppercase tracking-widest mb-4">
          {t('newsTitle')}
        </h1>
        <p className="text-lg text-brand-light/80 max-w-2xl mx-auto mb-12">
          {t('newsSubtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mockNews.map(article => (
          <NewsCard key={article.title} article={article} />
        ))}
      </div>
    </div>
  );
};

export default NewsPage;