import { useState } from 'react';
import CardView from './CardView';
import { CARDS } from '../game/cards';
import type { AccountState } from '../game/types';

export default function CardLibrary({ account, onBack }: { account: AccountState; onBack: () => void }) {
  const [showSharpened, setShowSharpened] = useState(false);
  return (
    <main className="panelScreen">
      <section className="widePanel">
        <div className="splitHeader">
          <div>
            <h2>Card Library</h2>
            <p>{showSharpened ? 'Showing sharpened card text.' : 'Showing base card text.'} All playable cards can be sharpened once.</p>
          </div>
          <div className="libraryActions">
            <button className="ghostBtn" onClick={() => setShowSharpened((value) => !value)} type="button">
              {showSharpened ? 'Show base cards' : 'Show sharpened cards'}
            </button>
            <button className="ghostBtn" onClick={onBack} type="button">Back</button>
          </div>
        </div>
        <div className="libraryGrid">
          {CARDS.filter((card) => card.id !== 'static_noise').map((card) => <CardView key={card.id} card={card} playable={card.unlockLevel <= account.level} compact forceUpgraded={showSharpened} />)}
        </div>
      </section>
    </main>
  );
}
