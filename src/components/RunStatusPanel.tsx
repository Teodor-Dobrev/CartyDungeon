import CardView from './CardView';
import { getCard } from '../game/cards';
import type { CombatState, Potion, Relic, RunState } from '../game/types';

function deckSummary(run: RunState) {
  const counts = run.deck.reduce<Record<string, number>>((acc, deckCard) => {
    const card = getCard(deckCard.cardId);
    const key = `${card.name}${deckCard.upgraded ? '+' : ''}`;
    acc[key] = (acc[key] ?? 0) + 1;
    return acc;
  }, {});
  return Object.entries(counts).map(([key, count]) => `${count}x ${key}`).join('\n');
}

function GoldIcon() {
  return (
    <svg className="topSvgIcon goldSvg" viewBox="0 0 32 32" aria-hidden="true">
      <ellipse cx="16" cy="19" rx="11" ry="6" fill="#b77924" />
      <ellipse cx="16" cy="14" rx="11" ry="6" fill="#ffd76a" stroke="#fff2a8" strokeWidth="1.4" />
      <path d="M8 15c4 3 12 3 16 0M11 11c3 2 7 2 10 0" stroke="#8b5318" strokeWidth="1.2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function EnergyIcon() {
  return (
    <svg className="topSvgIcon energySvg" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M18 2L7 18h8l-2 12l12-18h-8z" fill="#fff06a" stroke="#fff8bd" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M18 2L14 18h5l-6 12" stroke="#a66d11" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function PotionIcon({ potion }: { potion?: Potion }) {
  const fill = potion?.rarity === 'mythic' ? '#e8c86b' : potion?.rarity === 'rare' ? '#77b7ff' : potion?.rarity === 'uncommon' ? '#70d98b' : potion ? '#ff8f70' : '#2b303c';
  return (
    <svg className="potionSvg" viewBox="0 0 42 50" aria-hidden="true">
      <path d="M16 4h10v8l9 14c5 8 0 20-14 20S2 34 7 26l9-14z" fill="#10141f" stroke={potion ? '#f2efe6' : '#6f7482'} strokeWidth="2" />
      <path d="M11 29c4 4 15 4 20 0l2 5c1 6-4 10-12 10S8 40 9 34z" fill={fill} opacity={potion ? 0.92 : 0.35} />
      <path d="M15 11h12M14 5h14" stroke="#d8dcea" strokeWidth="2" strokeLinecap="round" />
      {potion && <circle cx="26" cy="35" r="3" fill="#fff" opacity="0.52" />}
    </svg>
  );
}

function RelicGlyph({ relic }: { relic: Relic }) {
  const stroke = relic.tier === 'boss' ? '#fff4a8' : '#e8c86b';
  const fill = relic.tier === 'boss' ? '#7c5d1e' : '#2d2838';
  const common = { fill: 'none', stroke, strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  const glyph = (() => {
    switch (relic.icon) {
      case 'sword': return <path d="M10 26L25 9l5-2l-2 5L13 29zM8 29l5-5M11 21l5 5" {...common} />;
      case 'shield': case 'aegis': return <path d="M16 5l12 5v9c0 8-6 13-12 16C10 32 4 27 4 19v-9zM16 10v20M8 17h16" {...common} />;
      case 'leaf': case 'seed': return <path d="M8 25C8 12 21 5 30 6C30 20 21 30 8 30C13 23 18 17 27 9" {...common} />;
      case 'flame': case 'spark': return <path d="M16 34C7 28 9 19 15 13C16 8 19 5 22 3C21 11 29 14 29 23C29 30 24 34 16 34zM17 30c5-4 0-8 4-13" {...common} />;
      case 'star': return <path d="M16 4l4 9l10 1l-7 7l2 10l-9-5l-9 5l2-10l-7-7l10-1z" {...common} />;
      case 'wall': return <path d="M5 12h22v18H5zM5 18h22M12 12v6M20 18v6M12 24v6" {...common} />;
      case 'drum': return <path d="M8 11c5-4 11-4 16 0v14c-5 4-11 4-16 0zM8 11c5 3 11 3 16 0M5 5l9 9M27 5l-9 9" {...common} />;
      case 'thorn': return <path d="M16 31V6M16 17L7 8M16 21l10-9M16 25L6 23M16 13l8-7" {...common} />;
      case 'mirror': return <path d="M10 4h12l6 6v15l-12 8L4 25V10zM10 12l11 11M23 10L9 24" {...common} />;
      case 'vial': return <path d="M13 4h6v9l8 14c2 4-2 7-11 7S3 31 5 27l8-14zM8 25c4 3 11 3 16 0" {...common} />;
      case 'cross': return <path d="M16 5v22M5 16h22M8 8l16 16M24 8L8 24" {...common} />;
      case 'card': case 'book': return <path d="M7 6h18v24H7zM12 12h8M12 18h8M12 24h5" {...common} />;
      case 'gem': return <path d="M16 4l11 9l-11 19L5 13zM5 13h22M11 13l5 19M21 13l-5 19" {...common} />;
      case 'thread': return <path d="M5 24C11 5 23 31 29 10M8 27c6 5 14 5 20-2" {...common} />;
      case 'gear': return <path d="M16 7v-4M16 33v-4M7 16H3M29 16h-4M9 9L6 6M26 26l-3-3M23 9l3-3M6 26l3-3M10 16a6 6 0 1 0 12 0a6 6 0 0 0-12 0z" {...common} />;
      case 'sun': return <path d="M16 4v5M16 23v5M4 16h5M23 16h5M7.5 7.5l3.5 3.5M21 21l3.5 3.5M24.5 7.5L21 11M11 21l-3.5 3.5M11 16a5 5 0 1 0 10 0a5 5 0 0 0-10 0z" {...common} />;
      case 'key': return <path d="M12 20a7 7 0 1 1 6-6l10 10v5h-5v-4h-4v-4zM10 14h.1" {...common} />;
      case 'heart': return <path d="M16 30C4 20 5 9 12 8c4 0 4 4 4 4s0-4 4-4c7 1 8 12-4 22z" {...common} />;
      case 'banner': return <path d="M8 5v27M10 6h17l-4 7l4 7H10z" {...common} />;
      case 'battery': return <path d="M9 8h14v5h3v13H6V13h3zM15 12l-4 8h5l-3 7l8-10h-5l3-5" {...common} />;
      default: return <path d="M16 4l10 10l-10 18L6 14zM16 4v28M6 14h20" {...common} />;
    }
  })();

  return (
    <svg className="relicSvg" viewBox="0 0 32 36" aria-hidden="true">
      <path d="M16 2l13 8v16l-13 8l-13-8V10z" fill={fill} stroke={stroke} strokeOpacity="0.55" />
      {glyph}
    </svg>
  );
}

export default function RunStatusPanel({
  run,
  combat,
  deckOpen,
  onToggleDeck,
  onUsePotion,
  canUsePotion,
  onDropPotion,
}: {
  run: RunState;
  combat?: CombatState;
  deckOpen: boolean;
  onToggleDeck: () => void;
  onUsePotion?: (index: number) => void;
  canUsePotion?: (potion: Potion) => boolean;
  onDropPotion?: (index: number) => void;
}) {
  const hpPct = Math.max(0, (run.hp / run.maxHp) * 100);
  return (
    <>
      <aside className="runStatusPanel" aria-label="Current run status">
        <div className="runTopLine">
          <div className="runStatusHeader">
            <strong title="Your current hero for this run.">{run.hero}</strong>
            <span title="Current act.">Act {run.act}</span>
          </div>
          <div className="miniHp" title={`Current HP: ${run.hp} / ${run.maxHp}`}>
            <span style={{ width: `${hpPct}%` }} />
            <b>{run.hp}/{run.maxHp} HP</b>
          </div>
          <div className="runQuickStats">
            <span className="iconStat" title="Gold available for shops and events."><GoldIcon /> <b>{run.gold}</b></span>
            <span className="iconStat" title="Base energy restored each turn before bonuses."><EnergyIcon /> <b>{run.energyBase}</b></span>
            <button title={`Open deck viewer. Press D as a shortcut.\n${deckSummary(run)}`} onClick={onToggleDeck} type="button">Deck <b>{run.deck.length}</b></button>
            <div className="topPotionSlots" title="Potion slots. Hover each bottle for the potion effect.">
              {Array.from({ length: run.potionSlots }, (_, index) => {
                const potion = run.potions[index];
                const usable = potion && onUsePotion && (!canUsePotion || canUsePotion(potion));
                return (
                  <span key={index} className={`topPotion ${potion ? potion.rarity : 'empty'}`} title={potion ? `${potion.name}: ${potion.description}` : 'Empty potion slot'}>
                    <PotionIcon potion={potion} />
                    {usable ? <button className="usePotionMini" onClick={() => onUsePotion(index)} type="button" title={`Use ${potion.name}`}>Use</button> : null}
                    {potion && onDropPotion ? <button className="dropPotionMini" onClick={() => onDropPotion(index)} type="button" title={`Drop ${potion.name}`}>x</button> : null}
                  </span>
                );
              })}
            </div>
            <div className="topRelics" title="Current relics. Hover each relic for details.">
              {run.relics.length ? run.relics.map((relic) => (
                <span key={relic.id} className={`topRelic ${relic.tier}`} title={`${relic.name}: ${relic.description}`}>
                  <RelicGlyph relic={relic} />
                </span>
              )) : <span className="noRelicTop" title="No relics yet. Elites, bosses, and caches award relic choices.">No relics</span>}
            </div>
          </div>
        </div>
        <details className="runDetails">
          <summary title="Open detailed run information, potions, relics, and combat piles.">Run details</summary>
          <div className="runDetailsGrid">
            <div className="runInfoGrid">
              <span title="Cards upgraded this run.">Upgrades <b>{run.cardsUpgraded}</b></span>
              <span title="Normal battles won this run.">Battles <b>{run.defeatedEnemies}</b></span>
              <span title="Elite battles won this run.">Elites <b>{run.defeatedElites}</b></span>
              <span title="Bosses defeated this run.">Bosses <b>{run.defeatedBosses}</b></span>
              <span title="Total gold earned this run, used for scoring.">Earned <b>{run.goldEarned}</b></span>
            </div>
            {combat ? (
              <div className="runPileGrid">
                <span title="Cards left before your discard pile is shuffled into a new draw pile.">Draw <b>{combat.drawPile.length}</b></span>
                <span title="Cards waiting to be shuffled back into the draw pile.">Discard <b>{combat.discardPile.length}</b></span>
                <span title="Cards removed from this combat.">Exhaust <b>{combat.exhaustPile.length}</b></span>
                <span title="Cards played this turn. Some cards and relics care about this count.">Combo <b>{combat.combo}</b></span>
              </div>
            ) : null}
            <div className="runPotions" title="Potion slots. Hover each potion for its exact effect.">
              {Array.from({ length: run.potionSlots }, (_, index) => {
                const potion = run.potions[index];
                const usable = potion && onUsePotion && (!canUsePotion || canUsePotion(potion));
                return (
                  <span key={index} className={potion ? potion.rarity : 'empty'} title={potion ? `${potion.name}: ${potion.description}` : 'Empty potion slot'}>
                    <PotionIcon potion={potion} />
                    {potion ? potion.name : 'Empty'}
                    {usable ? <button className="usePotionBtn" onClick={() => onUsePotion(index)} type="button">Use</button> : null}
                    {potion && onDropPotion ? <button className="dropPotionBtn" onClick={() => onDropPotion(index)} type="button">Drop</button> : null}
                  </span>
                );
              })}
            </div>
            <div className="runRelics" title="Relics are permanent positive run modifiers. Hover each one for details.">
              {run.relics.length ? run.relics.map((relic) => (
                <span key={relic.id} className={relic.tier} title={`${relic.name}: ${relic.description}`}><RelicGlyph relic={relic} /> {relic.name}</span>
              )) : <em title="No relics yet. Elites, bosses, and caches can award relic choices.">No relics</em>}
            </div>
          </div>
        </details>
      </aside>

      {deckOpen ? (
        <div className="deckOverlay" role="dialog" aria-label="Current deck">
          <section className="deckModal">
            <div className="splitHeader">
              <div>
                <h2>Current Deck</h2>
                <p>{run.deck.length} cards. Hover any card for its rules text.</p>
              </div>
              <button className="ghostBtn" onClick={onToggleDeck} type="button">Close</button>
            </div>
            <div className="deckStats">
              {(['attack', 'skill', 'utility', 'power', 'status'] as const).map((type) => (
                <span key={type} title={`Number of ${type} cards in your current deck.`}>{type}: <b>{run.deck.filter((deckCard) => getCard(deckCard.cardId).type === type).length}</b></span>
              ))}
            </div>
            <div className="libraryGrid deckGrid">
              {run.deck.map((deckCard) => <CardView key={deckCard.uid} deckCard={deckCard} compact />)}
            </div>
          </section>
        </div>
      ) : null}
    </>
  );
}
