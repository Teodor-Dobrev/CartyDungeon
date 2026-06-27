import type { Card, CardEffect, Rarity } from './types';

const c = (
  id: string,
  name: string,
  cost: number,
  type: Card['type'],
  rarity: Rarity,
  target: Card['target'],
  description: string,
  upgradedDescription: string,
  effects: CardEffect[],
  upgradedEffects: CardEffect[],
  unlockLevel = 1,
  archetype = 'balanced',
  flags: Pick<Card, 'exhaust' | 'retain'> = {},
): Card => ({ id, name, cost, type, rarity, target, description, upgradedDescription, effects, upgradedEffects, unlockLevel, archetype, ...flags });

export const CARDS: Card[] = [
  c('static_noise', 'Static Noise', 0, 'status', 'common', 'none', 'Unplayable. Fades after combat.', 'Unplayable. Fades after combat.', [], [], 1, 'status'),
  c('strike', 'Field Cut', 1, 'attack', 'common', 'enemy', 'Deal 6 damage.', 'Deal 9 damage.', [{ kind: 'damage', amount: 6 }], [{ kind: 'damage', amount: 9 }], 1, 'starter'),
  c('guard', 'Raised Guard', 1, 'skill', 'common', 'self', 'Gain 5 block.', 'Gain 8 block.', [{ kind: 'block', amount: 5 }], [{ kind: 'block', amount: 8 }], 1, 'starter'),
  c('spark', 'Bright Spark', 0, 'utility', 'common', 'enemy', 'Deal 3 damage. Draw 1.', 'Deal 5 damage. Draw 1.', [{ kind: 'damage', amount: 3 }, { kind: 'draw', amount: 1 }], [{ kind: 'damage', amount: 5 }, { kind: 'draw', amount: 1 }], 1, 'combo'),
  c('quickstep', 'Quickstep', 0, 'skill', 'common', 'self', 'Gain 3 block. Combo +1.', 'Gain 5 block. Combo +1.', [{ kind: 'block', amount: 3 }], [{ kind: 'block', amount: 5 }], 1, 'combo'),
  c('venom_pin', 'Venom Pin', 1, 'attack', 'common', 'enemy', 'Deal 4 damage. Apply 3 poison.', 'Deal 6 damage. Apply 4 poison.', [{ kind: 'damage', amount: 4 }, { kind: 'status', status: 'poison', amount: 3 }], [{ kind: 'damage', amount: 6 }, { kind: 'status', status: 'poison', amount: 4 }], 1, 'status'),
  c('ember_mark', 'Ember Mark', 1, 'utility', 'common', 'enemy', 'Apply 4 burn.', 'Apply 6 burn.', [{ kind: 'status', status: 'burn', amount: 4 }], [{ kind: 'status', status: 'burn', amount: 6 }], 1, 'status'),
  c('deep_breath', 'Deep Breath', 1, 'skill', 'common', 'self', 'Gain 6 block. Draw 1.', 'Gain 8 block. Draw 1.', [{ kind: 'block', amount: 6 }, { kind: 'draw', amount: 1 }], [{ kind: 'block', amount: 8 }, { kind: 'draw', amount: 1 }], 1, 'defense'),
  c('rally', 'Rally Thread', 1, 'utility', 'common', 'self', 'Gain 1 energy. Draw 1. Exhaust.', 'Gain 1 energy. Draw 2. Exhaust.', [{ kind: 'energy', amount: 1 }, { kind: 'draw', amount: 1 }], [{ kind: 'energy', amount: 1 }, { kind: 'draw', amount: 2 }], 1, 'combo', { exhaust: true }),
  c('heavy_arc', 'Heavy Arc', 2, 'attack', 'common', 'enemy', 'Deal 14 damage.', 'Deal 18 damage.', [{ kind: 'damage', amount: 14 }], [{ kind: 'damage', amount: 18 }], 1, 'attack'),
  c('brace', 'Stone Brace', 2, 'skill', 'common', 'self', 'Gain 13 block.', 'Gain 17 block.', [{ kind: 'block', amount: 13 }], [{ kind: 'block', amount: 17 }], 1, 'defense'),
  c('needle_rain', 'Needle Rain', 1, 'attack', 'uncommon', 'enemy', 'Deal 3 damage three times.', 'Deal 4 damage three times.', [{ kind: 'damage', amount: 3 }, { kind: 'damage', amount: 3 }, { kind: 'damage', amount: 3 }], [{ kind: 'damage', amount: 4 }, { kind: 'damage', amount: 4 }, { kind: 'damage', amount: 4 }], 2, 'attack'),
  c('glass_feint', 'Glass Feint', 1, 'attack', 'uncommon', 'enemy', 'Deal 8 damage. Apply 2 vulnerable.', 'Deal 10 damage. Apply 3 vulnerable.', [{ kind: 'damage', amount: 8 }, { kind: 'status', status: 'vulnerable', amount: 2 }], [{ kind: 'damage', amount: 10 }, { kind: 'status', status: 'vulnerable', amount: 3 }], 2, 'attack'),
  c('hush', 'Hush Sign', 1, 'utility', 'uncommon', 'enemy', 'Apply 3 weak and 2 bleed.', 'Apply 4 weak and 3 bleed.', [{ kind: 'status', status: 'weak', amount: 3 }, { kind: 'status', status: 'bleed', amount: 2 }], [{ kind: 'status', status: 'weak', amount: 4 }, { kind: 'status', status: 'bleed', amount: 3 }], 2, 'status'),
  c('iron_waltz', 'Iron Waltz', 2, 'attack', 'uncommon', 'enemy', 'Deal damage equal to your block.', 'Deal damage equal to your block + 6.', [{ kind: 'scaleDamage', amount: 0 }], [{ kind: 'scaleDamage', amount: 6 }], 3, 'defense'),
  c('lantern', 'Lantern Draw', 1, 'utility', 'uncommon', 'self', 'Draw 3. Exhaust.', 'Draw 4. Exhaust.', [{ kind: 'draw', amount: 3 }], [{ kind: 'draw', amount: 4 }], 3, 'combo', { exhaust: true }),
  c('redouble', 'Redouble', 1, 'attack', 'rare', 'enemy', 'Deal 5 plus 3 per combo.', 'Deal 7 plus 4 per combo.', [{ kind: 'comboDamage', amount: 3 }, { kind: 'damage', amount: 5 }], [{ kind: 'comboDamage', amount: 4 }, { kind: 'damage', amount: 7 }], 4, 'combo'),
  c('mend', 'Quiet Mend', 1, 'utility', 'rare', 'self', 'Heal 6. Exhaust.', 'Heal 9. Exhaust.', [{ kind: 'heal', amount: 6 }], [{ kind: 'heal', amount: 9 }], 4, 'defense', { exhaust: true }),
  c('starfall', 'Starfall Thread', 3, 'attack', 'rare', 'enemy', 'Deal 28 damage. Apply 5 burn.', 'Deal 36 damage. Apply 7 burn.', [{ kind: 'damage', amount: 28 }, { kind: 'status', status: 'burn', amount: 5 }], [{ kind: 'damage', amount: 36 }, { kind: 'status', status: 'burn', amount: 7 }], 5, 'attack'),
  c('alchemy', 'Pocket Alchemy', 1, 'utility', 'rare', 'self', 'Create a Bright Spark. Draw 1.', 'Create two Bright Sparks. Draw 1.', [{ kind: 'tempCard', cardId: 'spark', amount: 1 }, { kind: 'draw', amount: 1 }], [{ kind: 'tempCard', cardId: 'spark', amount: 2 }, { kind: 'draw', amount: 1 }], 5, 'combo'),
  c('clean_cut', 'Clean Cut', 0, 'attack', 'rare', 'enemy', 'Deal 7 damage. Exhaust.', 'Deal 11 damage. Exhaust.', [{ kind: 'damage', amount: 7 }], [{ kind: 'damage', amount: 11 }], 5, 'attack', { exhaust: true }),
  c('mythic_gate', 'Mythic Gate', 2, 'utility', 'mythic', 'self', 'Gain 2 energy. Draw 2. Exhaust.', 'Gain 3 energy. Draw 2. Exhaust.', [{ kind: 'energy', amount: 2 }, { kind: 'draw', amount: 2 }], [{ kind: 'energy', amount: 3 }, { kind: 'draw', amount: 2 }], 8, 'combo', { exhaust: true }),
  c('crown_split', 'Crown Split', 2, 'attack', 'mythic', 'enemy', 'Deal 18 damage. Apply 5 vulnerable.', 'Deal 24 damage. Apply 6 vulnerable.', [{ kind: 'damage', amount: 18 }, { kind: 'status', status: 'vulnerable', amount: 5 }], [{ kind: 'damage', amount: 24 }, { kind: 'status', status: 'vulnerable', amount: 6 }], 9, 'attack'),

  ...[
    ['battle_rhythm', 'Battle Rhythm', 'Whenever you play 3 cards in a turn, gain 1 strength.', 'power_combo'],
    ['barkskin_oath', 'Barkskin Oath', 'Start each turn with 3 extra block.', 'power_guard'],
    ['ember_engine', 'Ember Engine', 'Your burn applications are 2 stronger.', 'power_burn'],
    ['venom_ledger', 'Venom Ledger', 'Your poison applications are 2 stronger.', 'power_poison'],
    ['mirror_training', 'Mirror Training', 'The first attack each turn deals 4 extra damage.', 'power_first'],
    ['quiet_furnace', 'Quiet Furnace', 'At end of turn, gain 1 strength if you have block.', 'power_block_strength'],
    ['drawn_constellation', 'Drawn Constellation', 'Draw 1 extra card each turn.', 'power_draw'],
    ['field_medic', 'Field Medic', 'At combat end, recover 4 HP.', 'power_after_heal'],
    ['thistle_mail', 'Thistle Mail', 'Attackers take 3 thorn damage.', 'power_thorn'],
    ['focused_pulse', 'Focused Pulse', 'Gain 1 focus. Status damage improves with focus.', 'power_focus'],
    ['ashen_script', 'Ashen Script', 'After playing a power, draw 1.', 'power_power_draw'],
    ['anchor_stance', 'Anchor Stance', 'Your block cards grant 2 more block.', 'power_block_plus'],
    ['bleeding_edge', 'Bleeding Edge', 'Your attacks apply 1 bleed.', 'power_bleed'],
    ['sealed_battery', 'Sealed Battery', 'Gain 1 energy at the start of every third turn.', 'power_battery'],
    ['glass_nerve', 'Glass Nerve', 'When below half HP, attacks deal 5 more damage.', 'power_low'],
    ['saffron_banner', 'Saffron Banner', 'Card rewards contain one extra option after combat.', 'power_reward'],
    ['ritual_maths', 'Ritual Maths', 'Every fifth card played deals 10 damage.', 'power_fifth'],
    ['soft_landing', 'Soft Landing', 'The first time you would take damage each turn, reduce it by 3.', 'power_reduce'],
    ['open_channel', 'Open Channel', 'Utility cards cost 1 less this combat.', 'power_utility'],
    ['crown_memory', 'Crown Memory', 'Retain one random card at end of turn.', 'power_retain'],
  ].map(([id, name, description, archetype], index) =>
    c(id, name, index % 5 === 0 ? 2 : 1, 'power', index > 16 ? 'mythic' : index > 10 ? 'rare' : 'uncommon', 'self', description, `${description} Counts twice when sharpened.`, [{ kind: 'status', status: 'focus', amount: 0 }], [{ kind: 'status', status: 'focus', amount: 0 }], Math.min(10, 1 + Math.floor(index / 2)), archetype),
  ),

  ...[
    ['Slash of Fern', 1, 7, 'attack'],
    ['Lantern Jab', 1, 8, 'attack'],
    ['Low Orbit', 2, 16, 'attack'],
    ['Spiral Thorn', 1, 5, 'attack_poison'],
    ['Coal Flick', 1, 5, 'attack_burn'],
    ['Vault Plate', 1, 7, 'block'],
    ['Cairn Wall', 2, 15, 'block'],
    ['Palm Reading', 1, 0, 'draw'],
    ['Silver Nerve', 0, 2, 'energy'],
    ['Wound Thread', 1, 5, 'bleed'],
    ['Frail Hex', 1, 0, 'frail'],
    ['Keen Angle', 1, 9, 'vulnerable'],
    ['Dusklace', 0, 4, 'attack'],
    ['Resin Shell', 1, 9, 'block'],
    ['Charcoal Bloom', 2, 9, 'attack_burn'],
    ['Nettle Sum', 2, 12, 'attack_poison'],
    ['Tide of Hands', 2, 0, 'draw'],
    ['Last Lamp', 3, 34, 'attack'],
  ].map(([name, cost, amount, mode], i) => {
    const id = String(name).toLowerCase().replaceAll(' ', '_');
    const rarity: Rarity = i > 14 ? 'rare' : i > 7 ? 'uncommon' : 'common';
    const unlock = Math.min(10, 1 + Math.floor(i / 2));
    const effects: CardEffect[] =
      mode === 'block' ? [{ kind: 'block', amount: Number(amount) }]
      : mode === 'draw' ? [{ kind: 'draw', amount: i > 15 ? 4 : 2 }]
      : mode === 'energy' ? [{ kind: 'energy', amount: 1 }, { kind: 'draw', amount: 1 }]
      : mode === 'attack_poison' ? [{ kind: 'damage', amount: Number(amount) }, { kind: 'status', status: 'poison', amount: 3 + (i % 3) }]
      : mode === 'attack_burn' ? [{ kind: 'damage', amount: Number(amount) }, { kind: 'status', status: 'burn', amount: 3 + (i % 3) }]
      : mode === 'bleed' ? [{ kind: 'damage', amount: Number(amount) }, { kind: 'status', status: 'bleed', amount: 3 }]
      : mode === 'frail' ? [{ kind: 'status', status: 'frail', amount: 3 }, { kind: 'block', amount: 5 }]
      : mode === 'vulnerable' ? [{ kind: 'damage', amount: Number(amount) }, { kind: 'status', status: 'vulnerable', amount: 2 }]
      : [{ kind: 'damage', amount: Number(amount) }];
    const upgraded = effects.map((e) => ({ ...e, amount: e.amount + (e.kind === 'draw' || e.kind === 'energy' ? 0 : 3) }));
    return c(id, String(name), Number(cost), mode === 'block' ? 'skill' : mode === 'draw' || mode === 'energy' || mode === 'frail' ? 'utility' : 'attack', rarity, mode === 'block' || mode === 'draw' || mode === 'energy' ? 'self' : 'enemy', describe(effects), describe(upgraded), effects, upgraded, unlock, String(mode));
  }),
];

export const STARTER_DECK = ['strike', 'strike', 'strike', 'strike', 'guard', 'guard', 'guard', 'spark', 'venom_pin', 'deep_breath'];

export const getCard = (id: string) => {
  const card = CARDS.find((item) => item.id === id);
  if (!card) throw new Error(`Unknown card: ${id}`);
  return card;
};

export function describe(effects: CardEffect[]) {
  return effects
    .map((e) => {
      if (e.kind === 'damage') return `Deal ${e.amount} damage`;
      if (e.kind === 'block') return `Gain ${e.amount} block`;
      if (e.kind === 'draw') return `Draw ${e.amount}`;
      if (e.kind === 'energy') return `Gain ${e.amount} energy`;
      if (e.kind === 'heal') return `Heal ${e.amount}`;
      if (e.kind === 'status') return `Apply ${e.amount} ${e.status}`;
      if (e.kind === 'tempCard') return `Create ${e.amount} temporary card`;
      if (e.kind === 'scaleDamage') return `Deal damage equal to block + ${e.amount}`;
      if (e.kind === 'comboDamage') return `Deal ${e.amount} per combo`;
      return e.kind;
    })
    .join('. ') + '.';
}
