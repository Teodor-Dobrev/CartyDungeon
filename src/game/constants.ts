import type { AccountState, SettingsState } from './types';

export const ACTS = [
  { act: 1, theme: 'Overgrown Ruins', colors: ['#14351f', '#54c07a'] },
  { act: 2, theme: 'Ember Foundry', colors: ['#3b1712', '#ff8a42'] },
  { act: 3, theme: 'Astral Citadel', colors: ['#17143b', '#7bb8ff'] },
  { act: 4, theme: 'Hollow Crown', colors: ['#22122e', '#e5cf73'] },
];

export const MAX_HAND_SIZE = 10;
export const MAX_GENERATED_PER_TURN = 6;
export const SAVE_KEY = 'carty-dungeon-save-v1';

export const DEFAULT_ACCOUNT: AccountState = {
  xp: 0,
  level: 1,
  bestScore: 0,
  totalRuns: 0,
  totalVictories: 0,
  unlocked: [],
};

export const DEFAULT_SETTINGS: SettingsState = {
  animationSpeed: 1,
  reducedMotion: false,
  sound: false,
};

export const XP_LEVELS = [0, 120, 280, 520, 860, 1320, 1920, 2680, 3620, 4760, 6120];
