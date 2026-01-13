export interface Hero {
  id: number;
  name: string;
  joinDate: Date;
  power?: string;
  level: number;
  status: 'active' | 'inactive' | 'retired';
  team?: string;
  location: string;
  description?: string;
  avatar?: string;
  rating: number; // 1-5 stars
}

export interface HeroStats {
  totalHeroes: number;
  activeHeroes: number;
  averageLevel: number;
  averageRating: number;
}

export type SortField = 'name' | 'level' | 'rating' | 'joinDate';
export type SortDirection = 'asc' | 'desc';