import ActorPanel from './ActorPanel';
import CardView from './CardView';
import PotionBar from './PotionBar';
import { getCard } from '../game/cards';
import type { CombatState, Potion } from '../game/types';

interface Props {
  combat: CombatState;
  potions: Potion[];
  potionSlots: number;
  onPlay: (uid: string) => void;
  onPotion: (index: number) => void;
  onEndTurn: () => void;
}

export default function CombatView({ combat, potions, potionSlots, onPlay, onPotion, onEndTurn }: Props) {
  return (
    <main className="combatScreen">
      <div className="combatTop">
        <ActorPanel actor={combat.player} />
        <div className="combatCenter">
          <div className="energyOrb" title="Current energy available this turn. Playing cards spends energy equal to their cost.">{combat.energy}</div>
          <div className="pileStats">
            <span title="Cards remaining in your draw pile. When empty, discard shuffles into draw.">Draw {combat.drawPile.length}</span>
            <span title="Played and discarded cards waiting to be shuffled back.">Discard {combat.discardPile.length}</span>
            <span title="Cards removed from this combat. Exhausted cards return after combat.">Exhaust {combat.exhaustPile.length}</span>
            <span title="Cards played this turn. Some cards, powers, and relics scale from this.">Combo {combat.combo}</span>
          </div>
          <div className="activePowers">
            {Object.entries(combat.powers).map(([id, stacks]) => {
              const card = getCard(id);
              return <span key={id} title={`${card.name}: ${card.description}`}>{card.name} {stacks > 1 ? stacks : ''}</span>;
            })}
          </div>
          {combat.relics.length ? (
            <div className="combatRelics">
              {combat.relics.map((relic) => <span key={relic.id} title={relic.description}>{relic.name}</span>)}
            </div>
          ) : null}
          <div className="statusGuide" aria-label="Status rules">
            <span title="Poison, burn, and bleed deal their stack as HP loss at the start of your turn, then drop by 1.">PSN/BRN/BLD tick next turn</span>
            <span title="Vulnerable targets take 50% more attack damage.">VUL +50% attack damage</span>
            <span title="Frail reduces block gained by 25%. Weak currently makes incoming enemy damage harsher.">FRL less block / WEK harsher hits</span>
          </div>
          <PotionBar potions={potions} slots={potionSlots} onUse={onPotion} />
          <button className="primaryBtn" onClick={onEndTurn} title="End your turn. Unretained hand cards discard, enemy acts, then you draw a new hand." type="button">End Turn</button>
        </div>
        <ActorPanel actor={combat.enemy} enemy={combat.enemy} />
      </div>
      <div className="floatingLayer">
        {combat.floating.map((fx) => <span key={fx.id} className={`floatText ${fx.tone} ${fx.side}`}>{fx.text}</span>)}
      </div>
      <div className="hand">
        {combat.hand.map((deckCard) => {
          const card = getCard(deckCard.cardId);
          return <CardView key={deckCard.uid} deckCard={deckCard} playable={combat.energy >= card.cost && card.type !== 'status'} onClick={() => onPlay(deckCard.uid)} />;
        })}
      </div>
    </main>
  );
}
