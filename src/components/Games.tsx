import { useState } from 'react';
import { Button, Card } from './ui';
import Quiz from './Quiz';
import { useDeck } from '../data/deck';
import { addXp } from '../data/study';
import { WORDS } from '../data/words';
import { ELEMENTS } from '../data/elements';
const STEM = ['meth', 'eth', 'prop', 'but', 'pent', 'hex', 'hept', 'oct', 'non', 'dec'];
const chain = (n: number) => n === 0 ? '' : 'CH3' + 'CH2'.repeat(n - 1);
const sub = (f: string) => f.replace(/(?<=[A-Za-z)])\d+/g, d => [...d].map(x => '₀₁₂₃₄₅₆₇₈₉'[+x]).join(''));
const IUPAC = STEM.flatMap((stem, i) => {
  const c = i + 1, pre = chain(c - 1);
  const list: [string, string, number][] = [[c === 1 ? 'CH4' : chain(c - 1) + 'CH3', 'ane', 1], [pre + (c === 1 ? 'CH3OH' : 'CH2OH'), c < 3 ? 'anol' : 'an-1-ol', 1], [pre + 'COOH', 'anoic acid', 1], [pre + 'CHO', 'anal', 1], [pre + (c === 1 ? 'CH3Cl' : 'CH2Cl'), 'chloro', 1],
    [pre + 'CH=CH2', c < 4 ? 'ene' : '-1-ene', 2], [pre + 'C≡CH', c < 4 ? 'yne' : '-1-yne', 2], [pre + 'COCH3', c < 5 ? 'anone' : 'an-2-one', 3], [pre + 'CONH2', 'anamide', 1], [pre + 'CN', 'anenitrile', 1], [pre + 'CH2NH2', 'an-1-amine', 3]];
  return list.filter(x => c >= x[2]).map(([f, end]) => {
    const name = end === 'chloro' ? (c < 3 ? '' : '1-') + 'chloro' + stem + 'ane' : end.startsWith('-') ? 'but pent hex hept oct non dec'.includes(stem) ? stem + end.replace('-1-', '-1-') : stem + end : stem + end;
    return { q: sub(f), a: name, why: `The longest chain has ${c} carbon${c > 1 ? 's' : ''}, so the stem is ${stem}. The functional group decides the ending.` };
  });
});

export const IupacGame = () => <Quiz title="IUPAC naming" items={IUPAC} />;
const random = () => ELEMENTS[Math.floor(Math.random() * 54)];
export function ElementGame() {
  const [e, setE] = useState(random);
  const [clues, setClues] = useState(1);
  const [text, setText] = useState('');
  const [score, setScore] = useState(0);
  const [msg, setMsg] = useState('');
  const hints = [`Category: ${e.category}`, `Period ${e.period}, group ${e.group ?? 'f-block'}`, `Configuration: ${e.config}`, `Atomic number: ${e.z}`];
  const again = (m: string) => { setMsg(m); setE(random()); setClues(1); setText(''); };
  return (<Card><h2 className="font-bold">Guess the element, streak {score}</h2>{hints.slice(0, clues).map(h => <p key={h} className="mt-1">{h}</p>)}
    <input aria-label="Your guess" placeholder="Name or symbol" value={text} onChange={x => setText(x.target.value)} className="my-3 min-h-11 w-full rounded-xl bg-raised px-3" />
    <div className="flex flex-wrap gap-2"><Button disabled={!text.trim()} onClick={() => { const t = text.trim().toLowerCase(); if (t === e.name.toLowerCase() || t === e.symbol.toLowerCase()) { addXp(); setScore(score + 1); again(`Correct: ${e.name}.`); } else setMsg('Not this one. Try again.'); }}>Guess</Button>
      <Button variant="secondary" disabled={clues === 4} onClick={() => setClues(clues + 1)}>Next clue</Button>
      <Button variant="secondary" onClick={() => { setScore(0); again(`It was ${e.name}.`); }}>Reveal</Button></div>
    <p role="status" className="mt-2 text-sm">{msg}</p></Card>);
}

export function Scramble() {
  const { index, left, next } = useDeck('cm-deck-scramble', WORDS.length);
  const [word, clue] = WORDS[index];
  const [text, setText] = useState('');
  const [msg, setMsg] = useState('');
  const [used, setUsed] = useState(-1);
  const mixed = [...word].sort((a, b) => ((a.charCodeAt(0) * 37) % 11) - ((b.charCodeAt(0) * 37) % 11)).join(' ');
  return (<Card><h2 className="font-bold">Word puzzle</h2><p className="text-sm text-muted">{left} of {WORDS.length} left</p><p className="my-2 text-2xl font-extrabold tracking-widest">{mixed}</p><p>{clue}</p>
    <input aria-label="Answer" value={text} onChange={e => setText(e.target.value)} className="my-3 min-h-11 w-full rounded-xl bg-raised px-3" />
    <div className="flex gap-2"><Button onClick={() => { const ok = text.trim().toUpperCase() === word; if (ok && used !== index) { addXp(); setUsed(index); } setMsg(ok ? 'Correct!' : 'Not yet.'); }}>Check</Button><Button variant="secondary" onClick={() => { setUsed(index); setMsg(`Answer: ${word}`); }}>Reveal</Button><Button variant="secondary" onClick={() => { next(); setText(''); setMsg(''); }}>Next</Button></div>
    <p role="status" className="mt-2">{msg}</p></Card>);
}
