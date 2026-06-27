import { getCard } from '../game/cards';
import type { Card, DeckCard } from '../game/types';
import CardArt from './CardArt';

interface Props {
  card?: Card;
  deckCard?: DeckCard;
  playable?: boolean;
  compact?: boolean;
  forceUpgraded?: boolean;
  onClick?: () => void;
}

export default function CardView({ card: directCard, deckCard, playable = true, compact, forceUpgraded, onClick }: Props) {
  const card = directCard ?? (deckCard ? getCard(deckCard.cardId) : undefined);
  if (!card) return null;
  const upgraded = forceUpgraded ?? deckCard?.upgraded;
  return (
    <button
      className={`card ${card.type} ${card.rarity} ${playable ? '' : 'disabled'} ${compact ? 'compact' : ''} ${upgraded ? 'sharpened' : ''}`}
      onClick={onClick}
      title={upgraded ? card.upgradedDescription : card.description}
      type="button"
    >
      <span className="cardInner">
        <span className="cardCost">{card.cost}</span>
        <span className="cardName">{card.name}{upgraded ? '+' : ''}</span>
        <span className="cardArt"><CardArt card={card} upgraded={upgraded} /></span>
        <span className="cardType">{card.type} / {card.rarity}</span>
        <span className="cardText">{upgraded ? card.upgradedDescription : card.description}</span>
      </span>
    </button>
  );
}
