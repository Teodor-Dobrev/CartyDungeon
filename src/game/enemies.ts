import type { BossTemplate, EnemyMove, EnemyTemplate } from './types';

const moves = {
  bite: [{ id: 'bite', intent: 'Strike 8', damage: 8 }],
  defend: [{ id: 'brace', intent: 'Guard 8', block: 8, selfStatus: 'guard' as const, selfStatusAmount: 1 }],
  poison: [{ id: 'spores', intent: 'Poison 4', status: 'poison' as const, statusAmount: 4 }],
  burn: [{ id: 'scald', intent: 'Burn 4', status: 'burn' as const, statusAmount: 4 }],
  weak: [{ id: 'dread', intent: 'Weaken 2', status: 'weak' as const, statusAmount: 2 }],
  multi: [{ id: 'flurry', intent: 'Strike 4 x 3', damage: 4, hits: 3 }],
  scale: [{ id: 'sharpen', intent: 'Gain strength', selfStatus: 'strength' as const, selfStatusAmount: 2 }],
  junk: [{ id: 'clutter', intent: 'Add static', junk: true }],
};

const normalNames: [string, number, string, EnemyMove[]][] = [
  ['Moss Fenner', 1, 'A root-wrapped scout that tests loose footing.', [moves.bite[0], moves.defend[0]]],
  ['Greenstone Mite', 1, 'Small, plated, and hard to stop once rolling.', [moves.multi[0], moves.bite[0]]],
  ['Hollow Sprig', 1, 'A twig spirit that saps patience.', [moves.poison[0], moves.bite[0]]],
  ['Ruin Lantern', 1, 'A drifting light with old teeth.', [moves.weak[0], moves.bite[0]]],
  ['Bramble Clerk', 1, 'Records debts in scratches.', [moves.junk[0], moves.bite[0]]],
  ['Coalpage Imp', 2, 'Carries hot minutes in a cracked ledger.', [moves.burn[0], moves.multi[0]]],
  ['Bellows Crawler', 2, 'Breathes through iron ribs.', [moves.bite[0], moves.scale[0]]],
  ['Kiln Warden', 2, 'Keeps its post by becoming the post.', [moves.defend[0], { id: 'slam', intent: 'Slam 14', damage: 14 }]],
  ['Copper Moth', 2, 'Wings spark against the air.', [moves.multi[0], moves.burn[0]]],
  ['Ash Bailiff', 2, 'Collects heat from the living.', [moves.weak[0], { id: 'lash', intent: 'Strike 11', damage: 11 }]],
  ['Orbit Scribe', 3, 'Writes circles around incoming blades.', [moves.defend[0], moves.junk[0], { id: 'beam', intent: 'Beam 13', damage: 13 }]],
  ['Blue Hour Knight', 3, 'Only moves between seconds.', [moves.bite[0], moves.scale[0], moves.multi[0]]],
  ['Prism Adder', 3, 'A bright line with a venomous answer.', [moves.poison[0], { id: 'pierce', intent: 'Pierce 12', damage: 12 }]],
  ['Moonhook Adept', 3, 'Pulls bad futures closer.', [moves.weak[0], moves.junk[0]]],
  ['Glass Choir', 3, 'Many voices, one fracture.', [moves.multi[0], moves.defend[0]]],
  ['Crownless Page', 4, 'Still serving an absent throne.', [moves.junk[0], { id: 'edict', intent: 'Edict 15', damage: 15 }]],
  ['Velvet Husk', 4, 'Soft steps, brutal grip.', [moves.poison[0], moves.scale[0]]],
  ['Null Chaplain', 4, 'Blessings arrive as empty space.', [moves.weak[0], moves.burn[0], { id: 'smite', intent: 'Smite 16', damage: 16 }]],
  ['Gilt Widow', 4, 'Spins contracts out of fear.', [moves.multi[0], moves.poison[0]]],
  ['Throne Fragment', 4, 'A shard of office with a blade edge.', [moves.defend[0], moves.scale[0], { id: 'cleave', intent: 'Cleave 18', damage: 18 }]],
];

export const ENEMIES: EnemyTemplate[] = normalNames.map(([name, act, flavor, pattern], i) => ({
  id: `enemy_${i + 1}`,
  name,
  act,
  flavor,
  hp: [34 + act * 7 + i, 44 + act * 9 + i],
  moves: pattern,
}));

export const ELITES: EnemyTemplate[] = [
  { id: 'elite_root_mason', name: 'Root Mason', act: 1, elite: true, flavor: 'Builds walls out of living stone.', hp: [82, 92], moves: [{ id: 'wall', intent: 'Guard 16', block: 16 }, { id: 'maul', intent: 'Maul 18', damage: 18 }, { id: 'spores', intent: 'Poison 6', status: 'poison', statusAmount: 6 }] },
  { id: 'elite_lantern_duelist', name: 'Lantern Duelist', act: 1, elite: true, flavor: 'Honors only clean openings.', hp: [72, 82], moves: [{ id: 'flurry', intent: 'Strike 6 x 3', damage: 6, hits: 3 }, { id: 'focus', intent: 'Sharpen', selfStatus: 'strength', selfStatusAmount: 3 }] },
  { id: 'elite_crucible_saint', name: 'Crucible Saint', act: 2, elite: true, flavor: 'A furnace with doctrine.', hp: [102, 116], moves: [{ id: 'burn', intent: 'Burn 8', status: 'burn', statusAmount: 8 }, { id: 'hammer', intent: 'Hammer 24', damage: 24 }, { id: 'plate', intent: 'Guard 20', block: 20 }] },
  { id: 'elite_ore_hound', name: 'Ore Hound', act: 2, elite: true, flavor: 'Hunts by listening for coins.', hp: [96, 108], moves: [{ id: 'bite', intent: 'Bite 15', damage: 15 }, { id: 'tear', intent: 'Bleed 5', status: 'bleed', statusAmount: 5 }, { id: 'double', intent: 'Strike 8 x 2', damage: 8, hits: 2 }] },
  { id: 'elite_parallax_judge', name: 'Parallax Judge', act: 3, elite: true, flavor: 'Every verdict arrives sideways.', hp: [128, 146], moves: [{ id: 'sentence', intent: 'Weak 4', status: 'weak', statusAmount: 4 }, { id: 'beam', intent: 'Beam 28', damage: 28 }, { id: 'static', intent: 'Add static', junk: true }] },
  { id: 'elite_comet_shepherd', name: 'Comet Shepherd', act: 3, elite: true, flavor: 'Guides falling stars by whistle.', hp: [118, 134], moves: [{ id: 'stars', intent: 'Strike 7 x 4', damage: 7, hits: 4 }, { id: 'charge', intent: 'Gain strength', selfStatus: 'strength', selfStatusAmount: 4 }] },
  { id: 'elite_sable_regent', name: 'Sable Regent', act: 4, elite: true, flavor: 'Rules a room no one survives.', hp: [160, 178], moves: [{ id: 'tax', intent: 'Add static', junk: true }, { id: 'edict', intent: 'Edict 34', damage: 34 }, { id: 'veil', intent: 'Guard 30', block: 30 }] },
  { id: 'elite_void_minister', name: 'Void Minister', act: 4, elite: true, flavor: 'Its sermons remove the edges of thought.', hp: [148, 168], moves: [{ id: 'void', intent: 'Weak and frail', status: 'frail', statusAmount: 3 }, { id: 'strike', intent: 'Strike 18 x 2', damage: 18, hits: 2 }, { id: 'grow', intent: 'Gain strength', selfStatus: 'strength', selfStatusAmount: 5 }] },
];

export const BOSSES: BossTemplate[] = [
  { id: 'boss_clockwork_arbiter', name: 'Clockwork Arbiter', act: 1, elite: true, flavor: 'A verdict machine wound by roots.', hp: [145, 158], phaseAt: 70, moves: [{ id: 'armor', intent: 'Armor 22', block: 22 }, { id: 'burst', intent: 'Burst 12 x 2', damage: 12, hits: 2 }, { id: 'slow', intent: 'Weak 3', status: 'weak', statusAmount: 3 }] },
  { id: 'boss_mirror_beast', name: 'Mirror Beast', act: 1, elite: true, flavor: 'Copies posture, never purpose.', hp: [132, 150], phaseAt: 65, moves: [{ id: 'copy', intent: 'Guard and sharpen', block: 12, selfStatus: 'strength', selfStatusAmount: 2 }, { id: 'maul', intent: 'Maul 24', damage: 24 }, { id: 'bleed', intent: 'Bleed 5', status: 'bleed', statusAmount: 5 }] },
  { id: 'boss_storm_monarch', name: 'Storm Monarch', act: 2, elite: true, flavor: 'A crown of weather and bright iron.', hp: [190, 212], phaseAt: 95, moves: [{ id: 'charge', intent: 'Charge', selfStatus: 'strength', selfStatusAmount: 4 }, { id: 'thunder', intent: 'Thunder 36', damage: 36 }, { id: 'rain', intent: 'Burn 7', status: 'burn', statusAmount: 7 }] },
  { id: 'boss_fungal_titan', name: 'Fungal Titan', act: 2, elite: true, flavor: 'Slow enough to be mistaken for terrain.', hp: [220, 240], phaseAt: 110, moves: [{ id: 'spore', intent: 'Poison 9', status: 'poison', statusAmount: 9 }, { id: 'slam', intent: 'Slam 26', damage: 26 }, { id: 'hide', intent: 'Guard 28', block: 28 }] },
  { id: 'boss_glass_drake', name: 'Glass Drake', act: 3, elite: true, flavor: 'Transparent, furious, increasingly sharp.', hp: [210, 235], phaseAt: 100, moves: [{ id: 'sharpen', intent: 'Gain strength', selfStatus: 'strength', selfStatusAmount: 6 }, { id: 'talon', intent: 'Talon 16 x 2', damage: 16, hits: 2 }, { id: 'glare', intent: 'Vulnerable 4', status: 'vulnerable', statusAmount: 4 }] },
  { id: 'boss_corrupt_archivist', name: 'Corrupt Archivist', act: 3, elite: true, flavor: 'Shelves all futures under injury.', hp: [230, 255], phaseAt: 115, moves: [{ id: 'index', intent: 'Add static', junk: true }, { id: 'paper', intent: 'Paperstorm 9 x 4', damage: 9, hits: 4 }, { id: 'seal', intent: 'Weak 5', status: 'weak', statusAmount: 5 }] },
  { id: 'boss_molten_judge', name: 'Molten Judge', act: 4, elite: true, flavor: 'Repeats no sentence without punishment.', hp: [280, 315], phaseAt: 140, moves: [{ id: 'brand', intent: 'Burn 12', status: 'burn', statusAmount: 12 }, { id: 'gavel', intent: 'Gavel 42', damage: 42 }, { id: 'robe', intent: 'Guard 36', block: 36 }] },
  { id: 'boss_void_serpent', name: 'Void Serpent', act: 4, elite: true, flavor: 'A curve where the world forgot to continue.', hp: [260, 295], phaseAt: 130, moves: [{ id: 'coil', intent: 'Guard 28', block: 28 }, { id: 'fang', intent: 'Fang 18 x 3', damage: 18, hits: 3 }, { id: 'absence', intent: 'Weak and frail', status: 'weak', statusAmount: 4 }] },
  { id: 'boss_saffron_usurper', name: 'Saffron Usurper', act: 4, elite: true, flavor: 'A borrowed crown with a hungry shine.', hp: [300, 330], phaseAt: 150, moves: [{ id: 'tax', intent: 'Add static', junk: true }, { id: 'decree', intent: 'Decree 48', damage: 48 }, { id: 'splendor', intent: 'Guard and strength', block: 24, selfStatus: 'strength', selfStatusAmount: 5 }] },
  { id: 'boss_night_founder', name: 'Night Founder', act: 2, elite: true, flavor: 'Stamped the first shadow in cooling metal.', hp: [205, 232], phaseAt: 100, moves: [{ id: 'darken', intent: 'Frail 4', status: 'frail', statusAmount: 4 }, { id: 'press', intent: 'Press 30', damage: 30 }, { id: 'heat', intent: 'Burn 8', status: 'burn', statusAmount: 8 }] },
];
