import { XP_LEVELS } from './constants';

export const UNLOCKS = [
  'Core deck: attacks, guards, poison, burn, card draw',
  'Needle Rain, Glass Feint, Spark Bottle, Ink Drop',
  'Iron Waltz, Lantern Draw, Cleanse Salt, Venom Ampoule',
  'Redouble, Quiet Mend, Ash Ampoule, Scarlet Oil',
  'Starfall Thread, Pocket Alchemy, advanced events',
  'Mirror Sip and late-act card rewards',
  'Thorn Wine and crown route events',
  'Mythic Gate and Phoenix Brine',
  'Crown Split and Void Stopper',
  'Full mythic pool and all rare events',
];

export function xpToNext(level: number, xp: number) {
  if (level >= 10) return 0;
  return XP_LEVELS[level] - xp;
}
