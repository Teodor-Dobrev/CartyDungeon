import { useMemo, useState } from 'react';
import CardView from './CardView';
import { getCard } from '../game/cards';
import type { RunState } from '../game/types';

export default function RestScreen({ run, onHeal, onUpgrade, onLeave }: { run: RunState; onHeal: () => void; onUpgrade: (uid: string) => void; onLeave: () => void }) {
  const sharpenable = useMemo(() => run.deck.filter((dc) => !dc.upgraded && getCard(dc.cardId).type !== 'status'), [run.deck]);
  const [previewUid, setPreviewUid] = useState(sharpenable[0]?.uid);
  const previewCard = sharpenable.find((dc) => dc.uid === previewUid) ?? sharpenable[0];

  return (
    <main className="panelScreen">
      <section className="widePanel">
        <h2>Rest Site</h2>
        <p>Recover strength or sharpen one card before pressing on. Click a card to preview it, then confirm with Sharpen now.</p>
        <div className="screenActions">
          <button className="primaryBtn" onClick={onHeal} type="button">Heal {Math.ceil(run.maxHp * 0.3)} HP</button>
          <button className="ghostBtn" onClick={onLeave} type="button">Leave</button>
        </div>
        {previewCard ? (
          <div className="sharpenPreview">
            <div className="previewCopy">
              <strong>{getCard(previewCard.cardId).name}</strong>
              <span>Clicking this card will replace its base text with the sharpened version.</span>
            </div>
            <div className="previewCards">
              <div>
                <em>Current</em>
                <CardView deckCard={previewCard} compact forceUpgraded={false} />
              </div>
              <div className="afterSharpenPreview">
                <em>After sharpening</em>
                <CardView deckCard={previewCard} compact forceUpgraded />
                <button className="primaryBtn sharpenNowBtn" onClick={() => onUpgrade(previewCard.uid)} type="button">
                  Sharpen now
                </button>
              </div>
            </div>
          </div>
        ) : <p>No cards in this deck can be sharpened right now.</p>}
        <div className="cardRow shopCards sharpenChoices">
          {sharpenable.map((dc) => (
            <span key={dc.uid} className={dc.uid === previewCard?.uid ? 'selectedSharpenChoice' : ''}>
              <CardView deckCard={dc} compact onClick={() => setPreviewUid(dc.uid)} />
            </span>
          ))}
        </div>
      </section>
    </main>
  );
}
