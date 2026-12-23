import { useState } from 'react';
import { Card } from './ui';
import { ELEMENTS } from '../data/elements';

function molar(f: string) { // supports formulas such as H2SO4 and Ca(OH)2
  const t = f.match(/[A-Z][a-z]?|\d+|[()]|./g) ?? [];
  const stack = [0]; let last = 0;
  for (const x of t) {
    if (x === '(') { stack.push(0); last = 0; continue; }
    if (/^\d+$/.test(x)) { if (!last) return null; stack[stack.length - 1] += last * (Number(x) - 1); last = 0; continue; }
    if (x === ')') { if (stack.length < 2) return null; last = stack.pop()!; }
    else { const e = ELEMENTS.find(e => e.symbol === x); if (!e || e.mass[0] === '[') return null; last = Number(e.mass); }
    stack[stack.length - 1] += last;
  }
  return stack.length === 1 && stack[0] ? stack[0] : null;
}

export default function MolarMass() {
  const [f, setF] = useState('');
  const mass = molar(f.trim());
  return (
    <Card><h2 className="font-bold">Molar mass calculator</h2><input aria-label="Formula" autoCapitalize="none" placeholder="Ca(OH)2" value={f} onChange={e => setF(e.target.value)} className="my-2 min-h-11 w-full rounded-xl bg-raised px-3" />
      <p className="text-2xl font-extrabold">{mass ? `${mass.toFixed(3)} g/mol` : f ? 'Check the formula' : ''}</p></Card>
  );
}
