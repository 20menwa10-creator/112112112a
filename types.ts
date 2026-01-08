
export type Language = 'en' | 'ar';

export enum GameType {
  COUNTING = 'COUNTING',
  ADDITION = 'ADDITION',
  SUBTRACTION = 'SUBTRACTION',
  COMPARISON = 'COMPARISON',
  SHAPES = 'SHAPES'
}

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  stars: number;
  unlockedLevels: string[];
  completedActivities: number;
}

export interface ProgressData {
  userId: string;
  date: string;
  score: number;
  gameType: GameType;
  difficulty: number;
}

export interface LevelConfig {
  id: string;
  title: Record<Language, string>;
  type: GameType;
  icon: string;
  color: string;
  description: Record<Language, string>;
}
