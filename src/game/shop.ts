import type { Card, Potion, RunState } from './types';
import { uid } from './utils';

export function cardPrice(card: Card) {
  if (card.type === 'status') return 1;
  let price = card.rarity === 'mythic' ? 165 : card.rarity === 'rare' ? 112 : card.rarity === 'uncommon' ? 68 : 38;
  if (card.archetype === 'starter') price -= 8;
  if (card.type === 'power') price += 24;
  if (card.exhaust) price -= 4;
  if (card.retain) price += 8;
  if (card.cost === 0) price += 12;
  if (card.cost === 2) price -= 3;
  if (card.cost >= 3) price -= 8;

  for (const effect of card.effects) {
    if (effect.kind === 'damage') price += effect.amount * 1.15;
    if (effect.kind === 'block') price += effect.amount * 0.9;
    if (effect.kind === 'draw') price += effect.amount * 17;
    if (effect.kind === 'energy') price += effect.amount * 21;
    if (effect.kind === 'heal') price += effect.amount * 3.5;
    if (effect.kind === 'tempCard') price += effect.amount * 13;
    if (effect.kind === 'scaleDamage' || effect.kind === 'comboDamage') price += 22 + effect.amount * 2;
    if (effect.kind === 'status' && effect.status) {
      const statusValue = ['weak', 'vulnerable', 'frail'].includes(effect.status) ? 8
        : ['strength', 'guard', 'focus', 'thorn'].includes(effect.status) ? 12
          : 5;
      price += effect.amount * statusValue;
    }
  }

  return Math.max(25, Math.min(235, Math.round(price / 5) * 5));
}
export const potionPrice = (potion: Potion) => potion.price;

export function buyCard(run: RunState, card: Card) {
  const price = cardPrice(card);
  if (run.gold < price) return run;
  return { ...run, gold: run.gold - price, deck: [...run.deck, { uid: uid('deck'), cardId: card.id, upgraded: false }] };
}

export function buyPotion(run: RunState, potion: Potion) {
  if (run.gold < potion.price || run.potions.length >= run.potionSlots) return run;
  return { ...run, gold: run.gold - potion.price, potions: [...run.potions, potion] };
}
