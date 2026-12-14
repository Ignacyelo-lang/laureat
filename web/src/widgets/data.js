// Dane: pierwiastki, kod genetyczny, formatowanie liczb
// [Z, symbol, nazwa, masa atomowa, elektroujemność (Pauling), typ: m-metal n-niemetal s-półmetal g-gaz szlachetny]
const RAW = [
  [1, 'H', 'wodór', 1.008, 2.2, 'n'], [2, 'He', 'hel', 4.003, null, 'g'],
  [3, 'Li', 'lit', 6.94, 0.98, 'm'], [4, 'Be', 'beryl', 9.012, 1.57, 'm'], [5, 'B', 'bor', 10.81, 2.04, 's'], [6, 'C', 'węgiel', 12.011, 2.55, 'n'], [7, 'N', 'azot', 14.007, 3.04, 'n'], [8, 'O', 'tlen', 15.999, 3.44, 'n'], [9, 'F', 'fluor', 18.998, 3.98, 'n'], [10, 'Ne', 'neon', 20.18, null, 'g'],
  [11, 'Na', 'sód', 22.99, 0.93, 'm'], [12, 'Mg', 'magnez', 24.305, 1.31, 'm'], [13, 'Al', 'glin', 26.982, 1.61, 'm'], [14, 'Si', 'krzem', 28.085, 1.9, 's'], [15, 'P', 'fosfor', 30.974, 2.19, 'n'], [16, 'S', 'siarka', 32.06, 2.58, 'n'], [17, 'Cl', 'chlor', 35.45, 3.16, 'n'], [18, 'Ar', 'argon', 39.95, null, 'g'],
  [19, 'K', 'potas', 39.098, 0.82, 'm'], [20, 'Ca', 'wapń', 40.078, 1.0, 'm'], [21, 'Sc', 'skand', 44.956, 1.36, 'm'], [22, 'Ti', 'tytan', 47.867, 1.54, 'm'], [23, 'V', 'wanad', 50.942, 1.63, 'm'], [24, 'Cr', 'chrom', 51.996, 1.66, 'm'], [25, 'Mn', 'mangan', 54.938, 1.55, 'm'], [26, 'Fe', 'żelazo', 55.845, 1.83, 'm'], [27, 'Co', 'kobalt', 58.933, 1.88, 'm'], [28, 'Ni', 'nikiel', 58.693, 1.91, 'm'], [29, 'Cu', 'miedź', 63.546, 1.9, 'm'], [30, 'Zn', 'cynk', 65.38, 1.65, 'm'], [31, 'Ga', 'gal', 69.723, 1.81, 'm'], [32, 'Ge', 'german', 72.63, 2.01, 's'], [33, 'As', 'arsen', 74.922, 2.18, 's'], [34, 'Se', 'selen', 78.971, 2.55, 'n'], [35, 'Br', 'brom', 79.904, 2.96, 'n'], [36, 'Kr', 'krypton', 83.798, 3.0, 'g'],
  [37, 'Rb', 'rubid', 85.468, 0.82, 'm'], [38, 'Sr', 'stront', 87.62, 0.95, 'm'], [39, 'Y', 'itr', 88.906, 1.22, 'm'], [40, 'Zr', 'cyrkon', 91.224, 1.33, 'm'], [41, 'Nb', 'niob', 92.906, 1.6, 'm'], [42, 'Mo', 'molibden', 95.95, 2.16, 'm'], [43, 'Tc', 'technet', 98, 1.9, 'm'], [44, 'Ru', 'ruten', 101.07, 2.2, 'm'], [45, 'Rh', 'rod', 102.91, 2.28, 'm'], [46, 'Pd', 'pallad', 106.42, 2.2, 'm'], [47, 'Ag', 'srebro', 107.87, 1.93, 'm'], [48, 'Cd', 'kadm', 112.41, 1.69, 'm'], [49, 'In', 'ind', 114.82, 1.78, 'm'], [50, 'Sn', 'cyna', 118.71, 1.96, 'm'], [51, 'Sb', 'antymon', 121.76, 2.05, 's'], [52, 'Te', 'tellur', 127.6, 2.1, 's'], [53, 'I', 'jod', 126.9, 2.66, 'n'], [54, 'Xe', 'ksenon', 131.29, 2.6, 'g'],
  [55, 'Cs', 'cez', 132.91, 0.79, 'm'], [56, 'Ba', 'bar', 137.33, 0.89, 'm'],
  [72, 'Hf', 'hafn', 178.49, 1.3, 'm'], [73, 'Ta', 'tantal', 180.95, 1.5, 'm'], [74, 'W', 'wolfram', 183.84, 2.36, 'm'], [75, 'Re', 'ren', 186.21, 1.9, 'm'], [76, 'Os', 'osm', 190.23, 2.2, 'm'], [77, 'Ir', 'iryd', 192.22, 2.2, 'm'], [78, 'Pt', 'platyna', 195.08, 2.28, 'm'], [79, 'Au', 'złoto', 196.97, 2.54, 'm'], [80, 'Hg', 'rtęć', 200.59, 2.0, 'm'], [81, 'Tl', 'tal', 204.38, 1.62, 'm'], [82, 'Pb', 'ołów', 207.2, 2.33, 'm'], [83, 'Bi', 'bizmut', 208.98, 2.02, 'm'], [84, 'Po', 'polon', 209, 2.0, 's'], [85, 'At', 'astat', 210, 2.2, 's'], [86, 'Rn', 'radon', 222, null, 'g'],
];
function pos(z) {
  if (z === 1) return [1, 1]; if (z === 2) return [1, 18];
  if (z <= 10) return [2, z <= 4 ? z - 2 : z + 8];
  if (z <= 18) return [3, z <= 12 ? z - 10 : z];
  if (z <= 36) return [4, z - 18];
  if (z <= 54) return [5, z - 36];
  if (z <= 56) return [6, z - 54];
  return [6, z - 68];
}
export const EL = RAW.map(([z, sy, n, m, en, t]) => { const [p, g] = pos(z); return { z, s: sy, n, m, en, t, p, g }; });

// Masy „szkolne” (zaokrąglone do całości, wyjątki jak w zadaniach konkursowych)
const SCHOOL = { Cl: 35.5, Cu: 64, Zn: 65, Fe: 56, Mg: 24, Ba: 137, Ag: 108, Pb: 207, Br: 80, Mn: 55, Cr: 52, Sn: 119, Hg: 201, Au: 197, Ni: 59, Co: 59, I: 127, Li: 7 };
export function atomMass(sym, rounded) {
  const e = EL.find((x) => x.s === sym);
  if (!e) throw new Error('Nieznany symbol: ' + sym);
  return rounded ? (SCHOOL[sym] ?? Math.round(e.m)) : e.m;
}
// Parser wzorów: Ca(OH)2, (NH4)2SO4, CuSO4·5H2O, CH3COOH
export function molarMass(formula, rounded = true) {
  const f = formula.replace(/\s/g, '').replace(/[*.]/g, '·');
  if (!f) throw new Error('Wpisz wzór.');
  const parts = f.split('·');
  const total = {}; let water = 0;
  parts.forEach((part, idx) => {
    let k = 1; const m = part.match(/^(\d+)(.*)$/);
    if (m && idx > 0) { k = +m[1]; part = m[2]; }
    const counts = parseGroup(part);
    const mass = Object.entries(counts).reduce((a, [s, n]) => a + atomMass(s, rounded) * n, 0) * k;
    if (idx > 0 && part === 'H2O') water += mass;
    for (const [s, n] of Object.entries(counts)) total[s] = (total[s] || 0) + n * k;
  });
  const order = Object.keys(total);
  const out = order.map((s) => ({ s, n: total[s], m: atomMass(s, rounded) }));
  const M = out.reduce((a, x) => a + x.n * x.m, 0);
  return { M, parts: out, water };
}
function parseGroup(str) {
  let i = 0;
  function group() {
    const c = {};
    while (i < str.length && str[i] !== ')') {
      if (str[i] === '(' || str[i] === '[') {
        i++; const inner = group();
        if (str[i] !== ')' && str[i] !== ']') throw new Error('Brak nawiasu zamykającego.');
        i++; const n = num();
        for (const [s, k] of Object.entries(inner)) c[s] = (c[s] || 0) + k * n;
      } else {
        const m = str.slice(i).match(/^([A-Z][a-z]?)/);
        if (!m) throw new Error('Niezrozumiały fragment: „' + str.slice(i) + '”. Symbole piszemy wielką literą, np. Ca, Cl.');
        i += m[1].length;
        atomMass(m[1], false);
        const n = num(); c[m[1]] = (c[m[1]] || 0) + n;
      }
    }
    return c;
  }
  function num() { const m = str.slice(i).match(/^\d+/); if (!m) return 1; i += m[0].length; return +m[0]; }
  const res = group();
  if (i < str.length) throw new Error('Nadmiarowy nawias.');
  return res;
}

// Standardowy kod genetyczny (kodony mRNA)
const B = 'UCAG';
const AA_BY = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
const ONE3 = { F: 'Phe', L: 'Leu', S: 'Ser', Y: 'Tyr', C: 'Cys', W: 'Trp', P: 'Pro', H: 'His', Q: 'Gln', R: 'Arg', I: 'Ile', M: 'Met', T: 'Thr', N: 'Asn', K: 'Lys', V: 'Val', A: 'Ala', D: 'Asp', E: 'Glu', G: 'Gly', '*': 'STOP' };
export const CODE = {};
{ let k = 0; for (const a of B) for (const b of B) for (const c of B) { CODE[a + b + c] = ONE3[AA_BY[k++]]; } }
export const AA = { Ala: 'alanina', Arg: 'arginina', Asn: 'asparagina', Asp: 'kwas asparaginowy', Cys: 'cysteina', Gln: 'glutamina', Glu: 'kwas glutaminowy', Gly: 'glicyna', His: 'histydyna', Ile: 'izoleucyna', Leu: 'leucyna', Lys: 'lizyna', Met: 'metionina', Phe: 'fenyloalanina', Pro: 'prolina', Ser: 'seryna', Thr: 'treonina', Trp: 'tryptofan', Tyr: 'tyrozyna', Val: 'walina' };

export function fmt(x, d = 3) {
  if (x == null || !isFinite(x)) return '—';
  const r = Math.round(x * 10 ** d) / 10 ** d;
  return (Object.is(r, -0) ? 0 : r).toLocaleString('pl-PL', { maximumFractionDigits: d, useGrouping: Math.abs(r) >= 10000 });
}
export function fmtSig(x, n = 3) {
  if (!isFinite(x)) return '—';
  if (x === 0) return '0';
  const e = Math.floor(Math.log10(Math.abs(x)));
  if (e >= -3 && e < 6) return fmt(Number(x.toPrecision(n)), Math.max(0, n - 1 - e));
  const m = x / 10 ** e;
  const sup = String(e).replace(/-/g, '⁻').replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
  return fmt(Number(m.toPrecision(n)), n - 1) + '·10' + sup;
}
