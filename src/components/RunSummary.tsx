export default function RunSummary({ score, victory, onDone }: { score: number; victory: boolean; onDone: () => void }) {
  return (
    <main className="panelScreen">
      <section className="eventPanel summaryPanel">
        <h2>{victory ? 'Crown Quieted' : 'Run Ended'}</h2>
        <p>Score earned: {score}</p>
        <p>Account XP has been updated and future reward pools may now include new tools.</p>
        <button className="primaryBtn" onClick={onDone} type="button">Return to Menu</button>
      </section>
    </main>
  );
}
