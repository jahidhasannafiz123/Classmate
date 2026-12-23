// "Metal+oxidation ligands [s=square planar, t=tetrahedral]"
const RAW = `Ti3 w6;V2 w6;V3 w6;V3 cn6;V3 ox3;Cr0 co6;Cr2 w6;Cr2 cn6;Cr3 w6;Cr3 a6;Cr3 cn6;Cr3 ox3;Cr3 en3;Cr3 f6;Cr3 cl6;Cr3 a5cl1;Cr3 a4cl2;Cr3 w4cl2;Cr3 scn6;Cr3 oh6;Cr3 a3cl3;Mn2 w6;Mn2 cn6;Mn2 cl4 t;Mn2 br4 t;Mn2 en3;Mn3 cn6;Mn3 ox3;Fe0 co5;Fe2 w6;Fe2 cn6;Fe2 a6;Fe2 en3;Fe2 cl4 t;Fe2 ox3;Fe3 w6;Fe3 cn6;Fe3 f6;Fe3 ox3;Fe3 cl4 t;Fe3 cl6;Fe3 w5scn1;Fe3 br4 t;Co2 w6;Co2 a6;Co2 en3;Co2 cl4 t;Co2 br4 t;Co2 i4 t;Co2 scn4 t;Co2 oh4 t;Co3 a6;Co3 en3;Co3 cn6;Co3 f6;Co3 ox3;Co3 no26;Co3 a5cl1;Co3 a5br1;Co3 a5no21;Co3 a5w1;Co3 a5cn1;Co3 a4cl2;Co3 a4w2;Co3 en2cl2;Co3 en2a2;Co3 a3cl3;Co3 a3no23;Co3 a5scn1;Co3 a4no22;Co3 en2no22;Co3 en2w2;Co3 a5oh1;Ni0 co4 t;Ni2 w6;Ni2 a6;Ni2 en3;Ni2 cn4 s;Ni2 cl4 t;Ni2 br4 t;Ni2 i4 t;Cu1 cn4 t;Cu1 cl2;Cu1 a2;Cu1 cn2;Cu2 w6;Cu2 a4 s;Cu2 en2 s;Cu2 cl4 t;Cu2 oh4 s;Cu2 ox2 s;Zn2 w6;Zn2 a4 t;Zn2 cn4 t;Zn2 oh4 t;Zn2 cl4 t;Zn2 en2 t;Ag1 a2;Ag1 cn2;Ag1 cl2;Cd2 a4 t;Cd2 cn4 t;Cd2 cl4 t;Cd2 i4 t;Hg2 i4 t;Hg2 cl4 t;Hg2 scn4 t;Au1 cn2;Au1 cl2;Au3 cl4 s;Au3 cn4 s;Pd2 cl4 s;Pd2 a4 s;Pd2 cn4 s;Pt2 cl4 s;Pt2 a4 s;Pt2 cn4 s;Pt2 a2cl2 s;Pt2 en2 s;Pt2 a3cl1 s;Pt2 a1cl3 s;Pt4 cl6;Pt4 a6;Pt4 a4cl2;Pt4 en3;Rh3 a6;Rh3 cl6;Rh3 cn6;Ir3 cl6;Ir3 a6;Ir4 cl6`;
// code: symbol, name, charge, donor atoms, field
const L: Record<string, [string, string, number, number, string]> = { a: ['NH3','ammine',0,1,'moderately strong'], w: ['H2O','aqua',0,1,'weak'], cn: ['CN','cyanido',-1,1,'strong'], co: ['CO','carbonyl',0,1,'strong'], f: ['F','fluorido',-1,1,'weak'], cl: ['Cl','chlorido',-1,1,'weak'], br: ['Br','bromido',-1,1,'weak'], i: ['I','iodido',-1,1,'weak'], oh: ['OH','hydroxido',-1,1,'weak'], no2: ['NO2','nitrito-κN',-1,1,'strong'], scn: ['SCN','thiocyanato',-1,1,'weak'], en: ['en','ethane-1,2-diamine',0,2,'strong'], ox: ['C2O4','oxalato',-2,2,'weak'] };
const M: Record<string, [string, string, number]> = { Ti: ['titanium','titanate',4], V: ['vanadium','vanadate',5], Cr: ['chromium','chromate',6], Mn: ['manganese','manganate',7], Fe: ['iron','ferrate',8], Co: ['cobalt','cobaltate',9], Ni: ['nickel','nickelate',10], Cu: ['copper','cuprate',11], Zn: ['zinc','zincate',12], Ag: ['silver','argentate',11], Cd: ['cadmium','cadmate',12], Hg: ['mercury','mercurate',12], Au: ['gold','aurate',11], Pd: ['palladium','palladate',10], Pt: ['platinum','platinate',10], Rh: ['rhodium','rhodate',9], Ir: ['iridium','iridate',9] };
const ROMAN = ['0', 'I', 'II', 'III', 'IV'];
const sub = (s: string) => s.replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[+d]);
export const COMPLEXES = RAW.split(';').map(row => {
  const [ion, spec, flag] = row.split(' ');
  const [, m, o] = ion.match(/([A-Za-z]+)(\d)/)!;
  const ox = +o;
  const ligs = [...spec.matchAll(/(no2|scn|cn|co|cl|br|oh|en|ox|a|w|f|i)(\d)/g)].map(x => ({ code: x[1], n: +x[2], l: L[x[1]] }));
  const charge = ox + ligs.reduce((s, x) => s + x.n * x.l[2], 0);
  const cn = ligs.reduce((s, x) => s + x.n * x.l[3], 0);
  const body = ligs.map(x => { const s = sub(x.l[0]), paren = !['f','cl','br','i'].includes(x.code) && (x.n > 1 || ['a','w','no2','scn','en','ox'].includes(x.code)); return (paren ? `(${s})` : s) + (x.n > 1 ? sub(String(x.n)) : ''); }).join('');
  const sup = charge ? (Math.abs(charge) > 1 ? '⁰¹²³⁴⁵⁶'[Math.abs(charge)] : '') + (charge > 0 ? '⁺' : '⁻') : '';
  const names = [...ligs].sort((a, b) => a.l[1].localeCompare(b.l[1])).map(x => x.code === 'en' || x.code === 'ox' ? `${['', '', 'bis', 'tris'][x.n]}(${x.l[1]})` : ['', '', 'di', 'tri', 'tetra', 'penta', 'hexa'][x.n] + x.l[1]).join('');
  const geo = cn === 6 ? 'oct' : cn === 5 ? 'tbp' : cn === 2 ? 'lin' : flag === 's' ? 'sqp' : 'tet';
  const low = geo === 'sqp' || ligs.some(x => x.code === 'cn' || x.code === 'co') || (m === 'Co' && ox === 3 && !ligs.some(x => x.code === 'f')) || ['Rh','Ir','Pt','Pd'].includes(m);
  return { formula: `[${m}${body}]${sup}`, name: `${names}${M[m][charge < 0 ? 1 : 0]}(${ROMAN[ox]})${charge ? ' ion' : ''}`, metal: `${m}(${ROMAN[ox]})`, d: M[m][2] - ox, cn, geo, low, ligands: ligs.map(x => `${x.l[0]}: ${x.l[3] === 2 ? 'bidentate' : 'monodentate'}, charge ${x.l[2]}, ${x.l[4]} field`) };
});
