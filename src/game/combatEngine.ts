import { MAX_GENERATED_PER_TURN, MAX_HAND_SIZE } from './constants';
import { getCard } from './cards';
import type { Actor, Card, CardEffect, CombatState, DeckCard, Enemy, EnemyMove, EnemyTemplate, Potion, RunState, StatusKey } from './types';
import { hasRelic } from './relics';
import { clamp, shuffle, uid } from './utils';

const status = (actor: Actor, key: StatusKey) => actor.statuses[key] ?? 0;
const setStatus = (actor: Actor, key: StatusKey, amount: number) => {
  actor.statuses[key] = Math.max(0, amount);
  if (actor.statuses[key] === 0) delete actor.statuses[key];
};
const addFloat = (state: CombatState, text: string, tone: CombatState['floating'][number]['tone'], side: 'player' | 'enemy') => {
  state.floating.push({ id: uid('fx'), text, tone, side });
  state.floating = state.floating.slice(-10);
};

export function makeEnemy(template: EnemyTemplate, act: number): Enemy {
  const maxHp = Math.floor(template.hp[0] + Math.random() * (template.hp[1] - template.hp[0] + 1) + act * 4);
  return {
    id: uid('enemy'),
    templateId: template.id,
    name: template.name,
    act,
    elite: template.elite,
    boss: template.id.startsWith('boss_'),
    hp: maxHp,
    maxHp,
    block: 0,
    statuses: {},
    moves: template.moves,
    moveIndex: 0,
    intent: template.moves[0],
    phaseAt: (template as { phaseAt?: number }).phaseAt,
  };
}

export function startCombat(run: RunState, enemy: Enemy): CombatState {
  const state: CombatState = {
    player: { name: run.hero, hp: run.hp, maxHp: run.maxHp, block: 0, statuses: {} },
    enemy,
    drawPile: shuffle(run.deck.map((card) => ({ ...card }))),
    hand: [],
    discardPile: [],
    exhaustPile: [],
    energy: run.energyBase,
    turn: 1,
    combo: 0,
    generatedThisTurn: 0,
    powers: {},
    relics: run.relics ?? [],
    log: [`${enemy.name} approaches.`],
    floating: [],
    ended: 'none',
  };
  const started = startTurnTriggers(state, run.energyBase);
  if (hasRelic(started.relics, 'war_salt')) addStatusWithFeedback(started, started.player, 'strength', 1, 'player');
  if (hasRelic(started.relics, 'giant_locket')) addStatusWithFeedback(started, started.player, 'strength', 1, 'player');
  if (hasRelic(started.relics, 'deep_battery')) {
    started.energy += 2;
    addStatusWithFeedback(started, started.player, 'strength', 2, 'player');
  }
  if (hasRelic(started.relics, 'thorn_seed')) addStatusWithFeedback(started, started.player, 'thorn', 2, 'player');
  if (hasRelic(started.relics, 'crown_codex')) activateDeckPowers(started, run.deck, 2, true);
  if (hasRelic(started.relics, 'turnkey_codex')) activateDeckPowers(started, run.deck, 1, true);
  drawCards(started, 5);
  if (hasRelic(started.relics, 'turnwheel_prism')) drawCards(started, 2);
  if (hasRelic(started.relics, 'saffron_engine')) drawCards(started, 1);
  return started;
}

function startTurnTriggers(state: CombatState, energyBase: number) {
  const next = cloneCombat(state);
  next.energy = energyBase + (hasRelic(next.relics, 'solar_heart') ? 1 : 0);
  next.player.block = power(next, 'barkskin_oath') ? 3 * power(next, 'barkskin_oath') : 0;
  if (hasRelic(next.relics, 'living_bulwark')) next.player.block += 4;
  if (hasRelic(next.relics, 'bright_grit') && next.turn === 1) next.player.block += 6;
  if (hasRelic(next.relics, 'opal_aegis')) next.player.block += 9;
  if (power(next, 'drawn_constellation')) drawCards(next, power(next, 'drawn_constellation'));
  if (hasRelic(next.relics, 'saffron_engine')) drawCards(next, 1);
  if (hasRelic(next.relics, 'turnkey_codex') && next.turn > 1) {
    const activated = activateDeckPowers(next, [...next.drawPile, ...next.discardPile, ...next.hand], 1, true);
    if (!activated) drawCards(next, 1);
  }
  if (power(next, 'sealed_battery') && next.turn % 3 === 0) next.energy += power(next, 'sealed_battery');
  tickStatus(next.enemy, next, 'enemy');
  tickStatus(next.player, next, 'player');
  return next;
}

function tickStatus(actor: Actor, state: CombatState, side: 'player' | 'enemy') {
  const poison = status(actor, 'poison');
  const burn = status(actor, 'burn');
  const bleed = status(actor, 'bleed');
  const total = poison + burn + bleed;
  if (total > 0) {
    actor.hp -= total;
    addFloat(state, `-${total}`, 'status', side);
    setStatus(actor, 'poison', poison - 1);
    setStatus(actor, 'burn', burn - 1);
    setStatus(actor, 'bleed', bleed - 1);
  }
}

export function drawCards(state: CombatState, count: number) {
  const next = state;
  for (let i = 0; i < count; i += 1) {
    if (next.hand.length >= MAX_HAND_SIZE) break;
    if (next.drawPile.length === 0) {
      next.drawPile = shuffle(next.discardPile);
      next.discardPile = [];
    }
    const card = next.drawPile.shift();
    if (!card) break;
    next.hand.push(card);
  }
  return next;
}

export function playCard(state: CombatState, handUid: string) {
  const next = cloneCombat(state);
  if (next.ended !== 'none') return next;
  const index = next.hand.findIndex((item) => item.uid === handUid);
  if (index < 0) return next;
  const deckCard = next.hand[index];
  const card = getCard(deckCard.cardId);
  const cost = adjustedCost(next, card);
  if (next.energy < cost || card.type === 'status') return next;
  next.energy -= cost;
  next.combo += 1;
  next.hand.splice(index, 1);
  if (card.type === 'power') {
    const powerStacks = deckCard.upgraded ? 2 : 1;
    next.powers[card.id] = (next.powers[card.id] ?? 0) + powerStacks;
    addFloat(next, deckCard.upgraded ? 'Power x2' : 'Power', 'status', 'player');
    if (power(next, 'ashen_script')) drawCards(next, power(next, 'ashen_script'));
  } else {
    applyEffects(next, deckCard.upgraded ? card.upgradedEffects : card.effects, card);
  }
  if (card.type === 'utility' && hasRelic(next.relics, 'ink_pulley') && !next.log.includes(`utility-${next.turn}`)) {
    next.log.push(`utility-${next.turn}`);
    drawCards(next, 1);
  }
  if (power(next, 'battle_rhythm') && next.combo % 3 === 0) addStatus(next.player, 'strength', power(next, 'battle_rhythm'));
  if (hasRelic(next.relics, 'combo_metronome') && next.combo % 3 === 0) {
    next.energy += 1;
    addFloat(next, '+1 energy', 'status', 'player');
  }
  if (power(next, 'ritual_maths') && next.combo % 5 === 0) dealDamage(next, 10 * power(next, 'ritual_maths'));
  if (hasRelic(next.relics, 'ashen_kindling') && card.type === 'attack' && !next.log.includes(`kindling-${next.turn}`)) {
    next.log.push(`kindling-${next.turn}`);
    addStatusWithFeedback(next, next.enemy, 'burn', 3, 'enemy');
  }
  if (card.exhaust || deckCard.temporary) next.exhaustPile.push(deckCard);
  else next.discardPile.push(deckCard);
  checkEnd(next);
  return next;
}

function adjustedCost(state: CombatState, card: Card) {
  if (card.type === 'utility' && power(state, 'open_channel')) return Math.max(0, card.cost - power(state, 'open_channel'));
  return card.cost;
}

export function usePotion(state: CombatState, potion: Potion) {
  const next = cloneCombat(state);
  applyEffects(next, potion.effects);
  checkEnd(next);
  return next;
}

function applyEffects(state: CombatState, effects: CardEffect[], card?: Card) {
  for (const effect of effects) {
    if (effect.kind === 'damage') dealDamage(state, effect.amount, card);
    if (effect.kind === 'scaleDamage') dealDamage(state, state.player.block + effect.amount, card);
    if (effect.kind === 'comboDamage') dealDamage(state, state.combo * effect.amount, card);
    if (effect.kind === 'block') gainBlock(state, effect.amount);
    if (effect.kind === 'draw') drawCards(state, effect.amount);
    if (effect.kind === 'energy') state.energy += effect.amount;
    if (effect.kind === 'heal') {
      state.player.hp = clamp(state.player.hp + effect.amount, 0, state.player.maxHp);
      addFloat(state, `+${effect.amount}`, 'heal', 'player');
    }
    if (effect.kind === 'status' && effect.status) {
      if (effect.amount !== 0) {
        const selfStatus = effect.status === 'strength' || effect.status === 'guard' || effect.status === 'focus' || effect.status === 'thorn' || effect.status === 'regen';
        addStatusWithFeedback(state, selfStatus ? state.player : state.enemy, effect.status, statusBonus(state, effect), selfStatus ? 'player' : 'enemy');
      }
    }
    if (effect.kind === 'tempCard' && effect.cardId && state.generatedThisTurn < MAX_GENERATED_PER_TURN) {
      for (let i = 0; i < effect.amount && state.generatedThisTurn < MAX_GENERATED_PER_TURN; i += 1) {
        state.hand.push({ uid: uid('temp'), cardId: effect.cardId, upgraded: false, temporary: true });
        state.generatedThisTurn += 1;
      }
    }
    if (effect.kind === 'cleanse') {
      (['poison', 'burn', 'bleed', 'weak', 'frail', 'vulnerable'] as StatusKey[]).forEach((key) => setStatus(state.player, key, 0));
    }
  }
}

function statusBonus(state: CombatState, effect: CardEffect) {
  let amount = effect.amount;
  if (effect.status === 'poison') amount += 2 * power(state, 'venom_ledger') + power(state, 'focused_pulse') + (hasRelic(state.relics, 'venom_censer') ? 2 : 0) + (hasRelic(state.relics, 'mythic_seed') ? 2 : 0);
  if (effect.status === 'burn') amount += 2 * power(state, 'ember_engine') + power(state, 'focused_pulse') + (hasRelic(state.relics, 'ember_lens') ? 2 : 0) + (hasRelic(state.relics, 'mythic_seed') ? 2 : 0);
  if (effect.status === 'bleed') amount += (hasRelic(state.relics, 'red_thread_spool') ? 2 : 0) + (hasRelic(state.relics, 'mythic_seed') ? 2 : 0);
  return amount;
}

function dealDamage(state: CombatState, amount: number, card?: Card) {
  let damage = amount + status(state.player, 'strength');
  if (card?.type === 'attack') {
    damage += power(state, 'mirror_training') && !state.log.includes(`first-${state.turn}`) ? 4 * power(state, 'mirror_training') : 0;
    damage += hasRelic(state.relics, 'mirror_button') && !state.log.includes(`mirror-relic-${state.turn}`) ? 3 : 0;
    if (hasRelic(state.relics, 'mirror_button')) state.log.push(`mirror-relic-${state.turn}`);
    if (power(state, 'mirror_training')) state.log.push(`first-${state.turn}`);
    if (power(state, 'glass_nerve') && state.player.hp <= state.player.maxHp / 2) damage += 5 * power(state, 'glass_nerve');
    if (power(state, 'bleeding_edge')) addStatus(state.enemy, 'bleed', power(state, 'bleeding_edge'));
  }
  if (status(state.enemy, 'vulnerable')) damage = Math.floor(damage * 1.5);
  damage = Math.max(0, damage);
  const blocked = Math.min(state.enemy.block, damage);
  state.enemy.block -= blocked;
  const taken = damage - blocked;
  state.enemy.hp -= taken;
  addFloat(state, `-${taken}`, 'damage', 'enemy');
}

function gainBlock(state: CombatState, amount: number) {
  let block = amount + status(state.player, 'guard') + 2 * power(state, 'anchor_stance') + (hasRelic(state.relics, 'guard_clasp') ? 2 : 0);
  if (status(state.player, 'frail')) block = Math.floor(block * 0.75);
  state.player.block += Math.max(0, block);
  addFloat(state, `+${block}`, 'block', 'player');
}

function addStatus(actor: Actor, key: StatusKey, amount: number) {
  setStatus(actor, key, status(actor, key) + amount);
}

function addStatusWithFeedback(state: CombatState, actor: Actor, key: StatusKey, amount: number, side: 'player' | 'enemy') {
  addStatus(actor, key, amount);
  addFloat(state, `+${amount} ${key}`, 'status', side);
}

export function endTurn(state: CombatState, energyBase: number) {
  const next = cloneCombat(state);
  if (next.ended !== 'none') return next;
  const retainCount = power(next, 'crown_memory');
  const retained: DeckCard[] = [];
  next.hand.forEach((card) => {
    const real = getCard(card.cardId);
    if ((real.retain || retained.length < retainCount) && !card.temporary) retained.push(card);
    else next.discardPile.push(card);
  });
  next.hand = retained;
  executeEnemyMove(next);
  next.turn += 1;
  next.combo = 0;
  next.generatedThisTurn = 0;
  next.enemy.moveIndex = (next.enemy.moveIndex + 1) % next.enemy.moves.length;
  next.enemy.intent = next.enemy.moves[next.enemy.moveIndex];
  decrementDebuffs(next.player);
  decrementDebuffs(next.enemy);
  if (power(next, 'quiet_furnace') && next.player.block > 0) addStatus(next.player, 'strength', power(next, 'quiet_furnace'));
  checkEnd(next);
  if (next.ended !== 'none') return next;
  const started = startTurnTriggers(next, energyBase);
  drawCards(started, 5);
  checkEnd(started);
  return started;
}

function executeEnemyMove(state: CombatState) {
  const move = state.enemy.intent;
  state.enemy.block = 0;
  if (move.block) {
    state.enemy.block += move.block;
    addFloat(state, `+${move.block}`, 'block', 'enemy');
  }
  if (move.selfStatus && move.selfStatusAmount) addStatusWithFeedback(state, state.enemy, move.selfStatus, move.selfStatusAmount, 'enemy');
  if (move.status && move.statusAmount) addStatusWithFeedback(state, state.player, move.status, move.statusAmount, 'player');
  if (move.junk) state.discardPile.push({ uid: uid('junk'), cardId: 'static_noise', upgraded: false, temporary: true });
  if (move.damage) {
    const hits = move.hits ?? 1;
    for (let i = 0; i < hits; i += 1) takeDamage(state, move.damage + status(state.enemy, 'strength'));
  }
}

function takeDamage(state: CombatState, amount: number) {
  let damage = amount;
  if (status(state.player, 'weak')) damage = Math.floor(damage * 1.1);
  const softReduction = (power(state, 'soft_landing') ? 3 * power(state, 'soft_landing') : 0) + (hasRelic(state.relics, 'soft_gear') ? 2 : 0);
  if (softReduction && !state.log.includes(`soft-${state.turn}`)) {
    damage = Math.max(0, damage - softReduction);
    state.log.push(`soft-${state.turn}`);
  }
  const blocked = Math.min(state.player.block, damage);
  state.player.block -= blocked;
  const taken = damage - blocked;
  state.player.hp -= taken;
  addFloat(state, `-${taken}`, 'damage', 'player');
  if (status(state.player, 'thorn') && taken >= 0) {
    state.enemy.hp -= status(state.player, 'thorn');
    addFloat(state, `-${status(state.player, 'thorn')}`, 'damage', 'enemy');
  }
}

function decrementDebuffs(actor: Actor) {
  (['weak', 'vulnerable', 'frail'] as StatusKey[]).forEach((key) => setStatus(actor, key, status(actor, key) - 1));
}

function checkEnd(state: CombatState) {
  if (state.enemy.hp <= 0) state.ended = 'victory';
  if (state.player.hp <= 0) state.ended = 'defeat';
}

function power(state: CombatState, id: string) {
  return state.powers[id] ?? 0;
}

function activateDeckPowers(state: CombatState, cards: DeckCard[], count: number, onlyInactive: boolean) {
  let activated = 0;
  for (const deckCard of cards) {
    if (activated >= count) break;
    const card = getCard(deckCard.cardId);
    if (card.type !== 'power') continue;
    if (onlyInactive && state.powers[card.id]) continue;
    state.powers[card.id] = (state.powers[card.id] ?? 0) + (deckCard.upgraded ? 2 : 1);
    activated += 1;
    addFloat(state, `Auto ${card.name}${deckCard.upgraded ? ' x2' : ''}`, 'status', 'player');
  }
  return activated;
}

function cloneCombat(state: CombatState): CombatState {
  return structuredClone(state) as CombatState;
}
