[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/poppycoder91/build-word-game-01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/poppycoder91/build-word-game-01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# Kata Kunci — Build a Word Game People Want to Play

Entry for make.fun bounty `u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01` — "Build a Word Game People Want to Play".
$100 pot, free entry. Deadline: Monday 7 Dec 2026, 03:00 WIB.
Title: **Kata Kunci**

## The game

A small, complete Indonesian word game that runs offline in a desktop browser — no build step, no external requests, no library.

**The twist:** every anagram you solve opens one letter of a hidden keyword. Solve all 5 words, then type the keyword itself to win.

- **5 anagram rounds** — unscramble the letters using the clue (MEJA, BUKU, GAJAH, PISANG, KERETA; keyword CERIA). Correct word: **+100 points**, and 1 keyword letter opens.
- **Streak bonus** — 2 correct answers in a row or more: **+50 points** per answer.
- **Final round** — type the keyword: **+200 points** plus **+10 per second** left on the clock.
- **90-second timer, 3 lives** — a wrong answer costs 1 life; the game ends when time runs out or all lives are lost.
- **Best score** is saved locally and shown on the title and end screens.

## Controls

- Keyboard: type letters (auto upper-case, letters only), **ENTER** to answer, **Space** to start from the title screen.
- Mouse: click MULAI MAIN / JAWAB / MAIN LAGI.

## How to run

Just open `game/index.html` in a browser, or serve the folder:

```sh
python3 -m http.server
```

then open http://localhost:8000/game/index.html

To hand the entry in (writes `dossier.json` beside the game):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots are deterministic renders of the real game via `?shot=start|play|end` (see `shots.json` and `game/src/shots.js`).

## Files

- `game/index.html` — the page: structure + styling
- `game/src/main.js` — state, rules, timer and input
- `game/src/words.js` — the word bank (5 rounds + keyword CERIA)
- `game/src/render.js` — everything the player sees
- `game/src/shots.js` — the deterministic screenshot scenes
- `main.ts` — hand-in program: copies `game/` and `screenshots/` and writes `dossier.json` with the kit's `buildDossier`
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged
- `screenshots/` — 3 real renders of the game (title, round in progress, win screen)
- `README.md` — this file

## Verification

- JavaScript syntax checked with `node --check` on every module — OK.
- Played end-to-end in a headless browser (Playwright, local `file://`): start button shows the play screen, timer counts 90 → 0, correct words add +100 each (and +50 streak bonus), a wrong answer costs 1 life, the final keyword round ends the game with "KATA KUNCI TERBUKA!", final + best score shown, and MAIN LAGI resets to score 0 / lives 3 / 90 s. No console or page errors.
