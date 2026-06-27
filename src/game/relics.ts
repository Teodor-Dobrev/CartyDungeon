import type { Relic, RunState } from './types';
import { shuffle } from './utils';

export const RELICS: Relic[] = [
  { id: 'war_salt', name: 'War Salt', tier: 'normal', icon: 'sword', description: 'Start each combat with 1 strength.' },
  { id: 'guard_clasp', name: 'Guard Clasp', tier: 'normal', icon: 'shield', description: 'Your block cards grant 2 additional block.' },
  { id: 'venom_censer', name: 'Venom Censer', tier: 'normal', icon: 'leaf', description: 'Your poison applications are 2 stronger.' },
  { id: 'ember_lens', name: 'Ember Lens', tier: 'normal', icon: 'flame', description: 'Your burn applications are 2 stronger.' },
  { id: 'turnwheel_prism', name: 'Turnwheel Prism', tier: 'normal', icon: 'star', description: 'Draw 2 extra cards on the first turn of each combat.' },
  { id: 'living_bulwark', name: 'Living Bulwark', tier: 'normal', icon: 'wall', description: 'Gain 4 block at the start of each turn.' },
  { id: 'combo_metronome', name: 'Combo Metronome', tier: 'normal', icon: 'drum', description: 'Every third card you play each turn gives 1 energy.' },
  { id: 'ashen_kindling', name: 'Ashen Kindling', tier: 'normal', icon: 'spark', description: 'The first attack each combat applies 3 burn.' },
  { id: 'thorn_seed', name: 'Thorn Seed', tier: 'normal', icon: 'thorn', description: 'Start each combat with 2 thorns.' },
  { id: 'mirror_button', name: 'Mirror Button', tier: 'normal', icon: 'mirror', description: 'The first attack each turn deals 3 additional damage.' },
  { id: 'pocket_spring', name: 'Pocket Spring', tier: 'normal', icon: 'vial', description: 'Gain 1 potion slot immediately.' },
  { id: 'field_stitch', name: 'Field Stitch', tier: 'normal', icon: 'cross', description: 'After each combat, recover 3 HP.' },
  { id: 'ink_pulley', name: 'Ink Pulley', tier: 'normal', icon: 'card', description: 'Whenever you play your first utility card each turn, draw 1.' },
  { id: 'bright_grit', name: 'Bright Grit', tier: 'normal', icon: 'gem', description: 'Start each combat with 6 block.' },
  { id: 'red_thread_spool', name: 'Red Thread Spool', tier: 'normal', icon: 'thread', description: 'Bleed applications are 2 stronger.' },
  { id: 'soft_gear', name: 'Soft Gear', tier: 'normal', icon: 'gear', description: 'Reduce the first damage you take each turn by 2.' },

  { id: 'solar_heart', name: 'Solar Heart', tier: 'boss', icon: 'sun', description: 'Gain 1 additional energy every turn.' },
  { id: 'crown_codex', name: 'Crown Codex', tier: 'boss', icon: 'book', description: 'At combat start, automatically activate the first two power cards in your deck.' },
  { id: 'turnkey_codex', name: 'Turnkey Codex', tier: 'boss', icon: 'key', description: 'At the start of each turn, automatically activate one inactive power from your deck. If none remain, draw 1.' },
  { id: 'giant_locket', name: 'Giant Locket', tier: 'boss', icon: 'heart', description: 'Gain 18 max HP immediately and start each combat with 1 strength.' },
  { id: 'saffron_engine', name: 'Saffron Engine', tier: 'boss', icon: 'banner', description: 'Draw 1 additional card every turn and card rewards contain 1 extra option.' },
  { id: 'deep_battery', name: 'Deep Battery', tier: 'boss', icon: 'battery', description: 'Start each combat with 2 energy and 2 strength, but only on turn one.' },
  { id: 'opal_aegis', name: 'Opal Aegis', tier: 'boss', icon: 'aegis', description: 'Gain 9 block at the start of every turn.' },
  { id: 'mythic_seed', name: 'Mythic Seed', tier: 'boss', icon: 'seed', description: 'Poison, burn, and bleed applications are 2 stronger. Gain 6 max HP immediately.' },
];

export function relicChoices(run: RunState, tier: Relic['tier'], count = 3) {
  const owned = new Set((run.relics ?? []).map((relic) => relic.id));
  const pool = RELICS.filter((relic) => relic.tier === tier && !owned.has(relic.id));
  return shuffle(pool).slice(0, Math.min(count, pool.length));
}

export function applyRelicPickup(run: RunState, relic: Relic): RunState {
  const relics = [...(run.relics ?? []), relic];
  if (relic.id === 'pocket_spring') return { ...run, relics, potionSlots: run.potionSlots + 1 };
  if (relic.id === 'giant_locket') return { ...run, relics, maxHp: run.maxHp + 18, hp: run.hp + 18 };
  if (relic.id === 'mythic_seed') return { ...run, relics, maxHp: run.maxHp + 6, hp: run.hp + 6 };
  return { ...run, relics };
}

export function hasRelic(relics: Relic[] | undefined, id: string) {
  return Boolean(relics?.some((relic) => relic.id === id));
}
