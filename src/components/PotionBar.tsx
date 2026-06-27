import type { Potion } from '../game/types';

export default function PotionBar({ potions, slots, onUse }: { potions: Potion[]; slots: number; onUse: (index: number) => void }) {
  return (
    <div className="potionBar">
      {Array.from({ length: slots }, (_, i) => {
        const potion = potions[i];
        return (
          <button key={i} className={`potion ${potion ? potion.rarity : 'empty'}`} onClick={() => potion && onUse(i)} disabled={!potion} title={potion?.description ?? 'Empty potion slot'} type="button">
            {potion ? potion.name.split(' ').map((w) => w[0]).join('') : '+'}
          </button>
        );
      })}
    </div>
  );
}
