import { CARDS } from './cards';
import { POTIONS } from './potions';
import { relicChoices } from './relics';
import type { AccountState, Card, Rarity, RewardBundle } from './types';
import type { RunState } from './types';
import { choice, shuffle } from './utils';

export function availableCards(level: number) {
  return CARDS.filter((card) => card.unlockLevel <= level && card.type !== 'status');
}

export function availablePotions(level: number) {
  return POTIONS.filter((potion) => potion.unlockLevel <= level);
}

function rarityRoll(rareBoost = false): Rarity {
  const roll = Math.random();
  if (rareBoost && roll > 0.72) return 'mythic';
  if (roll > (rareBoost ? 0.52 : 0.82)) return 'rare';
  if (roll > 0.48) return 'uncommon';
  return 'common';
}

export function cardReward(account: AccountState, count = 3, rareBoost = false): Card[] {
  const pool = availableCards(account.level);
  const picks: Card[] = [];
  while (picks.length < count) {
    const rarity = rarityRoll(rareBoost);
    const candidates = pool.filter((card) => card.rarity === rarity && !picks.some((p) => p.id === card.id));
    picks.push(choice(candidates.length ? candidates : pool));
  }
  return picks;
}

export function battleReward(account: AccountState, run?: RunState, relicTier?: 'normal' | 'boss', rareBoost = false): RewardBundle {
  const potionPool = availablePotions(account.level);
  return {
    cards: cardReward(account, rareBoost ? 4 : 3, rareBoost),
    gold: Math.floor(18 + Math.random() * 22 + (rareBoost ? 25 : 0)),
    potion: Math.random() < (rareBoost ? 0.55 : 0.28) ? choice(potionPool) : undefined,
    relics: run && relicTier ? relicChoices(run, relicTier) : undefined,
    rare: rareBoost,
  };
}

export function treasureReward(account: AccountState, run?: RunState): RewardBundle {
  return {
    cards: cardReward(account, 3, true),
    gold: Math.floor(55 + Math.random() * 45),
    potion: choice(availablePotions(account.level)),
    relics: run ? relicChoices(run, 'normal') : undefined,
    rare: true,
  };
}

export function shopOffer(account: AccountState) {
  return {
    cards: shuffle(cardReward(account, 7, true)),
    potions: shuffle(availablePotions(account.level)).slice(0, 4),
    removeCost: 50,
    upgradeCost: 75,
  };
}
