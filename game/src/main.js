// Kata Kunci — the game itself: state, rules, timer and input.
//
// Rules: 5 anagram rounds. A correct word is +100 points and opens one
// letter of the hidden keyword CERIA; a streak of 2+ adds +50 per answer.
// After round 5 the final round asks for the keyword itself (+200, plus
// +10 per second left). A wrong answer costs 1 life; 3 lives lost or the
// 90-second timer running out ends the game. Best score lives in localStorage.
import {
  KEYWORD,
  KEYWORD_POINTS,
  POINTS_PER_WORD,
  ROUNDS,
  START_LIVES,
  STREAK_BONUS,
  TIME_BONUS_PER_SECOND,
  TIME_LIMIT_SECONDS,
} from './words.js';
import {
  announce,
  renderBest,
  renderEnd,
  renderFeedback,
  renderKeyword,
  renderRound,
  renderStreak,
  renderTopbar,
  showScreen,
} from './render.js';
import { stageShot } from './shots.js';

const BEST_KEY = 'kata-kunci-best-score';

function freshState() {
  return {
    screen: 'title',
    score: 0,
    timeLeft: TIME_LIMIT_SECONDS,
    lives: START_LIVES,
    roundIndex: 0,
    openedLetters: 0,
    solved: 0,
    streak: 0,
    bestStreak: 0,
    won: false,
    over: false,
  };
}

const state = freshState();
let timerId = null;

function bestScore() {
  try {
    return Number(localStorage.getItem(BEST_KEY) || 0);
  } catch {
    return 0;
  }
}

function saveBest(score) {
  try {
    if (score > bestScore()) localStorage.setItem(BEST_KEY, String(score));
  } catch {
    // Private mode or no storage: the game still plays, the best is just not kept.
  }
}

function paint() {
  renderTopbar(state);
  renderKeyword(state);
  renderRound(state);
  renderStreak(state);
}

function startTimer() {
  stopTimer();
  timerId = window.setInterval(() => {
    if (state.over) return stopTimer();
    state.timeLeft -= 1;
    renderTopbar(state);
    if (state.timeLeft <= 0) endGame(false, 'Waktu habis!');
  }, 1000);
}

function stopTimer() {
  if (timerId !== null) {
    window.clearInterval(timerId);
    timerId = null;
  }
}

function startGame() {
  Object.assign(state, freshState(), { screen: 'play' });
  showScreen('play');
  renderFeedback('', '');
  document.getElementById('answer').value = '';
  paint();
  startTimer();
  document.getElementById('answer').focus();
  announce('Permainan dimulai. Ronde 1 dari 5.');
}

function endGame(won, reason) {
  state.over = true;
  state.won = won;
  stopTimer();
  saveBest(state.score);
  renderEnd(state, bestScore());
  showScreen('end');
  announce(`${reason} Skor akhir ${state.score}.`);
}

/** A correct word in rounds 1-5: points, streak, and one keyword letter. */
function correctWord() {
  state.solved += 1;
  state.streak += 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  let gained = POINTS_PER_WORD;
  if (state.streak >= 2) gained += STREAK_BONUS;
  state.score += gained;
  state.openedLetters = Math.min(KEYWORD.length, state.openedLetters + 1);
  state.roundIndex += 1;
  const streakNote = state.streak >= 2 ? ` Beruntun x${state.streak}!` : '';
  renderFeedback(`Benar! +${gained} poin.${streakNote}`, 'good');
  announce(`Benar. ${gained} poin.`);
  paint();
  document.getElementById('answer').value = '';
  document.getElementById('answer').focus();
}

/** The final round: the keyword itself. */
function correctKeyword() {
  const timeBonus = state.timeLeft * TIME_BONUS_PER_SECOND;
  state.score += KEYWORD_POINTS + timeBonus;
  state.solved += 1;
  renderFeedback(`Benar! Kata kunci +${KEYWORD_POINTS}, bonus waktu +${timeBonus}.`, 'good');
  endGame(true, 'Kata kunci terbuka!');
}

/** A wrong answer: one life, streak reset, and the round stays open. */
function wrongAnswer() {
  state.lives -= 1;
  state.streak = 0;
  renderFeedback('Salah! Nyawa berkurang 1.', 'bad');
  announce('Salah. Nyawa berkurang satu.');
  paint();
  document.getElementById('answer').value = '';
  document.getElementById('answer').focus();
  if (state.lives <= 0) endGame(false, 'Nyawa habis!');
}

/** The one submit path for keyboard Enter and the JAWAB button. */
function submitAnswer() {
  if (state.over || state.screen !== 'play') return;
  const guess = document.getElementById('answer').value.trim().toUpperCase();
  if (guess === '') {
    renderFeedback('Ketik dulu jawabanmu!', 'info');
    return;
  }
  const finalRound = state.roundIndex >= ROUNDS.length;
  const expected = finalRound ? KEYWORD : ROUNDS[state.roundIndex].word;
  if (guess === expected) {
    if (finalRound) correctKeyword();
    else correctWord();
  } else {
    wrongAnswer();
  }
}

/** Letters only, always upper-case, while the player types. */
function onAnswerInput(event) {
  event.target.value = event.target.value.toUpperCase().replace(/[^A-Z]/g, '');
}

function wireInput() {
  document.getElementById('btn-start').addEventListener('click', startGame);
  document.getElementById('btn-again').addEventListener('click', startGame);
  document.getElementById('btn-answer').addEventListener('click', submitAnswer);
  const answer = document.getElementById('answer');
  answer.addEventListener('input', onAnswerInput);
  answer.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') submitAnswer();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === ' ' && state.screen === 'title') {
      event.preventDefault();
      startGame();
    }
  });
}

// ---- boot ----
wireInput();
renderBest(bestScore());
const params = new URLSearchParams(window.location.search);
if (params.has('shot')) {
  // Screenshot mode (?shot=start|play|end): a fixed, deterministic frame.
  const staged = stageShot(params.get('shot'), state);
  state.screen = staged.screen;
  showScreen(staged.screen);
  if (staged.screen === 'end') renderEnd(state, bestScore());
  paint();
  if (staged.feedback) renderFeedback(staged.feedback, staged.feedbackKind);
  if (staged.answer) document.getElementById('answer').value = staged.answer;
} else {
  showScreen('title');
}
