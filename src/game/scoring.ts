import type { RunState } from './types';

export function calculateScore(run: RunState, victory: boolean) {
  const actScore = run.act * 180;
  const bossScore = run.defeatedBosses * 450;
  const combatScore = run.defeatedEnemies * 35 + run.defeatedElites * 130;
  const economyScore = Math.floor(run.goldEarned * 0.7);
  const upgradeScore = run.cardsUpgraded * 45;
  const healthScore = Math.max(0, run.hp) * 6;
  const deckEfficiency = Math.max(0, 34 - run.deck.length) * 12;
  return Math.floor(actScore + bossScore + combatScore + economyScore + upgradeScore + healthScore + deckEfficiency + (victory ? 1200 : 0));
}
