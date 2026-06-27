import { useEffect, useMemo, useState } from 'react';
import CardLibrary from './components/CardLibrary';
import CombatView from './components/CombatView';
import EventScreen from './components/EventScreen';
import MainMenu from './components/MainMenu';
import MapView from './components/MapView';
import ProgressionScreen from './components/ProgressionScreen';
import RestScreen from './components/RestScreen';
import RewardScreen from './components/RewardScreen';
import RunSummary from './components/RunSummary';
import RunStatusPanel from './components/RunStatusPanel';
import SettingsScreen from './components/SettingsScreen';
import ShopScreen from './components/ShopScreen';
import { getCard, STARTER_DECK } from './game/cards';
import { DEFAULT_ACCOUNT, DEFAULT_SETTINGS } from './game/constants';
import { BOSSES, ELITES, ENEMIES } from './game/enemies';
import { EVENTS } from './game/events';
import { endTurn, makeEnemy, playCard, startCombat, usePotion } from './game/combatEngine';
import { generateMaps, markVisited } from './game/mapGenerator';
import { battleReward, cardReward, shopOffer, treasureReward, availablePotions } from './game/rewards';
import { calculateScore } from './game/scoring';
import { buyCard, buyPotion, cardPrice, potionPrice } from './game/shop';
import { clearSave, loadSave, saveGame, setSettings, updateAccount } from './game/saveSystem';
import type { CombatState, GameEvent, MapNode, Potion, Relic, RewardBundle, RunState, SaveState, Screen, ShopOffer } from './game/types';
import { applyRelicPickup, hasRelic } from './game/relics';
import { choice, clamp, uid } from './game/utils';
import { POTIONS } from './game/potions';

const RUN_SCREENS = new Set<Screen>(['map', 'combat', 'reward', 'shop', 'rest', 'event', 'treasure']);

export default function App() {
  const [initialSave] = useState<SaveState>(() => loadSave());
  const [save, setSaveState] = useState<SaveState>(initialSave);
  const [screen, setScreen] = useState<Screen>('menu');
  const [combat, setCombat] = useState<CombatState | undefined>(initialSave.currentCombat);
  const [reward, setReward] = useState<RewardBundle | undefined>(initialSave.currentReward);
  const [offer, setOffer] = useState<ShopOffer | undefined>(initialSave.currentOffer);
  const [event, setEvent] = useState<GameEvent | undefined>(initialSave.currentEvent);
  const [summary, setSummary] = useState<{ score: number; victory: boolean } | undefined>();
  const [deckOpen, setDeckOpen] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.code === 'Space' && screen === 'combat' && combat && combat.ended === 'none') {
        event.preventDefault();
        setCombat(endTurn(combat, save.currentRun?.energyBase ?? 3));
      }
      if (event.code === 'KeyD' && save.currentRun && screen !== 'menu') setDeckOpen((open) => !open);
      const activeNodeScreen = ['combat', 'shop', 'rest', 'event', 'reward', 'treasure'].includes(screen);
      if (event.code === 'Escape' && deckOpen) setDeckOpen(false);
      else if (event.code === 'Escape' && screen !== 'menu' && !activeNodeScreen) setScreen('menu');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [combat, deckOpen, save.currentRun, save.currentRun?.energyBase, screen]);

  const currentMap = useMemo(() => save.currentRun?.maps.find((map) => map.act === save.currentRun?.act), [save.currentRun]);

  useEffect(() => {
    if (!save.currentRun || !RUN_SCREENS.has(screen)) return;
    saveGame({
      ...save,
      currentScreen: screen,
      currentCombat: screen === 'combat' ? combat : undefined,
      currentReward: screen === 'reward' || screen === 'treasure' ? reward : undefined,
      currentOffer: screen === 'shop' ? offer : undefined,
      currentEvent: screen === 'event' ? event : undefined,
    });
  }, [combat, event, offer, reward, save, screen]);

  function persist(next: SaveState) {
    saveGame(next);
    setSaveState(next);
  }

  function runSnapshot(
    base: SaveState,
    nextScreen: Screen,
    data: { combat?: CombatState; reward?: RewardBundle; offer?: ShopOffer; event?: GameEvent } = {},
  ): SaveState {
    return {
      ...base,
      currentScreen: nextScreen,
      currentCombat: nextScreen === 'combat' ? data.combat : undefined,
      currentReward: nextScreen === 'reward' || nextScreen === 'treasure' ? data.reward : undefined,
      currentOffer: nextScreen === 'shop' ? data.offer : undefined,
      currentEvent: nextScreen === 'event' ? data.event : undefined,
    };
  }

  function updateRun(mutator: (run: RunState) => RunState) {
    if (!save.currentRun) return;
    const nextRun = mutator(save.currentRun);
    persist({ ...save, currentRun: nextRun });
  }

  function newRun() {
    const maps = generateMaps();
    const run: RunState = {
      id: uid('run'),
      hero: 'Wayfarer',
      act: 1,
      hp: 72,
      maxHp: 72,
      energyBase: 3,
      gold: 80,
      potions: [POTIONS[0]],
      potionSlots: 3,
      relics: [],
      deck: STARTER_DECK.map((cardId) => ({ uid: uid('deck'), cardId, upgraded: false })),
      maps,
      defeatedEnemies: 0,
      defeatedElites: 0,
      defeatedBosses: 0,
      goldEarned: 0,
      cardsUpgraded: 0,
      startedAt: Date.now(),
    };
    persist(runSnapshot({ ...save, account: updateAccount(save.account, { totalRuns: save.account.totalRuns + 1 }), currentRun: run }, 'map'));
    setCombat(undefined);
    setScreen('map');
  }

  function continueRun() {
    if (!save.currentRun) return;
    if (save.currentScreen === 'combat' && (save.currentCombat || combat)) {
      setCombat(save.currentCombat ?? combat);
      setScreen('combat');
      return;
    }
    if ((save.currentScreen === 'reward' || save.currentScreen === 'treasure') && (save.currentReward || reward)) {
      setReward(save.currentReward ?? reward);
      setScreen(save.currentScreen);
      return;
    }
    if (save.currentScreen === 'shop' && (save.currentOffer || offer)) {
      setOffer(save.currentOffer ?? offer);
      setScreen('shop');
      return;
    }
    if (save.currentScreen === 'event' && (save.currentEvent || event)) {
      setEvent(save.currentEvent ?? event);
      setScreen('event');
      return;
    }
    if (save.currentScreen === 'rest') {
      setScreen('rest');
      return;
    }
    setScreen('map');
  }

  function selectNode(node: MapNode) {
    if (!save.currentRun || !currentMap) return;
    const nextRun = { ...save.currentRun, currentNodeId: node.id };
    if (node.type === 'battle' || node.type === 'elite' || node.type === 'boss') {
      const template = node.type === 'boss'
        ? BOSSES.find((boss) => boss.id === currentMap.bossId) ?? BOSSES[0]
        : node.type === 'elite'
          ? choice(ELITES.filter((enemy) => enemy.act === nextRun.act))
          : choice(ENEMIES.filter((enemy) => enemy.act === nextRun.act));
      const nextCombat = startCombat(nextRun, makeEnemy(template, nextRun.act));
      persist(runSnapshot({ ...save, currentRun: nextRun }, 'combat', { combat: nextCombat }));
      setCombat(nextCombat);
      setScreen('combat');
      return;
    }
    if (node.type === 'shop') {
      const nextOffer = shopOffer(save.account);
      persist(runSnapshot({ ...save, currentRun: nextRun }, 'shop', { offer: nextOffer }));
      setOffer(nextOffer);
      setScreen('shop');
      return;
    }
    if (node.type === 'rest') {
      persist(runSnapshot({ ...save, currentRun: nextRun }, 'rest'));
      setScreen('rest');
      return;
    }
    if (node.type === 'event') {
      const nextEvent = choice(EVENTS.filter((e) => e.unlockLevel <= save.account.level));
      persist(runSnapshot({ ...save, currentRun: nextRun }, 'event', { event: nextEvent }));
      setEvent(nextEvent);
      setScreen('event');
      return;
    }
    if (node.type === 'treasure') {
      const nextReward = treasureReward(save.account, nextRun);
      persist(runSnapshot({ ...save, currentRun: nextRun }, 'treasure', { reward: nextReward }));
      setReward(nextReward);
      setScreen('treasure');
    }
  }

  function onPlay(uid: string) {
    if (!combat) return;
    const next = playCard(combat, uid);
    setCombat(next);
    if (next.ended === 'none') saveGame(runSnapshot(save, 'combat', { combat: next }));
    if (next.ended !== 'none') finishCombat(next);
  }

  function onPotion(index: number) {
    if (!combat || !save.currentRun) return;
    const potion = save.currentRun.potions[index];
    if (!potion) return;
    const goldGain = potion.effects.filter((effect) => effect.kind === 'gainGold').reduce((sum, effect) => sum + effect.amount, 0);
    let nextRun = {
      ...save.currentRun,
      gold: save.currentRun.gold + goldGain,
      goldEarned: save.currentRun.goldEarned + goldGain,
      potions: save.currentRun.potions.filter((_, i) => i !== index),
    };
    if (potion.id === 'jar_rain' || potion.id === 'royal_jar_rain') {
      nextRun = refillPotionSlots(nextRun, potion.id === 'royal_jar_rain');
    }
    const nextCombat = usePotion(combat, potion);
    setCombat(nextCombat);
    if (nextCombat.ended === 'none') persist(runSnapshot({ ...save, currentRun: nextRun }, 'combat', { combat: nextCombat }));
    if (nextCombat.ended !== 'none') finishCombat(nextCombat, nextRun);
  }

  function potionWorksOutsideCombat(potion: Potion) {
    if (potion.id === 'jar_rain' || potion.id === 'royal_jar_rain') return true;
    return potion.effects.some((effect) => effect.kind === 'heal' || effect.kind === 'gainGold');
  }

  function useRunPotion(index: number) {
    if (screen === 'combat') {
      onPotion(index);
      return;
    }
    if (!save.currentRun) return;
    const potion = save.currentRun.potions[index];
    if (!potion || !potionWorksOutsideCombat(potion)) return;

    let nextRun = {
      ...save.currentRun,
      potions: save.currentRun.potions.filter((_, i) => i !== index),
    };
    for (const effect of potion.effects) {
      if (effect.kind === 'heal') nextRun = { ...nextRun, hp: clamp(nextRun.hp + effect.amount, 0, nextRun.maxHp) };
      if (effect.kind === 'gainGold') nextRun = { ...nextRun, gold: nextRun.gold + effect.amount, goldEarned: nextRun.goldEarned + effect.amount };
    }
    if (potion.id === 'jar_rain' || potion.id === 'royal_jar_rain') {
      nextRun = refillPotionSlots(nextRun, potion.id === 'royal_jar_rain');
    }
    persist(runSnapshot({ ...save, currentRun: nextRun }, screen, { reward, offer, event }));
  }

  function dropRunPotion(index: number) {
    if (!save.currentRun) return;
    persist(runSnapshot({ ...save, currentRun: { ...save.currentRun, potions: save.currentRun.potions.filter((_, i) => i !== index) } }, screen, { reward, offer, event }));
  }

  function refillPotionSlots(run: RunState, betterOnly: boolean) {
    const refillIds = new Set(['jar_rain', 'royal_jar_rain']);
    const pool = availablePotions(save.account.level).filter((potion) => {
      if (refillIds.has(potion.id)) return false;
      return betterOnly ? potion.rarity === 'rare' || potion.rarity === 'mythic' : true;
    });
    if (!pool.length) return run;
    const filled: Potion[] = [...run.potions];
    while (filled.length < run.potionSlots) {
      filled.push(choice(pool));
    }
    return { ...run, potions: filled };
  }

  function onEndTurn() {
    if (!combat || !save.currentRun) return;
    const next = endTurn(combat, save.currentRun.energyBase);
    setCombat(next);
    if (next.ended === 'none') saveGame(runSnapshot(save, 'combat', { combat: next }));
    if (next.ended !== 'none') finishCombat(next);
  }

  function finishCombat(state: CombatState, runOverride?: RunState) {
    const run = runOverride ?? save.currentRun;
    if (!run) return;
    if (state.ended === 'defeat') {
      endRun(false, { ...run, hp: 0 });
      return;
    }
    const boss = state.enemy.boss;
    const elite = state.enemy.elite && !boss;
    const nextRun = {
      ...run,
      hp: clamp(state.player.hp + (state.powers.field_medic ? 4 * state.powers.field_medic : 0) + (hasRelic(run.relics, 'field_stitch') ? 3 : 0), 1, run.maxHp),
      defeatedEnemies: run.defeatedEnemies + (boss ? 0 : 1),
      defeatedElites: run.defeatedElites + (elite ? 1 : 0),
      defeatedBosses: run.defeatedBosses + (boss ? 1 : 0),
    };
    const nextReward = battleReward(save.account, nextRun, boss ? 'boss' : elite ? 'normal' : undefined, elite || boss);
    if (state.powers.saffron_banner || hasRelic(nextRun.relics, 'saffron_engine')) {
      nextReward.cards = cardReward(save.account, nextReward.cards.length + (state.powers.saffron_banner ?? 0) + (hasRelic(nextRun.relics, 'saffron_engine') ? 1 : 0), elite || boss);
    }
    persist(runSnapshot({ ...save, currentRun: nextRun }, 'reward', { reward: nextReward }));
    setReward(nextReward);
    setScreen('reward');
  }

  function claimReward(cardId?: string) {
    if (!save.currentRun || !reward) return;
    const node = currentNode();
    const addedPotion = reward.potion && save.currentRun.potions.length < save.currentRun.potionSlots ? [reward.potion] : [];
    let nextRun = {
      ...save.currentRun,
      gold: save.currentRun.gold + reward.gold,
      goldEarned: save.currentRun.goldEarned + reward.gold,
      potions: [...save.currentRun.potions, ...addedPotion],
    };
    if (cardId) nextRun = { ...nextRun, deck: [...nextRun.deck, { uid: uid('deck'), cardId, upgraded: false }] };
    nextRun = completeCurrentNode(nextRun);
    if (node?.type === 'boss') {
      if (nextRun.act >= 4) return endRun(true, nextRun);
      nextRun = { ...nextRun, act: nextRun.act + 1 };
    }
    persist(runSnapshot({ ...save, currentRun: nextRun }, 'map'));
    setReward(undefined);
    setScreen('map');
  }

  function claimRelic(relic: Relic) {
    if (!save.currentRun || !reward?.relics?.length) return;
    const nextRun = applyRelicPickup(save.currentRun, relic);
    const nextReward = { ...reward, relics: undefined };
    persist(runSnapshot({ ...save, currentRun: nextRun }, screen, { reward: nextReward }));
    setReward(nextReward);
  }

  function currentNode() {
    const run = save.currentRun;
    if (!run?.currentNodeId) return undefined;
    return run.maps.flatMap((map) => map.nodes).find((node) => node.id === run.currentNodeId);
  }

  function completeCurrentNode(run: RunState) {
    if (!run.currentNodeId) return run;
    const map = run.maps.find((candidate) => candidate.nodes.some((node) => node.id === run.currentNodeId));
    if (!map) return { ...run, currentNodeId: undefined };
    const completedMap = markVisited(map, run.currentNodeId);
    return {
      ...run,
      currentNodeId: undefined,
      maps: run.maps.map((candidate) => (candidate.act === completedMap.act ? completedMap : candidate)),
    };
  }

  function leaveCurrentNode() {
    if (!save.currentRun) return;
    persist(runSnapshot({ ...save, currentRun: completeCurrentNode(save.currentRun) }, 'map'));
    setScreen('map');
  }

  function endRun(victory: boolean, run: RunState) {
    const score = calculateScore(run, victory);
    const account = updateAccount(save.account, {
      xp: save.account.xp + score,
      bestScore: Math.max(save.account.bestScore, score),
      totalVictories: save.account.totalVictories + (victory ? 1 : 0),
    });
    persist({ ...save, account, currentRun: undefined, currentScreen: undefined, currentCombat: undefined, currentReward: undefined, currentOffer: undefined, currentEvent: undefined });
    setSummary({ score, victory });
    setCombat(undefined);
    setScreen('summary');
  }

  function eventChoice(index: number) {
    if (!save.currentRun || !event) return;
    const option = event.options[index];
    let run = { ...save.currentRun };
    if (option.action === 'heal') run.hp = clamp(run.hp + option.amount, 0, run.maxHp);
    if (option.action === 'damage') run.hp = clamp(run.hp - option.amount, 1, run.maxHp);
    if (option.action === 'gold') run = { ...run, gold: run.gold + option.amount, goldEarned: run.goldEarned + option.amount };
    if (option.action === 'maxhp') run = { ...run, maxHp: run.maxHp + option.amount, hp: run.hp + option.amount };
    if (option.action === 'potion' && run.potions.length < run.potionSlots) run.potions = [...run.potions, choice(availablePotions(save.account.level))];
    if (option.action === 'card') {
      const card = choice(cardReward(save.account, 3, option.amount > 1));
      run.deck = [...run.deck, { uid: uid('deck'), cardId: card.id, upgraded: option.amount > 2 }];
    }
    if (option.action === 'upgrade') run = upgradeFirst(run);
    if (option.action === 'remove') run = removeFirstBasic(run);
    persist(runSnapshot({ ...save, currentRun: completeCurrentNode(run) }, 'map'));
    setScreen('map');
  }

  function restHeal() {
    if (!save.currentRun) return;
    persist(runSnapshot({ ...save, currentRun: completeCurrentNode({ ...save.currentRun, hp: clamp(save.currentRun.hp + Math.ceil(save.currentRun.maxHp * 0.3), 0, save.currentRun.maxHp) }) }, 'map'));
    setScreen('map');
  }

  function upgradeCard(uidToUpgrade: string) {
    if (!save.currentRun) return;
    persist(runSnapshot({
      ...save,
      currentRun: completeCurrentNode({
        ...save.currentRun,
        deck: save.currentRun.deck.map((card) => (card.uid === uidToUpgrade ? { ...card, upgraded: true } : card)),
        cardsUpgraded: save.currentRun.cardsUpgraded + 1,
      }),
    }, 'map'));
    setScreen('map');
  }

  function upgradeFirst(run: RunState) {
    const target = run.deck.find((card) => !card.upgraded && getCard(card.cardId).type !== 'status');
    if (!target) return run;
    return { ...run, deck: run.deck.map((card) => (card.uid === target.uid ? { ...card, upgraded: true } : card)), cardsUpgraded: run.cardsUpgraded + 1 };
  }

  function removeFirstBasic(run: RunState) {
    const target = run.deck.find((card) => ['strike', 'guard'].includes(card.cardId)) ?? run.deck[0];
    return { ...run, deck: run.deck.filter((card) => card.uid !== target.uid) };
  }

  function buyShopCard(id: string) {
    if (!save.currentRun || !offer) return;
    const card = offer.cards.find((card) => card.id === id);
    if (!card) return;
    if (save.currentRun.gold < cardPrice(card)) return;
    const nextRun = buyCard(save.currentRun, card);
    const nextOffer = { ...offer, cards: offer.cards.filter((card) => card.id !== id) };
    persist(runSnapshot({ ...save, currentRun: nextRun }, 'shop', { offer: nextOffer }));
    setOffer(nextOffer);
  }

  function buyShopPotion(id: string) {
    if (!save.currentRun || !offer) return;
    const potion = offer.potions.find((potion) => potion.id === id);
    if (!potion) return;
    if (save.currentRun.gold < potionPrice(potion) || save.currentRun.potions.length >= save.currentRun.potionSlots) return;
    const nextRun = buyPotion(save.currentRun, potion);
    const nextOffer = { ...offer, potions: offer.potions.filter((potion) => potion.id !== id) };
    persist(runSnapshot({ ...save, currentRun: nextRun }, 'shop', { offer: nextOffer }));
    setOffer(nextOffer);
  }

  function removeAtShop(uidToRemove: string) {
    if (!save.currentRun || !offer || save.currentRun.gold < offer.removeCost || save.currentRun.deck.length < 2) return;
    if (!save.currentRun.deck.some((card) => card.uid === uidToRemove)) return;
    persist(runSnapshot({
      ...save,
      currentRun: {
        ...save.currentRun,
        gold: save.currentRun.gold - offer.removeCost,
        deck: save.currentRun.deck.filter((card) => card.uid !== uidToRemove),
      },
    }, 'shop', { offer }));
  }

  function upgradeAtShop(uidToUpgrade: string) {
    if (!save.currentRun || !offer) return;
    const upgradeCost = offer.upgradeCost ?? 75;
    const target = save.currentRun.deck.find((card) => card.uid === uidToUpgrade);
    if (!target || target.upgraded || getCard(target.cardId).type === 'status' || save.currentRun.gold < upgradeCost) return;
    persist(runSnapshot({
      ...save,
      currentRun: {
        ...save.currentRun,
        gold: save.currentRun.gold - upgradeCost,
        cardsUpgraded: save.currentRun.cardsUpgraded + 1,
        deck: save.currentRun.deck.map((card) => (card.uid === uidToUpgrade ? { ...card, upgraded: true } : card)),
      },
    }, 'shop', { offer }));
  }

  function resetAll() {
    clearSave();
    const fresh = { account: DEFAULT_ACCOUNT, settings: DEFAULT_SETTINGS };
    setSaveState(fresh);
    setScreen('menu');
  }

  const run = save.currentRun;
  const activeNodeScreen = ['combat', 'shop', 'rest', 'event', 'reward', 'treasure'].includes(screen);

  return (
    <div className={`appShell ${save.settings.reducedMotion ? 'reducedMotion' : ''}`} style={{ ['--speed' as string]: save.settings.animationSpeed }}>
      {screen !== 'menu' && !activeNodeScreen && <button className="homeBtn" onClick={() => setScreen('menu')} type="button">Menu</button>}
      {run && !['menu', 'summary'].includes(screen) && (
        <RunStatusPanel run={run} combat={screen === 'combat' ? combat : undefined} deckOpen={deckOpen} onToggleDeck={() => setDeckOpen((open) => !open)} onUsePotion={screen !== 'combat' ? useRunPotion : undefined} canUsePotion={screen !== 'combat' ? potionWorksOutsideCombat : undefined} onDropPotion={screen === 'shop' ? dropRunPotion : undefined} />
      )}
      {screen === 'menu' && <MainMenu save={save} onNew={newRun} onContinue={continueRun} onScreen={setScreen} />}
      {screen === 'map' && run && currentMap && <MapView run={run} map={currentMap} onSelect={selectNode} />}
      {screen === 'combat' && combat && run && <CombatView combat={combat} potions={run.potions} potionSlots={run.potionSlots} onPlay={onPlay} onPotion={onPotion} onEndTurn={onEndTurn} />}
      {(screen === 'reward' || screen === 'treasure') && reward && <RewardScreen reward={reward} onPick={claimReward} onPickRelic={claimRelic} onSkip={() => claimReward()} />}
      {screen === 'shop' && run && offer && <ShopScreen run={run} offer={offer} onBuyCard={buyShopCard} onBuyPotion={buyShopPotion} onUsePotion={useRunPotion} canUsePotion={potionWorksOutsideCombat} onDropPotion={dropRunPotion} onRemove={removeAtShop} onUpgrade={upgradeAtShop} onLeave={leaveCurrentNode} />}
      {screen === 'rest' && run && <RestScreen run={run} onHeal={restHeal} onUpgrade={upgradeCard} onLeave={leaveCurrentNode} />}
      {screen === 'event' && event && <EventScreen event={event} onChoose={eventChoice} />}
      {screen === 'progression' && <ProgressionScreen account={save.account} onBack={() => setScreen('menu')} />}
      {screen === 'library' && <CardLibrary account={save.account} onBack={() => setScreen('menu')} />}
      {screen === 'settings' && <SettingsScreen settings={save.settings} onChange={(settings) => setSaveState(setSettings(save, settings))} onResetRun={() => persist({ ...save, currentRun: undefined, currentScreen: undefined, currentCombat: undefined, currentReward: undefined, currentOffer: undefined, currentEvent: undefined })} onResetAll={resetAll} onBack={() => setScreen('menu')} />}
      {screen === 'summary' && summary && <RunSummary {...summary} onDone={() => setScreen('menu')} />}
      {import.meta.env.DEV && run && (
        <div className="devTools">
          <button onClick={() => updateRun((r) => ({ ...r, gold: r.gold + 200 }))} type="button">+gold</button>
          <button onClick={() => updateRun((r) => ({ ...r, hp: r.maxHp }))} type="button">heal</button>
          <button onClick={() => combat && finishCombat({ ...combat, ended: 'victory', enemy: { ...combat.enemy, hp: 0 } })} type="button">win</button>
        </div>
      )}
    </div>
  );
}
