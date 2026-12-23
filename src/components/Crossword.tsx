import { useState } from 'react';
import { Button, Card } from './ui';
import { addXp } from '../data/study';
import { useDeck } from '../data/deck';
import { WORDS } from '../data/words';
// [answer, row, column, down, clue]
type W = [string, number, number, boolean, string];
// Each puzzle: one word across, with words hanging down from every other letter.
function build(across: [string, string]): W[] | null {
  const used = new Set([across[0]]);
  const out: W[] = [[across[0], 0, 0, false, across[1]]];
  for (let c = 0; c < across[0].length; c += 2) {
    const options = WORDS.filter(([w]) => w[0] === across[0][c] && !used.has(w) && w.length <= 9);
    if (!options.length) continue;
    const [w, clue] = options[(across[0].length * 7 + c) % options.length];
    used.add(w); out.push([w, 0, c, true, clue]);
  }
  return out.length > 2 ? out : null;
}
const SETS = WORDS.filter(([w]) => w.length >= 5 && w.length <= 8).map(build).filter((x): x is W[] => x !== null);

export default function Crossword() {
  const { index: set, left, next } = useDeck('cm-deck-cross', SETS.length);
  const [rewarded, setRewarded] = useState(-1);
  const [val, setVal] = useState<Record<string, string>>({});
  const [check, setCheck] = useState(false);
  const [at, setAt] = useState('');
  const cells: Record<string, string> = {};
  SETS[set].forEach(([w, r, c, down]) => [...w].forEach((ch, i) => cells[`${r + (down ? i : 0)},${c + (down ? 0 : i)}`] = ch));
  return (<Card><h2 className="mb-3 font-bold">Chemistry crossword, {left} left</h2>
    <div className="max-w-full overflow-x-auto"><div className="grid w-max auto-cols-[2rem] gap-1">{Object.keys(cells).map(k => { const [r, c] = k.split(',').map(Number); return <input key={`${set}-${k}`} aria-label={`Row ${r + 1} column ${c + 1}`} maxLength={1} value={val[k] ?? ''} onFocus={e => { setAt(k); e.target.select(); }} onChange={e => { setCheck(false); setVal({ ...val, [k]: e.target.value.toUpperCase() }); }} style={{ gridRow: r + 1, gridColumn: c + 1 }} className={`size-8 rounded-md border bg-raised text-center font-bold uppercase ${check && val[k] ? (val[k] === cells[k] ? 'border-success' : 'border-danger') : 'border-accent/30'}`} />; })}</div></div>
    <ul className="my-3 text-sm">{SETS[set].map(([w, r, c, down, clue]) => <li key={w}>Row {r + 1}, column {c + 1} {down ? 'down' : 'across'} ({w.length}): {clue}</li>)}</ul>
    <div className="flex flex-wrap gap-2"><Button onClick={() => { setCheck(true); if (rewarded !== set && Object.keys(cells).every(k => val[k] === cells[k])) { addXp(30); setRewarded(set); } }}>Check</Button><Button variant="secondary" disabled={!cells[at]} onClick={() => setVal({ ...val, [at]: cells[at] })}>Hint</Button>
      <Button variant="secondary" onClick={() => { next(); setVal({}); setCheck(false); setAt(''); }}>Other puzzle</Button></div></Card>);
}
