// Kata Kunci — the screenshot scenes behind ?shot=start|play|end.
//
// Each scene sets the real game state directly (no timers, no randomness),
// so the frame is what a short game really looks like and the same shot
// always gives the same frame:
//   start — the title screen with the how-to-play panel.
//   play  — round 3 in progress: two words solved, keyword "CE___", the
//           player mid-typing "GAJ" for GAJAH, last feedback still shown.
//   end   — the win screen: keyword CERIA open, final score shown.
import { TIME_LIMIT_SECONDS } from './words.js';

/** Stage `state` for the named scene and describe what to show with it. */
export function stageShot(name, state) {
  if (name === 'play') {
    Object.assign(state, {
      screen: 'play',
      score: 250,
      timeLeft: 62,
      lives: 3,
      roundIndex: 2,
      openedLetters: 2,
      solved: 2,
      streak: 2,
      bestStreak: 2,
      won: false,
      over: false,
    });
    return {
      screen: 'play',
      feedback: 'Benar! +150 poin. Beruntun x2!',
      feedbackKind: 'good',
      answer: 'GAJ',
    };
  }
  if (name === 'end') {
    Object.assign(state, {
      screen: 'end',
      score: 750,
      timeLeft: 41,
      lives: 3,
      roundIndex: 5,
      openedLetters: 5,
      solved: 5,
      streak: 3,
      bestStreak: 3,
      won: true,
      over: true,
    });
    return { screen: 'end', feedback: '', feedbackKind: '', answer: '' };
  }
  Object.assign(state, {
    screen: 'title',
    score: 0,
    timeLeft: TIME_LIMIT_SECONDS,
    lives: 3,
    roundIndex: 0,
    openedLetters: 0,
    solved: 0,
    streak: 0,
    bestStreak: 0,
    won: false,
    over: false,
  });
  return { screen: 'title', feedback: '', feedbackKind: '', answer: '' };
}
