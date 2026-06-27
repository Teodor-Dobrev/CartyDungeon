import { useState } from 'react';
import CardView from './CardView';
import { getCard } from '../game/cards';
import { cardPrice, potionPrice } from '../game/shop';
import type { Potion, RunState, ShopOffer } from '../game/types';

export default function ShopScreen({
  run,
  offer,
  onBuyCard,
  onBuyPotion,
  onUsePotion,
  canUsePotion,
  onDropPotion,
  onRemove,
  onUpgrade,
  onLeave,
}: {
  run: RunState;
  offer: ShopOffer;
  onBuyCard: (id: string) => void;
  onBuyPotion: (id: string) => void;
  onUsePotion: (index: number) => void;
  canUsePotion: (potion: Potion) => boolean;
  onDropPotion: (index: number) => void;
  onRemove: (uid: string) => void;
  onUpgrade: (uid: string) => void;
  onLeave: () => void;
}) {
  const [removing, setRemoving] = useState(false);
  const [sharpening, setSharpening] = useState(false);
  const [sharpenUid, setSharpenUid] = useState<string | undefined>();
  const canRemove = run.gold >= offer.removeCost && run.deck.length > 1;
  const upgradeCost = offer.upgradeCost ?? 75;
  const sharpenable = run.deck.filter((deckCard) => !deckCard.upgraded && getCard(deckCard.cardId).type !== 'status');
  const selectedSharpen = sharpenable.find((deckCard) => deckCard.uid === sharpenUid) ?? sharpenable[0];
  const canSharpen = run.gold >= upgradeCost && sharpenable.length > 0;

  return (
    <main className="panelScreen">
      <section className="widePanel">
        <div className="splitHeader"><h2>Jar Market</h2><strong>{run.gold} gold</strong></div>
        <h3>Cards</h3>
        <div className="cardRow shopCards">
          {offer.cards.map((card) => {
            const price = cardPrice(card);
            const canBuy = run.gold >= price;
            return (
              <div key={card.id} className={`shopItem ${canBuy ? 'canBuy' : 'cannotBuy'}`}>
                <CardView card={card} compact playable={canBuy} onClick={() => canBuy && onBuyCard(card.id)} />
                <button className="buyBtn" onClick={() => onBuyCard(card.id)} disabled={!canBuy} type="button" title={canBuy ? `Buy ${card.name}` : `Need ${price - run.gold} more gold`}>
                  Buy {price}g
                </button>
              </div>
            );
          })}
        </div>
        <h3>Potions</h3>
        <div className="ownedPotionRow" aria-label="Current potions">
          <strong>Your belt</strong>
          {Array.from({ length: run.potionSlots }, (_, index) => {
            const potion = run.potions[index];
            if (!potion) return <span key={index} className="ownedPotion empty">Empty slot</span>;
            const usable = canUsePotion(potion);
            return (
              <div key={index} className={`ownedPotion ${potion.rarity}`} title={`${potion.name}: ${potion.description}`}>
                <b>{potion.name}</b>
                {usable ? <button onClick={() => onUsePotion(index)} type="button">Use</button> : <em>Combat only</em>}
                <button className="dropPotionBtn" onClick={() => onDropPotion(index)} type="button" title={`Drop ${potion.name} to free this slot`}>Drop</button>
              </div>
            );
          })}
        </div>
        <div className="shopPotions">
          {offer.potions.map((potion) => {
            const price = potionPrice(potion);
            const slotsFull = run.potions.length >= run.potionSlots;
            const canBuy = run.gold >= price && !slotsFull;
            return (
              <button
                key={potion.id}
                className={`shopPotion ${potion.rarity}`}
                onClick={() => onBuyPotion(potion.id)}
                disabled={!canBuy}
                title={slotsFull ? `Potion slots full. Use or drop a potion first.\n${potion.description}` : potion.description}
                type="button"
              >
                {potion.name} / {price}g
              </button>
            );
          })}
        </div>
        <div className="screenActions">
          <button className="ghostBtn" onClick={() => {
            setRemoving((open) => !open);
            setSharpening(false);
          }} disabled={!canRemove} type="button">
            {removing ? 'Cancel removal' : `Remove a card / ${offer.removeCost}g`}
          </button>
          {removing ? (
            <div className="removePicker" aria-label="Choose a card to remove">
              <div className="removePickerHeader">
                <strong>Choose one card to remove</strong>
                <span>{offer.removeCost}g service. You have {run.gold}g.</span>
              </div>
              <div className="removeDeckGrid">
                {run.deck.map((deckCard) => {
                  const card = getCard(deckCard.cardId);
                  return (
                    <button
                      key={deckCard.uid}
                      className={`removeCardChoice ${card.rarity}`}
                      onClick={() => {
                        onRemove(deckCard.uid);
                        setRemoving(false);
                      }}
                      type="button"
                      title={`Remove ${card.name}${deckCard.upgraded ? '+' : ''} from your deck`}
                    >
                      <b>{card.name}{deckCard.upgraded ? '+' : ''}</b>
                      <em>{card.type} / {card.rarity}</em>
                      <p>{deckCard.upgraded ? card.upgradedDescription : card.description}</p>
                      <span>Remove</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}
          <button className="ghostBtn" onClick={() => {
            setSharpening((open) => !open);
            setRemoving(false);
            if (!sharpenUid) setSharpenUid(selectedSharpen?.uid);
          }} disabled={!canSharpen} type="button">
            {sharpening ? 'Cancel sharpening' : `Sharpen a card / ${upgradeCost}g`}
          </button>
          {sharpening ? (
            <div className="shopSharpenPicker" aria-label="Choose a card to sharpen">
              <div className="removePickerHeader">
                <strong>Choose one card to sharpen</strong>
                <span>{upgradeCost}g service. You have {run.gold}g.</span>
              </div>
              {selectedSharpen ? (
                <div className="sharpenPreview shopSharpenPreview">
                  <div className="previewCopy">
                    <strong>{getCard(selectedSharpen.cardId).name}</strong>
                    <span>Preview the upgrade, then confirm. The card keeps its place in your deck.</span>
                  </div>
                  <div className="previewCards">
                    <div>
                      <em>Current</em>
                      <CardView deckCard={selectedSharpen} compact forceUpgraded={false} />
                    </div>
                    <div className="afterSharpenPreview">
                      <em>After sharpening</em>
                      <CardView deckCard={selectedSharpen} compact forceUpgraded />
                      <button
                        className="primaryBtn sharpenNowBtn"
                        onClick={() => {
                          onUpgrade(selectedSharpen.uid);
                          setSharpening(false);
                          setSharpenUid(undefined);
                        }}
                        type="button"
                      >
                        Sharpen now
                      </button>
                    </div>
                  </div>
                </div>
              ) : null}
              <div className="removeDeckGrid">
                {sharpenable.map((deckCard) => {
                  const card = getCard(deckCard.cardId);
                  return (
                    <button
                      key={deckCard.uid}
                      className={`removeCardChoice sharpenCardChoice ${deckCard.uid === selectedSharpen?.uid ? 'selected' : ''} ${card.rarity}`}
                      onClick={() => setSharpenUid(deckCard.uid)}
                      type="button"
                      title={`Preview ${card.name}+`}
                    >
                      <b>{card.name}</b>
                      <em>{card.type} / {card.rarity}</em>
                      <p>{card.description}</p>
                      <span>Preview</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}
          <button className="primaryBtn" onClick={onLeave} type="button">Leave</button>
        </div>
      </section>
    </main>
  );
}
