import type { EventOption, GameEvent } from './types';

const rawEvents: [string, string, string, [string, string, EventOption['action'], number][]][] = [
  ['quiet_well', 'Quiet Well', 'A stone well hums under leaves.', [['Drink', 'Heal 14 HP', 'heal', 14], ['Drop a coin', 'Gain 60 gold later, lose 8 HP now', 'gold', 60]]],
  ['iron_oracle', 'Iron Oracle', 'A mask asks for a true scar.', [['Answer', 'Upgrade a random card', 'upgrade', 1], ['Refuse', 'Gain 25 gold', 'gold', 25]]],
  ['amber_market', 'Amber Market', 'A tiny stall fits inside a jar.', [['Trade', 'Gain a potion', 'potion', 1], ['Haggle', 'Gain 40 gold', 'gold', 40]]],
  ['root_surgery', 'Root Surgery', 'Kind vines offer sharp help.', [['Prune', 'Remove a card, lose 6 HP', 'remove', 6], ['Rest', 'Heal 10 HP', 'heal', 10]]],
  ['fallen_banner', 'Fallen Banner', 'A banner points toward an old victory.', [['Raise it', 'Gain 5 max HP', 'maxhp', 5], ['Cut cloth', 'Gain a card', 'card', 1]]],
  ['singing_lock', 'Singing Lock', 'The lock opens for rhythm.', [['Keep time', 'Draw a rare card reward', 'card', 2], ['Break it', 'Take 10 damage, gain 75 gold', 'gold', 75]]],
  ['ash_spring', 'Ash Spring', 'Warm water carries sparks.', [['Bathe', 'Heal 18 HP', 'heal', 18], ['Bottle', 'Gain a potion', 'potion', 1]]],
  ['ledger_ghost', 'Ledger Ghost', 'It offers to erase one mistake.', [['Erase', 'Remove a card', 'remove', 0], ['Audit', 'Gain 45 gold', 'gold', 45]]],
  ['moon_stairs', 'Moon Stairs', 'Steps appear only while watched.', [['Climb', 'Upgrade a card', 'upgrade', 1], ['Wait', 'Heal 8 and gain 20 gold', 'heal', 8]]],
  ['velvet_door', 'Velvet Door', 'A door opens into a better version of a room.', [['Enter', 'Gain a card', 'card', 1], ['Mark it', 'Gain 4 max HP', 'maxhp', 4]]],
  ['cinder_child', 'Cinder Child', 'A small flame asks to see the sky.', [['Help', 'Gain a burn card reward', 'card', 1], ['Warm hands', 'Heal 12 HP', 'heal', 12]]],
  ['brass_rain', 'Brass Rain', 'Coins fall upward from a cracked pipe.', [['Catch', 'Gain 55 gold', 'gold', 55], ['Shield', 'Gain a potion', 'potion', 1]]],
  ['empty_chapel', 'Empty Chapel', 'The altar accepts burdens.', [['Confess', 'Remove a card', 'remove', 0], ['Pray', 'Gain 6 max HP', 'maxhp', 6]]],
  ['star_nest', 'Star Nest', 'Bright eggs tremble in a cold nest.', [['Take one', 'Gain a rare card', 'card', 2], ['Leave them', 'Heal 16 HP', 'heal', 16]]],
  ['glass_minute', 'Glass Minute', 'Time holds still and cuts your thumb.', [['Study', 'Upgrade a random card, lose 5 HP', 'upgrade', 1], ['Sell shard', 'Gain 35 gold', 'gold', 35]]],
  ['hollow_tailor', 'Hollow Tailor', 'A tailor measures your shadow.', [['Refit', 'Gain 8 max HP', 'maxhp', 8], ['Pocket thread', 'Gain a potion', 'potion', 1]]],
  ['wax_choir', 'Wax Choir', 'Candles hum in low harmony.', [['Listen', 'Heal 20 HP', 'heal', 20], ['Conduct', 'Gain a card', 'card', 1]]],
  ['old_checkpoint', 'Old Checkpoint', 'A tax gate forgot the empire fell.', [['Pay nothing', 'Fight fear, gain 50 gold', 'gold', 50], ['Search booth', 'Gain a potion', 'potion', 1]]],
  ['black_garden', 'Black Garden', 'Fruit grows where light refuses.', [['Eat', 'Heal 10 and gain 5 max HP', 'maxhp', 5], ['Sell fruit', 'Gain 70 gold', 'gold', 70]]],
  ['silent_crown', 'Silent Crown', 'A crown lies upside down in dust.', [['Lift', 'Gain a mythic card offer', 'card', 3], ['Leave', 'Upgrade a card', 'upgrade', 1]]],
];

export const EVENTS: GameEvent[] = rawEvents.map(([id, name, text, options], i) => ({
  id,
  name,
  text,
  unlockLevel: Math.min(10, 1 + Math.floor(i / 3)),
  options: options.map(([label, detail, action, amount]) => ({ label, detail, action, amount })),
}));
