import type { Potion } from './types';

export const POTIONS: Potion[] = [
  { id: 'heal_draught', name: 'Mossglass Draught', rarity: 'common', description: 'Heal 12 HP.', unlockLevel: 1, target: 'self', price: 45, effects: [{ kind: 'heal', amount: 12 }] },
  { id: 'fire_vial', name: 'Cinder Vial', rarity: 'common', description: 'Deal 18 damage.', unlockLevel: 1, target: 'enemy', price: 45, effects: [{ kind: 'damage', amount: 18 }] },
  { id: 'guard_tonic', name: 'Slate Tonic', rarity: 'common', description: 'Gain 18 block.', unlockLevel: 1, target: 'self', price: 40, effects: [{ kind: 'block', amount: 18 }] },
  { id: 'spark_bottle', name: 'Spark Bottle', rarity: 'common', description: 'Gain 2 energy.', unlockLevel: 2, target: 'self', price: 50, effects: [{ kind: 'energy', amount: 2 }] },
  { id: 'ink_drop', name: 'Ink Drop', rarity: 'common', description: 'Draw 3 cards.', unlockLevel: 2, target: 'self', price: 45, effects: [{ kind: 'draw', amount: 3 }] },
  { id: 'cleanse_salt', name: 'Cleanse Salt', rarity: 'uncommon', description: 'Cleanse weak, frail, poison, burn, and bleed.', unlockLevel: 3, target: 'self', price: 55, effects: [{ kind: 'cleanse', amount: 1 }] },
  { id: 'venom_ampoule', name: 'Venom Ampoule', rarity: 'uncommon', description: 'Apply 10 poison.', unlockLevel: 3, target: 'enemy', price: 55, effects: [{ kind: 'status', status: 'poison', amount: 10 }] },
  { id: 'ash_ampoule', name: 'Ash Ampoule', rarity: 'uncommon', description: 'Apply 10 burn.', unlockLevel: 4, target: 'enemy', price: 55, effects: [{ kind: 'status', status: 'burn', amount: 10 }] },
  { id: 'scarlet_oil', name: 'Scarlet Oil', rarity: 'uncommon', description: 'Gain 3 strength.', unlockLevel: 4, target: 'self', price: 65, effects: [{ kind: 'status', status: 'strength', amount: 3 }] },
  { id: 'panic_shell', name: 'Panic Shell', rarity: 'rare', description: 'Gain 30 block.', unlockLevel: 5, target: 'self', price: 70, effects: [{ kind: 'block', amount: 30 }] },
  { id: 'golden_seed', name: 'Golden Seed', rarity: 'rare', description: 'Gain 45 gold.', unlockLevel: 5, target: 'self', price: 60, effects: [{ kind: 'gainGold', amount: 45 }] },
  { id: 'mirror_sip', name: 'Mirror Sip', rarity: 'rare', description: 'Draw 2 and gain 1 energy.', unlockLevel: 6, target: 'self', price: 70, effects: [{ kind: 'draw', amount: 2 }, { kind: 'energy', amount: 1 }] },
  { id: 'thorn_wine', name: 'Thorn Wine', rarity: 'rare', description: 'Gain 5 thorns.', unlockLevel: 7, target: 'self', price: 75, effects: [{ kind: 'status', status: 'thorn', amount: 5 }] },
  { id: 'jar_rain', name: 'Jar Rain', rarity: 'rare', description: 'Fill all empty potion slots with random non-refill potions.', unlockLevel: 7, target: 'self', price: 85, effects: [] },
  { id: 'phoenix_brine', name: 'Phoenix Brine', rarity: 'mythic', description: 'Heal 24 and gain 2 strength.', unlockLevel: 8, target: 'self', price: 95, effects: [{ kind: 'heal', amount: 24 }, { kind: 'status', status: 'strength', amount: 2 }] },
  { id: 'void_stop', name: 'Void Stopper', rarity: 'mythic', description: 'Apply 5 weak and 5 vulnerable.', unlockLevel: 9, target: 'enemy', price: 95, effects: [{ kind: 'status', status: 'weak', amount: 5 }, { kind: 'status', status: 'vulnerable', amount: 5 }] },
  { id: 'royal_jar_rain', name: 'Royal Jar Rain', rarity: 'mythic', description: 'Fill all empty potion slots with random rare or mythic non-refill potions.', unlockLevel: 10, target: 'self', price: 120, effects: [] },
];
