import { useState } from 'react';
const shuffle = (n: number) => { const a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/** No item repeats until all n have been used, even after reopening the app. */
export function useDeck(key: string, n: number) {
  const [deck, setDeck] = useState<number[]>(() => { try { const d = JSON.parse(localStorage.getItem(key) ?? '[]'); if (d.length && d.every((x: number) => x < n)) return d; } catch { /* new deck */ } return shuffle(n); });
  const next = () => { const d = deck.length > 1 ? deck.slice(1) : shuffle(n); setDeck(d); try { localStorage.setItem(key, JSON.stringify(d)); } catch { /* lasts this visit */ } };
  return { index: deck[0], left: deck.length, next };
}
