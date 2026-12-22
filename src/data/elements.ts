const RAW = 'H Hydrogen 1.008,He Helium 4.0026,Li Lithium 6.94,Be Beryllium 9.0122,B Boron 10.81,C Carbon 12.011,N Nitrogen 14.007,O Oxygen 15.999,F Fluorine 18.998,Ne Neon 20.180,Na Sodium 22.990,Mg Magnesium 24.305,Al Aluminium 26.982,Si Silicon 28.085,P Phosphorus 30.974,S Sulfur 32.06,Cl Chlorine 35.45,Ar Argon 39.95,K Potassium 39.098,Ca Calcium 40.078,Sc Scandium 44.956,Ti Titanium 47.867,V Vanadium 50.942,Cr Chromium 51.996,Mn Manganese 54.938,Fe Iron 55.845,Co Cobalt 58.933,Ni Nickel 58.693,Cu Copper 63.546,Zn Zinc 65.38,Ga Gallium 69.723,Ge Germanium 72.630,As Arsenic 74.922,Se Selenium 78.971,Br Bromine 79.904,Kr Krypton 83.798,Rb Rubidium 85.468,Sr Strontium 87.62,Y Yttrium 88.906,Zr Zirconium 91.224,Nb Niobium 92.906,Mo Molybdenum 95.95,Tc Technetium [97],Ru Ruthenium 101.07,Rh Rhodium 102.91,Pd Palladium 106.42,Ag Silver 107.87,Cd Cadmium 112.41,In Indium 114.82,Sn Tin 118.71,Sb Antimony 121.76,Te Tellurium 127.60,I Iodine 126.90,Xe Xenon 131.29,Cs Caesium 132.91,Ba Barium 137.33,La Lanthanum 138.91,Ce Cerium 140.12,Pr Praseodymium 140.91,Nd Neodymium 144.24,Pm Promethium [145],Sm Samarium 150.36,Eu Europium 151.96,Gd Gadolinium 157.25,Tb Terbium 158.93,Dy Dysprosium 162.50,Ho Holmium 164.93,Er Erbium 167.26,Tm Thulium 168.93,Yb Ytterbium 173.05,Lu Lutetium 174.97,Hf Hafnium 178.49,Ta Tantalum 180.95,W Tungsten 183.84,Re Rhenium 186.21,Os Osmium 190.23,Ir Iridium 192.22,Pt Platinum 195.08,Au Gold 196.97,Hg Mercury 200.59,Tl Thallium 204.38,Pb Lead 207.2,Bi Bismuth 208.98,Po Polonium [209],At Astatine [210],Rn Radon [222],Fr Francium [223],Ra Radium [226],Ac Actinium [227],Th Thorium 232.04,Pa Protactinium 231.04,U Uranium 238.03,Np Neptunium [237],Pu Plutonium [244],Am Americium [243],Cm Curium [247],Bk Berkelium [247],Cf Californium [251],Es Einsteinium [252],Fm Fermium [257],Md Mendelevium [258],No Nobelium [259],Lr Lawrencium [266],Rf Rutherfordium [267],Db Dubnium [268],Sg Seaborgium [269],Bh Bohrium [270],Hs Hassium [269],Mt Meitnerium [278],Ds Darmstadtium [281],Rg Roentgenium [282],Cn Copernicium [285],Nh Nihonium [286],Fl Flerovium [289],Mc Moscovium [290],Lv Livermorium [293],Ts Tennessine [294],Og Oganesson [294]';

const ORDER = '1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p'.split(' ');
const CAP: Record<string, number> = { s: 2, p: 6, d: 10, f: 14 };
const EXCEPTIONS: Record<number, string> = { 24:'4s1 3d5',29:'4s1 3d10',41:'5s1 4d4',42:'5s1 4d5',44:'5s1 4d7',45:'5s1 4d8',46:'5s0 4d10',47:'5s1 4d10',57:'4f0 5d1',58:'4f1 5d1',64:'4f7 5d1',78:'6s1 5d9',79:'6s1 5d10',89:'5f0 6d1',90:'5f0 6d2',91:'5f2 6d1',92:'5f3 6d1',93:'5f4 6d1',96:'5f7 6d1',103:'6d0 7p1' };

export function config(z: number) {
  const c: Record<string, number> = {};
  let n = z;
  for (const o of ORDER) { c[o] = Math.min(n, CAP[o[1]]); n -= c[o]; }
  for (const x of EXCEPTIONS[z]?.split(' ') ?? []) c[x.slice(0, 2)] = Number(x.slice(2));
  const core = ([[86,'Rn'],[54,'Xe'],[36,'Kr'],[18,'Ar'],[10,'Ne'],[2,'He']] as const).find(([k]) => k < z);
  let used = core?.[0] ?? 0;
  const skip = new Set<string>();
  for (const o of ORDER) { if (used <= 0) break; skip.add(o); used -= CAP[o[1]]; }
  const rest = ORDER.filter(o => !skip.has(o) && c[o]).sort((a, b) => Number(a[0]) - Number(b[0]) || 'spdf'.indexOf(a[1]) - 'spdf'.indexOf(b[1]));
  return [core ? `[${core[1]}]` : '', ...rest.map(o => o + c[o])].join(' ').trim();
}

const has = (list: number[], z: number) => list.includes(z);
function category(z: number) {
  if (z >= 109) return 'Unknown properties';
  if (has([2,10,18,36,54,86], z)) return 'Noble gas';
  if (has([3,11,19,37,55,87], z)) return 'Alkali metal';
  if (has([4,12,20,38,56,88], z)) return 'Alkaline earth metal';
  if (z >= 57 && z <= 71) return 'Lanthanide';
  if (z >= 89 && z <= 103) return 'Actinide';
  if (has([9,17,35,53,85], z)) return 'Halogen';
  if (has([5,14,32,33,51,52], z)) return 'Metalloid';
  if (has([1,6,7,8,15,16,34], z)) return 'Nonmetal';
  if (has([13,31,49,50,81,82,83,84], z)) return 'Post-transition metal';
  return 'Transition metal';
}
function place(z: number): { period: number; group: number | null; row: number; col: number } {
  const ends = [0, 2, 10, 18, 36, 54, 86, 118];
  const period = ends.findIndex(e => z <= e), i = z - ends[period - 1];
  if ((z >= 58 && z <= 71) || (z >= 90 && z <= 103)) return { period, group: null, row: period + 3, col: z - (period === 6 ? 54 : 86) };
  const group = z === 2 ? 18 : period === 1 ? 1 : period < 4 ? (i > 2 ? i + 10 : i) : period < 6 ? i : i <= 3 ? i : i - 14;
  return { period, group, row: period, col: group };
}

export const ELEMENTS = RAW.split(',').map((t, k) => {
  const [symbol, name, mass] = t.split(' '), z = k + 1;
  const state = z >= 104 ? 'Not established' : has([1,2,7,8,9,10,17,18,36,54,86], z) ? 'Gas' : has([35,80], z) ? 'Liquid' : 'Solid';
  return { z, symbol, name, mass, state, category: category(z), config: config(z), ...place(z) };
});
