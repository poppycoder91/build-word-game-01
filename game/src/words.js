// Kata Kunci — the word bank.
//
// Five anagram rounds in a fixed order (no shuffle, so every play and every
// screenshot sees the same words). Each round's `scrambled` is a true anagram
// of `word`: MEJA/JAME, BUKU/UKUB, GAJAH/JAGAH, PISANG/SAPING, KERETA/TEREKA.
// The hidden keyword is CERIA: one letter opens per correct answer, and the
// final round asks the player to type it.

export const TIME_LIMIT_SECONDS = 90;
export const START_LIVES = 3;
export const POINTS_PER_WORD = 100;
export const STREAK_BONUS = 50;
export const KEYWORD_POINTS = 200;
export const TIME_BONUS_PER_SECOND = 10;

/** The hidden keyword, revealed one letter per correct round. */
export const KEYWORD = 'CERIA';

/** One round: the answer, its scrambled tiles, and the clue shown to the player. */
export const ROUNDS = [
  { word: 'MEJA', scrambled: 'JAME', clue: 'Perabot untuk menulis dan makan' },
  { word: 'BUKU', scrambled: 'UKUB', clue: 'Dibaca di perpustakaan' },
  { word: 'GAJAH', scrambled: 'JAGAH', clue: 'Hewan darat terbesar, belalainya panjang' },
  { word: 'PISANG', scrambled: 'SAPING', clue: 'Buah kuning kesukaan monyet' },
  { word: 'KERETA', scrambled: 'TEREKA', clue: 'Kendaraan yang berjalan di atas rel' },
];
