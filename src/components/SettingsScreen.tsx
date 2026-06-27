import type { SettingsState } from '../game/types';

export default function SettingsScreen({ settings, onChange, onResetRun, onResetAll, onBack }: { settings: SettingsState; onChange: (settings: SettingsState) => void; onResetRun: () => void; onResetAll: () => void; onBack: () => void }) {
  return (
    <main className="panelScreen">
      <section className="eventPanel">
        <div className="splitHeader"><h2>Settings</h2><button className="ghostBtn" onClick={onBack} type="button">Back</button></div>
        <label>Animation speed <input type="range" min="0.5" max="1.5" step="0.1" value={settings.animationSpeed} onChange={(e) => onChange({ ...settings, animationSpeed: Number(e.target.value) })} /></label>
        <label><input type="checkbox" checked={settings.reducedMotion} onChange={(e) => onChange({ ...settings, reducedMotion: e.target.checked })} /> Reduced motion</label>
        <label><input type="checkbox" checked={settings.sound} onChange={(e) => onChange({ ...settings, sound: e.target.checked })} /> Sound placeholder</label>
        <button className="ghostBtn" onClick={onResetRun} type="button">Reset current run</button>
        <button className="dangerBtn" onClick={onResetAll} type="button">Reset progression</button>
      </section>
    </main>
  );
}
