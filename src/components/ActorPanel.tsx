import type { Actor, Enemy, EnemyMove } from '../game/types';

const statusLabels: Record<string, string> = {
  strength: 'STR',
  guard: 'GRD',
  poison: 'PSN',
  burn: 'BRN',
  bleed: 'BLD',
  weak: 'WEK',
  vulnerable: 'VUL',
  frail: 'FRL',
  focus: 'FOC',
  thorn: 'THR',
  regen: 'REG',
};

const statusText: Record<string, string> = {
  strength: 'Strength: outgoing attack damage increases by this amount.',
  guard: 'Guard: block cards gain this much extra block.',
  poison: 'Poison: loses HP equal to the stack at the start of your turn, then poison drops by 1.',
  burn: 'Burn: loses HP equal to the stack at the start of your turn, then burn drops by 1.',
  bleed: 'Bleed: loses HP equal to the stack at the start of your turn, then bleed drops by 1.',
  weak: 'Weak: currently makes incoming enemy damage harsher while active.',
  vulnerable: 'Vulnerable: takes 50% more attack damage while active.',
  frail: 'Frail: gains 25% less block while active.',
  focus: 'Focus: improves poison and burn applications.',
  thorn: 'Thorn: damages attackers after they hit.',
  regen: 'Regen: reserved recovery status.',
};

function intentTone(move: EnemyMove) {
  if (move.damage && move.status) return 'mixed';
  if (move.damage) return 'attackIntent';
  if (move.block || move.selfStatus) return 'defendIntent';
  if (move.status || move.junk) return 'debuffIntent';
  return 'mixed';
}

function intentTitle(move: EnemyMove) {
  if (move.damage && move.status) return 'Attack + Debuff';
  if (move.damage) return 'Attack';
  if (move.block) return 'Defend';
  if (move.status || move.junk) return 'Debuff';
  if (move.selfStatus) return 'Power Up';
  return 'Intent';
}

function IntentPanel({ enemy }: { enemy: Enemy }) {
  const move = enemy.intent;
  const hits = move.hits ?? 1;
  return (
    <div className={`intentPanel ${intentTone(move)}`}>
      <span className="intentLabel">Enemy intent</span>
      <strong>{intentTitle(move)}</strong>
      <div className="intentChips">
        {move.damage && <span className="intentChip damageIntent">{move.damage}{hits > 1 ? ` x ${hits}` : ''} damage</span>}
        {move.block && <span className="intentChip blockIntent">{move.block} block</span>}
        {move.status && <span className="intentChip statusIntent">{statusLabels[move.status] ?? move.status} {move.statusAmount}</span>}
        {move.selfStatus && <span className="intentChip statusIntent">Self {statusLabels[move.selfStatus] ?? move.selfStatus} {move.selfStatusAmount}</span>}
        {move.junk && <span className="intentChip statusIntent">Adds junk</span>}
      </div>
      <em>{move.intent}</em>
    </div>
  );
}

export default function ActorPanel({ actor, enemy }: { actor: Actor; enemy?: Enemy }) {
  const hpPct = Math.max(0, (actor.hp / actor.maxHp) * 100);
  return (
    <section className={`actorPanel ${enemy?.boss ? 'bossPanel' : ''}`}>
      <div className="actorTop">
        <div>
          <h3>{actor.name}</h3>
        </div>
        <strong>{Math.max(0, actor.hp)} / {actor.maxHp}</strong>
      </div>
      <div className="hpBar"><span style={{ width: `${hpPct}%` }} /></div>
      {enemy && <IntentPanel enemy={enemy} />}
      <div className="actorStats">
        <span className="blockBadge">Block {actor.block}</span>
        {Object.entries(actor.statuses).map(([key, value]) => (
          <span className="statusBadge" key={key} title={statusText[key] ?? key}>{statusLabels[key] ?? key}: {value}</span>
        ))}
      </div>
      {enemy && <div className="enemySigil"><span /></div>}
    </section>
  );
}
