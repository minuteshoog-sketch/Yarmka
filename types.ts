
export interface User {
  name: string;
  email: string;
  avatar: string;
  minecraftUsername: string;
  rank: string;
  achievements: string[];
  platform?: 'PC' | 'Mobile';
  playtime?: string;
  favoriteGameMode?: string;
  discordUsername?: string;
  country?: string;
  bio?: string;
}

export enum ServerType {
  Java = 'Java',
  Bedrock = 'Bedrock',
}

export interface Server {
  name: string;
  type: ServerType;
  ip: string;
  playerCount: number;
  maxPlayers: number;
  status: 'Online' | 'Offline';
  description: string;
  premium: boolean;
}

export interface UpdatePost {
  title: string;
  excerpt: string;
  date: string;
  author: string;
}

export interface NewsArticle {
  title: string;
  excerpt: string;
  date: string;
  author: string;
  image: string;
  link: string;
}