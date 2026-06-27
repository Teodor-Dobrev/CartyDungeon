import { UNLOCKS, xpToNext } from '../game/progression';
import type { AccountState } from '../game/types';

export default function ProgressionScreen({ account, onBack }: { account: AccountState; onBack: () => void }) {
  return (
    <main className="panelScreen">
      <section className="widePanel">
        <div className="splitHeader"><h2>Progression</h2><button className="ghostBtn" onClick={onBack} type="button">Back</button></div>
        <p>Level {account.level} · XP {account.xp} · Next {xpToNext(account.level, account.xp)} · Best {account.bestScore}</p>
        <div className="unlockGrid">
          {UNLOCKS.map((unlock, index) => <div key={unlock} className={`unlock ${account.level >= index + 1 ? 'open' : ''}`}><strong>Level {index + 1}</strong><span>{unlock}</span></div>)}
        </div>
      </section>
    </main>
  );
}
