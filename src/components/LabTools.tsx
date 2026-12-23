import { useState } from 'react';
import { Card } from './ui';
const PEAKS = ['IR 3200–3600: O–H alcohol (broad)', 'IR 2500–3300: O–H carboxylic acid (very broad)', 'IR 3300–3500: N–H amine or amide', 'IR ~3300: ≡C–H alkyne', 'IR 2850–2960: sp³ C–H', 'IR 2100–2260: C≡C or C≡N', 'IR 1670–1780: C=O carbonyl', 'IR 1620–1680: C=C alkene', 'IR 1000–1300: C–O', '¹H NMR 0.9–1.8 ppm: alkyl C–H', '¹H NMR 2.0–2.7 ppm: C–H next to C=O or aromatic ring', '¹H NMR 3.3–4.5 ppm: C–H next to O or halogen', '¹H NMR 4.5–6.5 ppm: vinylic C–H', '¹H NMR 6.5–8.5 ppm: aromatic C–H', '¹H NMR 9–10 ppm: aldehyde C–H', '¹H NMR 10–13 ppm: COOH'];
function Calc({ title, labels, run }: { title: string; labels: string[]; run: (n: number[]) => string }) {
  const [v, setV] = useState<string[]>(labels.map(() => ''));
  const n = v.map(Number);
  return (<Card><h2 className="font-bold">{title}</h2>{labels.map((l, i) => <label key={l} className="mt-2 block text-sm text-muted">{l}<input inputMode="decimal" value={v[i]} onChange={e => setV(v.map((x, j) => j === i ? e.target.value : x))} className="min-h-11 w-full rounded-xl bg-raised px-3 text-ink" /></label>)}
    <p className="mt-2 text-xl font-extrabold">{n.every(x => x > 0) ? run(n) : '–'}</p></Card>);
}
export default function LabTools() {
  const [q, setQ] = useState('');
  return (<>
    <Calc title="Mass for a molar solution" labels={['Molarity (mol/L)', 'Volume (mL)', 'Molar mass (g/mol)']} run={([m, v, w]) => `${(m * v * w / 1000).toFixed(4)} g`} />
    <Calc title="Mass for a normal solution" labels={['Normality', 'Volume (mL)', 'Molar mass (g/mol)', 'n-factor']} run={([c, v, w, f]) => `${(c * v * w / 1000 / f).toFixed(4)} g`} />
    <Calc title="Dilution, C1V1 = C2V2" labels={['Stock concentration C1', 'Target concentration C2', 'Target volume V2 (mL)']} run={([a, b, v]) => b > a ? 'C2 must not exceed C1' : `Take ${(b * v / a).toFixed(3)} mL of stock`} />
    <Card><h2 className="font-bold">IR and ¹H NMR peaks</h2><input aria-label="Search peaks" placeholder="Search, e.g. C=O" value={q} onChange={e => setQ(e.target.value)} className="my-2 min-h-11 w-full rounded-xl bg-raised px-3" />
      <ul className="space-y-1 text-sm">{PEAKS.filter(p => p.toLowerCase().includes(q.toLowerCase())).map(p => <li key={p}>{p}</li>)}</ul></Card>
  </>);
}
