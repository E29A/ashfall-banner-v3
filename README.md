# ashfall-banner-v3

[![make.fun · best-turn-based-tactics-game-20261213-1600](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/E29A/ashfall-banner-v3/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/E29A/ashfall-banner-v3/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)

**Emberfall Banner II: 10 Maps, 10 Hero Classes, 15 Enemy Types,
30 Abilities, 13 Terrain Rules, 3 Bosses** — a complete turn-based tactics
campaign in the browser. Ten named wardens escort the Last Lantern across
ten burning maps, from Cinder Shore to the Throne of the Hollow King.

Bounty: https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600

## How it plays

1. **Campaign road**: 10 authored maps with stars (win / no falls / par
   turns), gold loot, a choice of 3 boons after every victory, a camp shop
   (potions, whetstones, boots, heartfruit), deploy/bench choice of 8 of
   your 10 wardens, injured heroes (-4 max HP next map) and a memorial
   hall for wardens who fall three times. Progress saves locally.
2. **Grid tactics**: 13x8 board, BFS movement (blue) with terrain costs,
   red target outlines, combat forecast with counter, enemy intent badges,
   boss telegraphs (red 3x3 slam), turn-order strip, minimap, objective
   panel, undo move, enemy speed toggle, potions, keyboard play.
3. **10 hero classes, 30 abilities**: Banner Knight, Ember Archer, Lantern
   Keeper, Ash Runner, Stone Caller, Tide Medic, Frost Warden, Storm
   Duelist, Beast Speaker, Gear Engineer — shieldwalls, volleys, relights,
   smoke steps, quakes, tidal pushes, blizzards, lightning lunges, wolf
   summons, turret deployment, terrain destruction and more.
4. **15 enemy types**: Cinder Imp, Ash Hound, Smoke Archer, Obsidian
   Brute, Lava Spitter, Ash Wraith, Thorn Cultist (summons), Frost
   Revenant, Storm Harpy, Bog Lurker, Crystal Golem, Bone Ballista, and
   3 bosses — Magma Matriarch, Tempest Wyrm, Hollow King — with
   telegraphed slams and imp summons.
5. **13 terrain rules**: emberwood cover, high ground, river, bridge,
   lava seams, shrine stones, cracked erupting ground, ice slides, ash
   dunes, destructible stone walls, banner gates, poison bogs, crystal
   clusters. Weather per map: ash rain, heatwave, snowfall, foggy night,
   thunderstorm lightning, sandstorm, eclipse and more.
6. **Objectives vary**: rout, reach the banner gate, defend the shrine
   6 turns, survive 6 turns, slay the boss. Status effects (burn, poison,
   slow, stun, marked), shields, buffs, summons and pushbacks all wired.

## Controls

Mouse click to select / move / attack. Keys 1-3 arm abilities, E ends
turn, U undoes a move, Tab cycles wardens, F toggles speed, H help,
arrows + Enter play keyboard-only.

## Run

Open `game/index.html` in a desktop browser, or `node serve.ts` then visit
the printed local address. Fully offline, no network requests, no assets.

Hand-in: `MAKEFUN_OUTPUT_DIR=out node main.ts` writes game/, screenshots/
and dossier.json, byte-identical between runs.
