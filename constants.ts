
import { LevelData } from './types';
import { levelsData } from './levels/levelsData';

// Используем относительный путь ./levels/levelsData во избежание ошибок bare specifier
export const LEVELS: LevelData[] = levelsData as any[];

export const INITIAL_COINS = 50;
export const HINT_COST = 20;
