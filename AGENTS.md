# AGENTS.md

This file is a handoff guide for any AI or human engineer continuing work on CartyDungeon.

## Project Summary

CartyDungeon is a single-player browser roguelike deckbuilding card game built with React, TypeScript, and Vite. It is fully client-side and saves all progress to `localStorage`. There is no backend and no paid/external asset pipeline.

The game is intentionally original. Do not reference, copy, name, imitate, or directly reproduce existing copyrighted deckbuilders, card names, UI text, bosses, relics, events, characters, maps, or assets. Generic public-domain concepts like turn-based card combat, deckbuilding, procedural maps, upgrades, shops, bosses, relic-like items, and roguelike progression are acceptable.

## Current Tech Stack

- React 19
- TypeScript 5.8
- Vite 7
- Plain CSS in `src/styles/global.css`
- Browser `localStorage` save system
- No backend
- No external art assets

Run commands:

```powershell
npm install
npm.cmd run dev
npm.cmd run build
```

On Windows PowerShell, prefer `npm.cmd` because `npm.ps1` may be blocked by execution policy.

The dev server uses:

```text
http://127.0.0.1:5173
```

## Important Acceptance Rule

Before handing back changes, run:

```powershell
npm.cmd run build
```

If the dev server is expected to be running, a quick smoke check can be:

```powershell
Invoke-WebRequest -Uri http://127.0.0.1:5173 -UseBasicParsing | Select-Object -ExpandProperty StatusCode
```

## File Structure

Top-level:

- `package.json`: scripts and dependencies.
- `vite.config.ts`: Vite setup.
- `index.html`: app shell.
- `src/main.tsx`: React root.
- `src/App.tsx`: central orchestration of screens, run state, persistence, transitions, combat callbacks, shops, events, rewards, run summary.
- `src/styles/global.css`: all styling, animation, layout, cards, map, shop, rest, combat, panels.

Core game modules:

- `src/game/types.ts`: all shared TypeScript model types.
- `src/game/constants.ts`: global constants, acts, save key, XP level thresholds, hand limits.
- `src/game/cards.ts`: card definitions, starter deck, card lookup, description helper.
- `src/game/combatEngine.ts`: deterministic combat rules, draw/discard/exhaust, card play, potion effects, status ticks, power/relic hooks, end turn.
- `src/game/enemies.ts`: normal enemies, elites, bosses.
- `src/game/potions.ts`: potion definitions.
- `src/game/relics.ts`: relic definitions, relic choices, pickup side effects.
- `src/game/mapGenerator.ts`: procedural 4-act branching map.
- `src/game/rewards.ts`: battle, treasure, card, potion, and shop offer generation.
- `src/game/shop.ts`: card/potion pricing and buy helpers.
- `src/game/saveSystem.ts`: `localStorage` load/save/account settings helpers.
- `src/game/scoring.ts`: run scoring.
- `src/game/events.ts`: random events.
- `src/game/progression.ts`: progression/unlock display data.
- `src/game/utils.ts`: random choice/shuffle/range/clamp/uid helpers.

Components:

- `MainMenu.tsx`: new/continue/progression/library/settings navigation.
- `MapView.tsx`: 20-depth act map, SVG node icons, node outcome hover tooltips.
- `CombatView.tsx`: combat layout, hand, piles, powers, relics, potion bar, end turn.
- `ActorPanel.tsx`: player/enemy HP, block, statuses, enemy intent.
- `CardView.tsx`: shared card visual.
- `CardArt.tsx`: original generated SVG-like card art based on card data.
- `PotionBar.tsx`: combat potion buttons.
- `RunStatusPanel.tsx`: top HUD, HP/gold/energy/deck/potions/relics/details/deck modal.
- `RewardScreen.tsx`: cards/relic rewards after fights/treasure.
- `ShopScreen.tsx`: market cards, potions, potion belt management, card removal, paid sharpening.
- `RestScreen.tsx`: heal or free sharpen with current-vs-after preview and confirmation.
- `EventScreen.tsx`: random event choices.
- `ProgressionScreen.tsx`: account progress/unlocks.
- `CardLibrary.tsx`: base/sharpened card library toggle.
- `SettingsScreen.tsx`: animation speed, reduced motion, sound placeholder, reset run/progression.
- `RunSummary.tsx`: end-run score summary.

## State Model

`SaveState` in `src/game/types.ts` currently stores:

- `account`
- `settings`
- `currentRun`
- `currentScreen`
- `currentCombat`
- `currentReward`
- `currentOffer`
- `currentEvent`

This is important. Earlier versions only saved `currentRun`, which caused F5/refresh to lose active combat state and regenerate different cards/enemies. Do not regress this.

The app intentionally starts on the main menu after refresh. `Continue Run` should restore the active run screen:

- `combat`: exact combat snapshot
- `reward` or `treasure`: exact reward choices
- `shop`: exact shop offer
- `event`: exact event
- `rest`: rest screen
- fallback: map

`App.tsx` has a `runSnapshot(...)` helper that records one active screen and clears inactive screen-specific data. Use it whenever adding new run screens or transitions.

## Current Gameplay Systems

### Run

The player starts as `Wayfarer` with:

- 72 max HP
- 3 base energy
- 80 gold
- 3 potion slots
- one starting potion
- starter deck from `STARTER_DECK`
- generated maps for 4 acts

### Acts and Map

There are 4 acts. Each act has 20 depths. Depth 19 is boss, depth 18 is rest, depth 0 is battle. Other depths use weighted node distribution.

Node labels:

- `battle`: shown as Battle
- `elite`: Elite
- `rest`: Rest
- `shop`: Shop
- `event`: Event
- `treasure`: Cache
- `boss`: Boss

Map nodes include SVG icons and hover outcomes in `MapView.tsx`.

Important map bug already fixed: selecting a node should not mark it visited. Only completion should mark it visited through `completeCurrentNode(...)` and `markVisited(...)`.

### Combat

Combat state stores:

- player actor
- enemy actor
- draw pile
- hand
- discard pile
- exhaust pile
- energy
- turn
- combo
- generated cards count
- active powers
- relics
- log
- floating text
- ended state

Combat rules live in `combatEngine.ts`. Try to keep combat logic there and avoid duplicating rules in components.

Known combat rules:

- Draw 5 at start of turn.
- Max hand size and generated-card limits are in constants.
- End turn discards non-retained cards, enemy acts, debuffs decrement, next turn starts, status ticks occur, and cards draw.
- Enemy block resets at the start of `executeEnemyMove(...)`.
- Player block resets at start of player turn except block from powers/relics added there.
- Poison, burn, and bleed tick together at start-turn status tick, deal stack amount as HP loss, then each stack drops by 1.
- Vulnerable increases attack damage taken by the enemy by 50%.
- Frail reduces player block gained by 25%.
- Current weak implementation makes incoming enemy damage harsher, not player outgoing damage weaker.

Card play:

- All cards are click-to-play.
- Current combat has one enemy, so targeted cards do not require a separate target selection.
- Status cards are unplayable.
- Power cards add to `combat.powers`.
- Sharpened power cards count as 2 stacks when played or auto-activated.

### Cards and Sharpening

`DeckCard.upgraded` is the sharpen state.

UI convention:

- Do not show the word `Sharpened` as a badge on cards.
- Upgraded/sharpened cards are indicated by `+` in the card name and the yellow/gold card border.
- `CardView` supports `forceUpgraded` for previews and Card Library comparison.

All playable card types can be sharpened:

- attack
- skill
- utility
- power

Status/junk cards like `Static Noise` should not be sharpenable.

Sharpening locations:

- Rest Site: free, one card, current-vs-after preview, click candidate then confirm with `Sharpen now`.
- Jar Market: paid service, currently 75g, current-vs-after preview, confirm with `Sharpen now`.

Market sharpening is separate from removal.

### Shop / Jar Market

Shop offer is generated in `rewards.ts`:

- 7 card offers
- up to 4 potion offers
- `removeCost`: 50
- `upgradeCost`: 75

Shop functionality:

- buy cards
- buy potions
- show current potion belt
- use eligible out-of-combat potions
- drop potions to free a slot
- remove any chosen card from deck
- sharpen any eligible unsharpened card

Older saved shop offers may not have `upgradeCost`, so `ShopScreen.tsx` and `App.tsx` use fallback `75`. Preserve this compatibility unless a save migration is added.

### Pricing

Card prices are not flat. `cardPrice(...)` in `shop.ts` computes price from:

- rarity
- type
- cost
- exhaust/retain
- effect strength
- draw/energy/status/heal/temp card/scaling/combo effects

This was introduced because all common cards looked like 55g. Keep prices meaningful and readable.

Potion prices are explicit on potion definitions.

### Potions

Potions live in `potions.ts`.

Combat potions use `usePotion(...)` in `combatEngine.ts`.

Some potions can be used outside combat through `App.useRunPotion(...)`:

- healing
- gold gain
- refill jars

Combat-only potions should not be usable outside combat because damage/block/draw/energy/status effects need combat state.

Special refill potions:

- `jar_rain`: fills empty potion slots with random non-refill potions.
- `royal_jar_rain`: fills empty potion slots with rare/mythic non-refill potions.

### Relics

Relics live in `relics.ts`.

Rewards:

- Elites award normal relic choice.
- Bosses award boss relic choice.
- Caches/treasures award normal relic choice.
- Player picks 1 of 3 where available.

All relics should remain positive and useful.

Relic effects are mostly implemented as hooks/checks in `combatEngine.ts` and some immediate pickup effects in `applyRelicPickup(...)`.

Examples:

- extra energy
- start with strength/block/thorns
- stronger poison/burn/bleed
- auto-activate powers
- extra draw
- extra potion slot
- max HP

### Rewards

Battle rewards:

- normal battle: gold, 3 card choices, potion chance
- elite: more gold, 4 card choices, normal relic, higher potion chance
- boss: more gold, 4 card choices, boss relic, act advance

Treasure/cache rewards:

- gold
- guaranteed potion
- normal relic choice
- rare card choices

After winning a battle, the player should see reward outcomes and choose cards/relics before the map node is completed.

### Progression

Account state stores:

- XP
- level
- best score
- total runs
- total victories
- unlocked list

XP level is computed from `XP_LEVELS` in constants through `levelForXp(...)`.

Unlocks affect available cards, potions, events, bosses/rewards depending on each content item's `unlockLevel`.

## UI and UX Conventions

General style:

- Dark fantasy/arcane UI.
- Polished panels, gold/blue/red/green accents.
- Cards have type color, rarity borders, hover lift.
- No explicit copyrighted references.
- SVG/CSS visuals are local and original.

Important frontend constraints:

- Avoid overlay collisions.
- Keep cards readable at 1366x768.
- Prefer click-to-select and confirm for irreversible actions.
- Use native `title` tooltips where already established.
- Do not nest `<button>` inside another `<button>`.

Recent UX fixes to preserve:

- Enemy intent is shown prominently in `ActorPanel`.
- Top HUD shows HP/gold/energy/deck/potions/relics.
- Run details can expand.
- Potion belt supports use/drop in shop as appropriate.
- Rest and shop sharpening use explicit preview and confirmation.
- Dev cheats are minimized in bottom-left and only visible in dev builds.

## Persistence Rules

When changing run state, always think about localStorage persistence.

Use `persist(...)` in `App.tsx` when React state and localStorage should both update.

Use `saveGame(runSnapshot(...))` for combat action updates where React combat state is local but save needs the latest combat snapshot immediately.

Use `runSnapshot(...)` when switching into or staying on a run screen:

```ts
persist(runSnapshot({ ...save, currentRun: nextRun }, 'shop', { offer: nextOffer }));
```

When ending a run or resetting a run, clear all active screen snapshots:

- `currentScreen`
- `currentCombat`
- `currentReward`
- `currentOffer`
- `currentEvent`

Do not regenerate combat/shop/reward/event state after refresh if it was already saved. That is the exact bug that made cards/enemies change after F5.

## Development Guidelines

### Editing

- Prefer small, scoped changes.
- Keep data in `src/game/*`, rules in engine modules, visual rendering in components.
- Use TypeScript types from `types.ts`.
- Avoid stringly typed rules if a type should exist.
- Avoid random generation in render functions.
- Do not add paid assets or external services.
- Use ASCII unless there is a strong reason and the existing file already uses non-ASCII.

### Combat Changes

Combat rules should be deterministic once state exists. Randomness should occur when creating a run, enemy, map, reward, shop offer, or generated card choice, not while rendering.

When adding a card effect:

1. Add or reuse `EffectKind` / `CardEffect` in `types.ts`.
2. Update `applyEffects(...)` in `combatEngine.ts`.
3. Update `describe(...)` in `cards.ts` if needed.
4. Add UI/status text if the player needs clarity.
5. Test with `npm.cmd run build`.

When adding a power/relic:

1. Add the data object.
2. Implement the hook in `combatEngine.ts` or `applyRelicPickup(...)`.
3. Make sure it works with sharpened power stacks if relevant.
4. Add readable tooltip text.

### Shop Changes

Shop state is saved as `currentOffer`.

If you add fields to `ShopOffer`, provide fallback behavior in UI/app code for old saves.

Never let a buy/remove/sharpen action mutate only UI state. It must update `currentRun`, `currentOffer` if needed, and save a `shop` snapshot.

### Map Changes

Do not mark a node visited on selection. Mark it only when its outcome is fully completed:

- reward claimed/skipped
- shop left
- rest heal/sharpen chosen or left
- event resolved
- treasure claimed

### Save Compatibility

The game has no formal migration system yet. `loadSave(...)` currently merges defaults and clears floating combat text. When adding required fields, either:

- make them optional in types and fallback in code, or
- add safe migration logic in `loadSave(...)`.

## Known Limitations / Technical Debt

- `App.tsx` is large and acts as a state machine. Future refactor could extract screen transition logic or a reducer.
- Combat currently supports one enemy. Targeting/multiple enemies would require type and UI changes.
- Status wording is still basic. Some status names and exact rules could be made more explicit in UI.
- There are no automated tests yet. The build is the main validation.
- Save migration is ad hoc.
- Dev cheats are intentionally hidden/minimized but still present in dev mode.
- No sound implementation despite settings placeholder.
- Some generated content and balance numbers are first-pass and should be tuned through playtesting.

## Recommended Next Improvements

High priority:

- Add tests for `combatEngine.ts` pure flows: draw, end turn, poison/burn/bleed stacking, block reset, power stacks, relic hooks.
- Add tests for `mapGenerator.ts` to guarantee reachable boss and valid paths.
- Add a formal save version and migration path.
- Add clearer status tooltips/icons on cards and actors.
- Add action log/history for why damage/block/status changed.

Medium priority:

- Improve balance of card pricing and shop services.
- Add more event variety and clearer event previews.
- Add more hero/class support only after Wayfarer is stable.
- Add accessibility improvements for keyboard navigation and focus order.
- Add a lightweight reducer/state machine for `App.tsx`.

Low priority:

- Add sound effects behind the existing sound toggle.
- Add more card art variants.
- Add animation polish for map transitions and reward reveal.

## Quick Debug Checklist

If a player reports F5/refresh issues:

1. Inspect `SaveState` in localStorage.
2. Confirm `currentScreen` is set.
3. Confirm the matching screen state exists, such as `currentCombat` for combat.
4. Confirm `Continue Run` branches to that screen in `continueRun(...)`.
5. Confirm the action path used `runSnapshot(...)` before refresh.

If battle cards change unexpectedly:

- Check whether combat was recreated with `startCombat(...)` instead of restored from `currentCombat`.
- Check whether `selectNode(...)` ran again.
- Check if current run had `currentNodeId` but no saved `currentCombat` from an old save.

If shop contents change unexpectedly:

- Check whether `shopOffer(...)` is being called on continue instead of using `currentOffer`.

If card removal/sharpening behaves incorrectly:

- Verify deck entries by `DeckCard.uid`, not card id, because duplicate cards exist.
- Verify status cards are excluded from sharpening.
- Verify service cost is charged and persisted with a `shop` snapshot.

If a card upgrade does not seem stronger:

- Check base `effects` vs `upgradedEffects`.
- For powers, sharpened means two power stacks.
- Check `CardView` is using `deckCard.upgraded` or `forceUpgraded` for previews.

## Build Status at Handoff

Last verified command:

```powershell
npm.cmd run build
```

It passed after the Market sharpening and active-state persistence changes.
