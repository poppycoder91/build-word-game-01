// Kata Kunci — everything the player sees, drawn from a plain state object.
// No game logic lives here: main.js owns the rules, this module only paints.
import { KEYWORD, ROUNDS } from './words.js';

const $ = (id) => document.getElementById(id);

const HEART = '\u2764';

/** Show exactly one of the title / play / end screens. */
export function showScreen(name) {
  for (const screen of ['title', 'play', 'end']) {
    $(`screen-${screen}`).classList.toggle('active', screen === name);
  }
}

/** Score, seconds left and lives in the play screen's top bar. */
export function renderTopbar(state) {
  $('hud-score').textContent = `Skor: ${state.score}`;
  const timeEl = $('hud-time');
  timeEl.textContent = `Waktu: ${state.timeLeft}`;
  timeEl.classList.toggle('low', state.timeLeft <= 15);
  $('hud-lives').textContent = HEART.repeat(Math.max(0, state.lives));
}

/** The keyword slots: opened letters shown, the rest as blank locked slots. */
export function renderKeyword(state) {
  const slots = $('keyword-slots');
  slots.innerHTML = '';
  for (let i = 0; i < KEYWORD.length; i += 1) {
    const slot = document.createElement('div');
    const opened = i < state.openedLetters;
    slot.className = `slot${opened ? ' open' : ' locked'}`;
    slot.textContent = opened ? KEYWORD[i] : '';
    slots.appendChild(slot);
  }
}

/** The current round: its label, clue and scrambled letter tiles. */
export function renderRound(state) {
  const finalRound = state.roundIndex >= ROUNDS.length;
  $('round-label').textContent = finalRound
    ? 'RONDE FINAL — Ketik kata kuncinya!'
    : `Ronde ${state.roundIndex + 1} dari ${ROUNDS.length}`;
  $('clue').textContent = finalRound
    ? 'Lima huruf sudah terbuka. Kata apa ini?'
    : ROUNDS[state.roundIndex].clue;
  const tiles = $('tiles');
  tiles.innerHTML = '';
  const letters = finalRound ? KEYWORD : ROUNDS[state.roundIndex].scrambled;
  for (const letter of letters) {
    const tile = document.createElement('div');
    tile.className = 'tile';
    tile.textContent = letter;
    tiles.appendChild(tile);
  }
}

/** The one-line verdict under the answer box. `kind`: good | bad | info. */
export function renderFeedback(text, kind) {
  const el = $('feedback');
  el.textContent = text;
  el.className = kind || '';
}

/** The streak line under the feedback ("Beruntun x3!"). */
export function renderStreak(state) {
  $('streak').textContent = state.streak >= 2 ? `Beruntun x${state.streak}! Bonus +${50} tiap jawaban.` : '';
}

/** Best score on the title screen and the end screen. */
export function renderBest(score) {
  $('best-title').textContent = `Skor terbaik: ${score}`;
  $('best-end').textContent = `Skor terbaik: ${score}`;
}

/** The end screen: win or lose, final score, and what happened. */
export function renderEnd(state, best) {
  const title = $('end-title');
  const won = state.won;
  title.textContent = won ? 'KATA KUNCI TERBUKA!' : state.timeLeft <= 0 ? 'WAKTU HABIS!' : 'NYAWA HABIS!';
  title.classList.toggle('lost', !won);
  $('end-sub').textContent = won
    ? `Kata kuncinya adalah ${KEYWORD} — hebat!`
    : `Kata kuncinya adalah ${KEYWORD}. Coba lagi!`;
  $('final-score').textContent = `Skor akhir: ${state.score}`;
  $('final-detail').innerHTML =
    `Kata terpecahkan: ${state.solved} dari ${ROUNDS.length}<br>` +
    `Jawaban beruntun terbaik: x${state.bestStreak}<br>` +
    `Sisa waktu: ${Math.max(0, state.timeLeft)} detik &nbsp;•&nbsp; Nyawa tersisa: ${Math.max(0, state.lives)}`;
  renderBest(best);
}

/** The screen-reader status line. */
export function announce(text) {
  $('status').textContent = text;
}
