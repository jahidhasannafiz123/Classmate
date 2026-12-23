export default function Pills({ items, value, onChange }: { items: string[]; value: string; onChange: (v: string) => void }) {
  return (<div className="flex rounded-full bg-raised p-1">{items.map(i => <button key={i} aria-pressed={i === value} onClick={() => onChange(i)} className={`min-h-11 flex-1 rounded-full text-sm font-bold transition duration-300 ${i === value ? 'bg-accent text-bg' : 'text-muted'}`}>{i}</button>)}</div>);
}
