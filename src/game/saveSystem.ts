import { DEFAULT_ACCOUNT, DEFAULT_SETTINGS, SAVE_KEY, XP_LEVELS } from './constants';
import type { AccountState, RunState, SaveState, SettingsState } from './types';

export function levelForXp(xp: number) {
  let level = 1;
  for (let i = 0; i < XP_LEVELS.length; i += 1) {
    if (xp >= XP_LEVELS[i]) level = i + 1;
  }
  return Math.min(10, level);
}

export function loadSave(): SaveState {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return { account: DEFAULT_ACCOUNT, settings: DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw) as Partial<SaveState>;
    const account = { ...DEFAULT_ACCOUNT, ...parsed.account };
    account.level = levelForXp(account.xp);
    const currentRun = parsed.currentRun ? { ...parsed.currentRun, relics: parsed.currentRun.relics ?? [] } : undefined;
    const activeState = currentRun ? {
      currentScreen: parsed.currentScreen,
      currentCombat: parsed.currentCombat ? { ...parsed.currentCombat, floating: [] } : undefined,
      currentReward: parsed.currentReward,
      currentOffer: parsed.currentOffer,
      currentEvent: parsed.currentEvent,
    } : {};
    return { account, settings: { ...DEFAULT_SETTINGS, ...parsed.settings }, currentRun, ...activeState };
  } catch {
    return { account: DEFAULT_ACCOUNT, settings: DEFAULT_SETTINGS };
  }
}

export function saveGame(save: SaveState) {
  localStorage.setItem(SAVE_KEY, JSON.stringify(save));
}

export function clearSave() {
  localStorage.removeItem(SAVE_KEY);
}

export function updateAccount(account: AccountState, patch: Partial<AccountState>) {
  const next = { ...account, ...patch };
  next.level = levelForXp(next.xp);
  return next;
}

export function setRun(save: SaveState, currentRun?: RunState) {
  const next = { ...save, currentRun };
  saveGame(next);
  return next;
}

export function setSettings(save: SaveState, settings: SettingsState) {
  const next = { ...save, settings };
  saveGame(next);
  return next;
}
