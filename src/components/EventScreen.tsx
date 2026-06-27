import type { GameEvent } from '../game/types';

export default function EventScreen({ event, onChoose }: { event: GameEvent; onChoose: (index: number) => void }) {
  return (
    <main className="panelScreen">
      <section className="eventPanel">
        <h2>{event.name}</h2>
        <p>{event.text}</p>
        <div className="eventOptions">
          {event.options.map((option, index) => <button key={option.label} onClick={() => onChoose(index)} type="button"><strong>{option.label}</strong><span>{option.detail}</span></button>)}
        </div>
      </section>
    </main>
  );
}
