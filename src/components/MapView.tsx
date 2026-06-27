import { ACTS } from '../game/constants';
import type { ActMap, MapNode, RunState } from '../game/types';

const labels: Record<MapNode['type'], string> = {
  battle: 'Battle',
  elite: 'Elite',
  rest: 'Rest',
  shop: 'Shop',
  event: 'Event',
  treasure: 'Cache',
  boss: 'Boss',
};

function outcomeLines(type: MapNode['type']) {
  if (type === 'battle') {
    return ['On win:', '18-39 gold', 'Pick 1 of 3 cards', '28% potion chance'];
  }
  if (type === 'elite') {
    return ['On win:', '43-64 gold', 'Pick 1 of 4 cards', 'Pick 1 normal relic', '55% potion chance'];
  }
  if (type === 'boss') {
    return ['On win:', '43-64 gold', 'Pick 1 of 4 cards', 'Pick 1 boss relic', 'Advance act'];
  }
  if (type === 'treasure') {
    return ['Clear reward:', '55-99 gold', 'Guaranteed potion', 'Pick 1 normal relic', 'Rare card choices'];
  }
  if (type === 'shop') return ['Market:', 'Buy cards', 'Buy potions', 'Remove a basic card'];
  if (type === 'rest') return ['Rest site:', 'Heal 30% max HP', 'or upgrade a card'];
  if (type === 'event') return ['Event:', 'Choose 1 outcome', 'Can grant cards, gold, healing, upgrades, removals, or potions'];
  return [];
}

function outcomeTitle(node: MapNode) {
  return `${labels[node.type]} depth ${node.depth + 1}\n${outcomeLines(node.type).join('\n')}`;
}

function NodeIcon({ type }: { type: MapNode['type'] }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <svg className="mapNodeIcon" viewBox="0 0 42 42" aria-hidden="true">
      <circle cx="21" cy="21" r="18" className="nodeIconBack" />
      {type === 'battle' && (
        <g>
          <path d="M12 31L29 9l4-1l-1 4L15 34z" {...common} />
          <path d="M11 34l6-6M16 25l5 5" {...common} />
        </g>
      )}
      {type === 'elite' && (
        <g>
          <path d="M21 6l4 10l10 1l-8 7l3 11l-9-6l-9 6l3-11l-8-7l10-1z" {...common} />
          <path d="M21 16v8" {...common} />
        </g>
      )}
      {type === 'rest' && (
        <g>
          <path d="M11 29c4-5 16-5 20 0" {...common} />
          <path d="M15 24c-4-8 4-12 6-18c1 7 9 9 6 18c-3-4-7-6-12 0z" fill="currentColor" opacity="0.5" />
        </g>
      )}
      {type === 'shop' && (
        <g>
          <path d="M10 17h22l-3 18H13z" {...common} />
          <path d="M15 17c0-8 12-8 12 0M15 25h12" {...common} />
        </g>
      )}
      {type === 'event' && (
        <g>
          <path d="M20 8h3l-1 17h-3z" fill="currentColor" />
          <circle cx="20.5" cy="31" r="2.8" fill="currentColor" />
          <path d="M10 13c4-5 9-6 14-3M32 29c-4 4-10 5-15 3" {...common} opacity="0.55" />
        </g>
      )}
      {type === 'treasure' && (
        <g>
          <path d="M10 18h22v15H10zM13 18c2-9 14-9 16 0" {...common} />
          <path d="M10 24h22M21 18v15" {...common} />
          <circle cx="21" cy="25" r="2" fill="currentColor" />
        </g>
      )}
      {type === 'boss' && (
        <g>
          <path d="M9 28l3-14l7 8l3-13l5 13l7-8l-1 14z" {...common} />
          <path d="M10 33h23M21 18v10" {...common} />
        </g>
      )}
    </svg>
  );
}

export default function MapView({ run, map, onSelect }: { run: RunState; map: ActMap; onSelect: (node: MapNode) => void }) {
  return (
    <main className="mapScreen">
      <header className="screenHeader">
        <div>
          <h2>Act {run.act}: {ACTS[run.act - 1].theme}</h2>
          <p>Choose a connected route through twenty depths. Boss waits at the crown of the path.</p>
        </div>
      </header>
      <div className="mapGrid">
        {Array.from({ length: 20 }, (_, depth) => (
          <div className="mapDepth" key={depth}>
            <span className="depthMarker">{depth + 1}</span>
            {map.nodes.filter((node) => node.depth === depth).map((node) => (
              <button
                key={node.id}
                className={`mapNode ${node.type} ${node.available ? 'available' : ''} ${node.visited ? 'visited' : ''} ${node.id === run.currentNodeId ? 'pending' : ''}`}
                disabled={!node.available}
                onClick={() => onSelect(node)}
                title={outcomeTitle(node)}
                type="button"
              >
                <NodeIcon type={node.type} />
                <span>{labels[node.type]}</span>
                <span className="mapOutcome" role="tooltip">
                  {outcomeLines(node.type).map((line, index) => <em key={line} className={index === 0 ? 'outcomeTitle' : ''}>{line}</em>)}
                </span>
              </button>
            ))}
          </div>
        ))}
      </div>
    </main>
  );
}
