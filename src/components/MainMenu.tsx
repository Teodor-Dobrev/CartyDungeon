import type { SaveState } from '../game/types';

export default function MainMenu({ save, onNew, onContinue, onScreen }: { save: SaveState; onNew: () => void; onContinue: () => void; onScreen: (screen: 'progression' | 'library' | 'settings') => void }) {
  return (
    <main className="menuScreen">
      <section className="heroPanel">
        <div>
          <p className="eyebrow">single-player arcane deck expedition</p>
          <h1>Carty Dungeon</h1>
          <p>Draft cards, read enemy intent, choose dangerous routes, and carry account unlocks into deeper runs.</p>
        </div>
        <div className="menuActions">
          <button className="primaryBtn" onClick={onNew} type="button">New Run</button>
          <button className="ghostBtn" onClick={onContinue} disabled={!save.currentRun} type="button">Continue Run</button>
          <button className="ghostBtn" onClick={() => onScreen('progression')} type="button">Progression</button>
          <button className="ghostBtn" onClick={() => onScreen('library')} type="button">Card Library</button>
          <button className="ghostBtn" onClick={() => onScreen('settings')} type="button">Settings</button>
        </div>
      </section>
    </main>
  );
}
