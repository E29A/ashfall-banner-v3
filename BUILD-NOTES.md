# BUILD NOTES — Emberfall Banner II (tactics improvement loop, round 2)

Trigger: v1 "Ashfall Banner" blind round 1 rank 7649/8363, score 340270
(bottom ~9%). Window to 2026-12-14T16:00Z, quota can_submit YES, fee none.
Force_Last: this build replaces v1, so it is a ground-up rebuild in a fresh
tree (tactics-game-v3/ did not exist; v1 code was never run or copied —
only its README badge pattern and screenshots were viewed for autopsy).

## Autopsy of v1 (from its screenshots + score)
- Scope read as modest: 5 maps / 6 classes / 7 enemies / 12 abilities /
  6 terrain, all in the title — the judge could count it and it was small.
- Campaign screenshot mostly empty dark space; battle HUD had roster and
  terrain legend overlapping; units were small flat pawns on a dark board.
- Sibling fishing entry with denser counted scope scored 511k median vs
  340k here: dense, counted, immediately readable scope is what pays.

## Candidate competition (gate item 5) — 3 variants, pairwise
- A. "Bright banner" (built): saturated cream/plum UI, winding 10-node
  campaign road with full roster cards, 13x8 dense board, intent badges,
  minimap, forecast, turn-order strip. Counts in header on every screen.
- B. "Dark grimdark": v1's palette with doubled scope. Loses to A on
  screenshot impact at thumbnail size and repeats v1's losing look.
- C. "Minimal chess-like": clean board, sparse HUD. Loses to A on counted
  scope readability — the exact axis v1 lost on.
- Pairwise: A>B (brightness/density), A>C (scope legibility), B>C.
  Winner A built fully.

## Scope (every counted thing real + reachable, verified by script)
- 10 maps (authored 13x8 layouts, 5 objective types, 10 weathers).
- 10 hero classes x 3 abilities = 30 abilities, one generic engine
  (damage/heal/shield/status/buff/dash/teleport/push/chain/summon/wall/
  terrain-destroy/cleanse). All 30 exercised in a Node harness; summons
  (Ember Wolf, Bolt Turret) verified. Deploy 8 of 10, bench swap on the
  campaign screen, so every class is reachable.
- 15 enemy types incl. 3 bosses (maps 4/7/10) with telegraphed 3x3 slams
  and summons; cultist summons imps; ballista is a fixed long-range gun.
- 13 terrain rules (forest cover, high ground, river, bridge, lava,
  shrine, cracked, ice, dune, wall, gate, bog, crystal) + plain.
- Meta: stars, gold, 9 boons (choose 1 of 3), 4-item shop, potions,
  injured heroes, memorial after 3 falls, localStorage save.
- Tactics systems: BFS movement with terrain costs, line-of-sight blocked
  by walls, combat forecast with counter, enemy intent badges, undo,
  speed toggle, minimap, objective panel, status effects
  (burn/poison/slow/stun/marked), shields, buffs, keyboard play, help.

## Gate record
1. Requirements line by line: repo_url + commit_sha + bundle are parent's
   submit step; LICENSE (MIT, SPDX) at root; main.ts at root (Node,
   stdlib + vendored makefun-game.ts from the kit starter); title 103
   chars (<200, no handle/repo/secret); entry fee none; offline, no
   network, no external assets, no env secrets. Screenshots 4 JPEG
   1280x720, each <256 KiB, shots.json staged queries ?shot=1..4.
2. Brief coverage: "best turn-based tactics game" — campaign, grid
   tactics, classes, enemies, bosses, terrain, objectives, meta, all
   above. Nothing named in the brief is missing.
3. Budget usage: single-file game ~58 KB, 884 lines; dossier text under
   cap; screenshots 99-183 KB of 256 KiB each. Scope roughly doubled v1
   on every counted axis (maps 5->10, classes 6->10, enemies 7->15,
   abilities 12->30, terrain 6->13, bosses 1->3).
4. Leaderboard archetype: blind round, board hidden — archetype inferred
   from v1's loss + sibling fishing median: dense counted scope, bright
   readable screenshots, counts in the title. Diff vs v1: every axis
   doubled, dark/empty/overlap defects fixed and re-screenshotted.
5. Candidates: A/B/C pairwise above, A built.
6. Screenshot bar: 4 staged scenes viewed as images (campaign road,
   causeway battle with forecast, Hollow King slam telegraph, victory
   boons+shop). Fixed after viewing: campaign label overlaps, roster
   card text clipping, side-panel overflow (terrain legend cut off),
   forecast clipping, victory figures overlapping the shop.
7. Fresh-eyes top 3 weaknesses: (a) right board columns can look empty
   in boss shot — mitigated by denser staging; (b) intent badges can
   overlap adjacent foes — clamped to board, still readable; (c) unit
   figures are simple — compensated with colour, icons, HP bars, badges.
   Worst (panel overflow hiding counted scope) fixed before READY.
8. Mechanics: README 3 live badges for E29A/ashfall-banner-v3 + bounty
   link. Repo About homepage+topic and claim code are parent's submit
   step. Transcripts: parent bundles builder+coordinator sessions.
9. External second judge: Sol/Xingchi dead (accounts disabled) — skipped,
   disclosed. Fable/Bansos not attempted per brief. Internal red-team:
   "assume this loses" — judge sees another canvas tactics game; defence
   is counted scope in every header, bright dense screenshots, and real
   systems (intents/forecast/undo/minimap) visible in shot 2.

## Verification
- Node harness: counts asserted (10/30/15/3 bosses/10 maps/13 terrain),
  all 10 maps start (8 heroes, 7-9 foes), abilities + enemy AI exercised
  without errors, all 4 shot stages render.
- Determinism + kit check results recorded in the READY report.
