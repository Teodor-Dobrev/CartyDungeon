export type Rarity = 'common' | 'uncommon' | 'rare' | 'mythic';
export type CardType = 'attack' | 'skill' | 'power' | 'utility' | 'status';
export type Target = 'enemy' | 'self' | 'none';
export type NodeType = 'battle' | 'elite' | 'rest' | 'shop' | 'event' | 'treasure' | 'boss';
export type Screen = 'menu' | 'map' | 'combat' | 'reward' | 'shop' | 'rest' | 'event' | 'treasure' | 'progression' | 'library' | 'settings' | 'summary';
export type StatusKey = 'strength' | 'guard' | 'poison' | 'burn' | 'bleed' | 'weak' | 'vulnerable' | 'frail' | 'focus' | 'thorn' | 'regen';
export type EffectKind =
  | 'damage'
  | 'block'
  | 'draw'
  | 'energy'
  | 'status'
  | 'heal'
  | 'gainGold'
  | 'tempCard'
  | 'exhaustHand'
  | 'upgradeRandom'
  | 'cleanse'
  | 'scaleDamage'
  | 'comboDamage';

export interface CardEffect {
  kind: EffectKind;
  amount: number;
  status?: StatusKey;
  cardId?: string;
}

export interface Card {
  id: string;
  name: string;
  cost: number;
  type: CardType;
  rarity: Rarity;
  target: Target;
  description: string;
  upgradedDescription: string;
  effects: CardEffect[];
  upgradedEffects: CardEffect[];
  exhaust?: boolean;
  retain?: boolean;
  unlockLevel: number;
  archetype: string;
}

export interface DeckCard {
  uid: string;
  cardId: string;
  upgraded: boolean;
  temporary?: boolean;
}

export interface Potion {
  id: string;
  name: string;
  rarity: Rarity;
  description: string;
  unlockLevel: number;
  effects: CardEffect[];
  target: Target;
  price: number;
}

export type RelicTier = 'normal' | 'boss';

export interface Relic {
  id: string;
  name: string;
  tier: RelicTier;
  description: string;
  icon: string;
}

export interface Actor {
  name: string;
  hp: number;
  maxHp: number;
  block: number;
  statuses: Partial<Record<StatusKey, number>>;
}

export interface EnemyTemplate {
  id: string;
  name: string;
  act: number;
  elite?: boolean;
  hp: [number, number];
  moves: EnemyMove[];
  flavor: string;
}

export interface BossTemplate extends EnemyTemplate {
  phaseAt: number;
}

export interface EnemyMove {
  id: string;
  intent: string;
  damage?: number;
  hits?: number;
  block?: number;
  status?: StatusKey;
  statusAmount?: number;
  selfStatus?: StatusKey;
  selfStatusAmount?: number;
  junk?: boolean;
}

export interface Enemy extends Actor {
  id: string;
  templateId: string;
  act: number;
  elite?: boolean;
  boss?: boolean;
  moves: EnemyMove[];
  moveIndex: number;
  intent: EnemyMove;
  phaseAt?: number;
}

export interface MapNode {
  id: string;
  act: number;
  depth: number;
  lane: number;
  type: NodeType;
  next: string[];
  visited?: boolean;
  available?: boolean;
}

export interface ActMap {
  act: number;
  theme: string;
  nodes: MapNode[];
  bossId: string;
}

export interface RunState {
  id: string;
  hero: string;
  act: number;
  hp: number;
  maxHp: number;
  energyBase: number;
  gold: number;
  potions: Potion[];
  potionSlots: number;
  relics: Relic[];
  deck: DeckCard[];
  maps: ActMap[];
  currentNodeId?: string;
  defeatedEnemies: number;
  defeatedElites: number;
  defeatedBosses: number;
  goldEarned: number;
  cardsUpgraded: number;
  startedAt: number;
}

export interface CombatState {
  player: Actor;
  enemy: Enemy;
  drawPile: DeckCard[];
  hand: DeckCard[];
  discardPile: DeckCard[];
  exhaustPile: DeckCard[];
  energy: number;
  turn: number;
  combo: number;
  generatedThisTurn: number;
  powers: Record<string, number>;
  relics: Relic[];
  log: string[];
  floating: FloatingText[];
  ended: 'none' | 'victory' | 'defeat';
}

export interface FloatingText {
  id: string;
  text: string;
  tone: 'damage' | 'block' | 'heal' | 'status' | 'gold';
  side: 'player' | 'enemy';
}

export interface AccountState {
  xp: number;
  level: number;
  bestScore: number;
  totalRuns: number;
  totalVictories: number;
  unlocked: string[];
}

export interface SettingsState {
  animationSpeed: number;
  reducedMotion: boolean;
  sound: boolean;
}

export interface SaveState {
  account: AccountState;
  settings: SettingsState;
  currentRun?: RunState;
  currentScreen?: Screen;
  currentCombat?: CombatState;
  currentReward?: RewardBundle;
  currentOffer?: ShopOffer;
  currentEvent?: GameEvent;
}

export interface RewardBundle {
  cards: Card[];
  gold: number;
  potion?: Potion;
  relics?: Relic[];
  rare?: boolean;
}

export interface GameEvent {
  id: string;
  name: string;
  text: string;
  unlockLevel: number;
  options: EventOption[];
}

export interface EventOption {
  label: string;
  detail: string;
  action: 'heal' | 'damage' | 'gold' | 'card' | 'remove' | 'upgrade' | 'potion' | 'maxhp';
  amount: number;
}

export interface ShopOffer {
  cards: Card[];
  potions: Potion[];
  removeCost: number;
  upgradeCost: number;
}
