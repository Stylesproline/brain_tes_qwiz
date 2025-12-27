
export type LevelStatus = 'playing' | 'success' | 'failed';

export interface LevelData {
  id: number;
  title: string;
  hint: string;
  solution: string;
}

export interface GameState {
  currentLevel: number;
  coins: number;
  status: LevelStatus;
}
