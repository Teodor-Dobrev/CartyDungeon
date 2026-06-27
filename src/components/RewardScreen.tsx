import CardView from './CardView';
import type { Relic, RewardBundle } from '../game/types';

function RelicChoice({ relic, onPick }: { relic: Relic; onPick: () => void }) {
  return (
    <button className={`relicChoice ${relic.tier}`} onClick={onPick} type="button" title={relic.description}>
      <span className="relicIcon">{relic.icon}</span>
      <strong>{relic.name}</strong>
      <em>{relic.tier} relic</em>
      <p>{relic.description}</p>
    </button>
  );
}

export default function RewardScreen({
  reward,
  onPick,
  onPickRelic,
  onSkip,
}: {
  reward: RewardBundle;
  onPick: (cardId?: string) => void;
  onPickRelic: (relic: Relic) => void;
  onSkip: () => void;
}) {
  const mustPickRelic = Boolean(reward.relics?.length);
  return (
    <main className="panelScreen">
      <section className="rewardPanel">
        <h2>Claim Spoils</h2>
        <p>Gold gained: {reward.gold}{reward.potion ? ` / Potion found: ${reward.potion.name}` : ''}</p>
        {reward.relics?.length ? (
          <>
            <h3>Choose one relic</h3>
            <div className="relicChoices">
              {reward.relics.map((relic) => <RelicChoice key={relic.id} relic={relic} onPick={() => onPickRelic(relic)} />)}
            </div>
          </>
        ) : null}
        <h3>Choose a card</h3>
        <div className="cardRow">
          {reward.cards.map((card) => <CardView key={card.id} card={card} playable={!mustPickRelic} onClick={() => !mustPickRelic && onPick(card.id)} />)}
        </div>
        <button className="ghostBtn" onClick={onSkip} disabled={mustPickRelic} title={mustPickRelic ? 'Choose one relic first' : 'Skip card rewards'} type="button">Skip cards</button>
      </section>
    </main>
  );
}
