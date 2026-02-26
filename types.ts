
export type ViewType = 'home' | 'f2p' | 'news' | 'stores' | 'minecraft' | 'multiverso' | 'game-detail' | 'news-detail';

export interface Game {
  id: number | string;
  title: string;
  category: string;
  // Added genre property to support free games data mapping
  genre?: string;
  platform: 'Steam' | 'Epic' | 'Ubisoft' | 'EA Play' | 'GOG' | 'Arlequim';
  image: string;
  description: string;
  difficulty: 'Fácil' | 'Médio' | 'Difícil';
  requirements: {
    cpu: string;
    ram: string;
    gpu: string;
  };
  playUrl?: string;
  storeUrl?: string;
  isMinecraft?: boolean;
  discipline?: string;
  level?: string;
  duration?: string;
  players?: string;
  downloadUrl?: string;
  pedagogicalGuide?: string;
  gallery?: string[];
  tags?: string[];
  // Added properties to resolve TypeScript errors regarding unknown properties in data/minecraft.ts and missing properties in features/minecraft/index.tsx
  author?: string;
  banner?: string;
  longDescription?: string;
}

export interface NewsItem {
  id: number;
  title: string;
  tag: string;
  image: string;
  summary: string;
  content: string;
  color: string;
  viewCount: number;
  date: string;
  externalUrl?: string;
}

export interface Store {
  id: string;
  name: string;
  icon: string;
  description: string;
  color: string;
}

export interface AIProvider {
  id: string;
  name: string;
  icon: string;
  url: string;
  color: string;
}

export interface MenuItem {
  id: ViewType;
  label: string;
  icon: any;
  color: string;
  glow: string;
}
