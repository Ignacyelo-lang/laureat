// Generatory zadań — każde wywołanie tworzy nowe zadanie z odpowiedzią i rozwiązaniem
import { molarMass, CODE, fmt } from './widgets/data.js';

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sub = (f) => f.replace(/([A-Za-z)])(\d+)/g, '$1<sub>$2</sub>');
let seq = 0;
const Q = (o) => ({ id: 'gen-' + (++seq), p: 1, d: 2, ...o });
function single(stem, correct, wrongs, exp) {
  const opts = shuffle([correct, ...[...new Set(wrongs)].filter((w) => w !== correct).slice(0, 3)]);
  return Q({ t: 'single', stem, o: opts, a: opts.indexOf(correct), k: 1, exp });
}
const num = (stem, a, u, exp, tol = { rel: 0.01 }) => Q({ t: 'num', stem: `<p>${stem}</p>`, a, u, tol, exp: `<p>${exp}</p>` });
// ładne formy z pierwiastkiem: a + b√c
function surd(a, b, c) {
  const bs = b === 0 ? '' : (Math.abs(b) === 1 ? (b < 0 ? '−' : '') : (b < 0 ? '−' : '') + Math.abs(b)) + '√' + c;
  if (a === 0) return bs || '0';
  if (!b) return String(a).replace('-', '−');
  return String(a).replace('-', '−') + (b > 0 ? ' + ' : ' − ') + bs.replace('−', '');
}

export const GENERATORS = {
  // ---------------- MATEMATYKA ----------------
  'mat-kwadrat': { subj: 'mat', title: 'Wzory skróconego mnożenia: (a ± b)²', fn() {
    const a = R(1, 6), c = pick([2, 3, 5, 6, 7]), b = R(1, 5) * pick([1, -1]);
    // (b + a√c)²  = b² + a²c + 2ab√c
    const A = b * b + a * a * c, Bc = 2 * a * b;
    const corr = surd(A, Bc, c);
    const term = `(${b} ${'+'} ${a === 1 ? '' : a}√${c})²`.replace('+ -', '− ').replace(/\(-/, '(−');
    return single(`<p>Oblicz ${term.replace('( ', '(')}.</p>`, corr, [surd(b * b + a * a * c, 0, c), surd(b * b + a * c, Bc, c), surd(A, -Bc, c), surd(b * b - a * a * c, Bc, c)],
      `<p>$(x+y)^2 = x^2 + 2xy + y^2$: ${b}² + 2·${b}·${a}√${c} + (${a}√${c})² = ${b * b} ${Bc >= 0 ? '+' : '−'} ${Math.abs(Bc)}√${c} + ${a * a * c} = <b>${corr}</b>.</p>`.replace(/\$[^$]+\$/, '(x + y)² = x² + 2xy + y²'));
  } },
  'mat-roznica': { subj: 'mat', title: 'Różnica kwadratów w rachunkach', fn() {
    const n = R(2, 9) * 10 + pick([0, 0, 5]), d = R(1, 4);
    const x = n + d, y = n - d;
    return num(`Oblicz w pamięci ${x} · ${y}, korzystając ze wzoru (a + b)(a − b) = a² − b².`, x * y, '', `${x} · ${y} = (${n} + ${d})(${n} − ${d}) = ${n}² − ${d}² = ${n * n} − ${d * d} = <b>${x * y}</b>.`, { abs: 0 });
  } },
  'mat-niewym': { subj: 'mat', title: 'Usuwanie niewymierności z mianownika', fn() {
    const c = pick([2, 3, 5, 6, 7, 10, 11]); const b = R(1, 4);
    const den = c - b * b;
    if (den === 0) return GENERATORS['mat-niewym'].fn();
    const k = pick([1, 2, 3, den, -den].filter((v) => v !== 0 && Number.isInteger(v)));
    // k / (√c − b) = k(√c + b)/(c − b²)
    const g = gcd(gcd(Math.abs(k), Math.abs(den)), Math.abs(k * b));
    const num_ = k / g, de = den / g;
    const sgn = de < 0 ? -1 : 1;
    const A = (sgn * num_ * b), Bc = sgn * num_, D = Math.abs(de);
    const top = surd(A, Bc, c);
    const corr = D === 1 ? top : `(${top})/${D}`;
    return single(`<p>Usuń niewymierność z mianownika: ${k} / (√${c} − ${b}).</p>`, corr,
      [D === 1 ? surd(-A, Bc, c) : `(${surd(-A, Bc, c)})/${D}`, D === 1 ? surd(A, -Bc, c) : `(${surd(A, -Bc, c)})/${D}`, `(${surd(A, Bc, c)})/${Math.abs(den) + 1}`],
      `<p>Mnożymy licznik i mianownik przez (√${c} + ${b}): mianownik (√${c} − ${b})(√${c} + ${b}) = ${c} − ${b * b} = ${den}. Wynik: <b>${corr}</b>.</p>`);
  } },
  'mat-potegi': { subj: 'mat', title: 'Potęgi o wykładnikach całkowitych', fn() {
    const a = pick([2, 3, 5]), m = R(-4, 6), n = R(-3, 5), k = R(-2, 3);
    const e = m + n - k;
    const val = Math.pow(a, e);
    return num(`Oblicz: ${a}<sup>${m}</sup> · ${a}<sup>${n}</sup> : ${a}<sup>${k}</sup>. Wynik zapisz jako liczbę (ułamek dziesiętny lub zwykły, np. 1/8).`, val, '', `Przy tej samej podstawie wykładniki dodajemy (mnożenie) i odejmujemy (dzielenie): ${m} + (${n}) − (${k}) = ${e}, więc ${a}<sup>${e}</sup> = <b>${e < 0 ? '1/' + Math.pow(a, -e) : val}</b>. Pamiętaj: a<sup>−n</sup> = 1/a<sup>n</sup>.`, { rel: 0.001 });
  } },
  'mat-trojkaty': { subj: 'mat', title: 'Trójkąty 30°–60°–90° i 45°–45°–90°', fn() {
    const a = R(2, 12);
    const t = pick(['c', 'b', 'diag', 'h']);
    if (t === 'c') return single(`<p>W trójkącie prostokątnym o kątach 30° i 60° krótsza przyprostokątna ma ${a} cm. Ile ma dłuższa przyprostokątna?</p>`, `${a}√3 cm`, [`${2 * a} cm`, `${a}√2 cm`, `${a * 2}√3 cm`, `${a}√3/2 cm`], `<p>Naprzeciw 60° leży bok a√3 = <b>${a}√3 cm</b>; przeciwprostokątna to 2a = ${2 * a} cm.</p>`);
    if (t === 'b') return single(`<p>Przeciwprostokątna trójkąta 30°–60°–90° ma ${2 * a} cm. Jaka jest długość przyprostokątnej leżącej naprzeciw kąta 30°?</p>`, `${a} cm`, [`${a}√3 cm`, `${2 * a}√3 cm`, `${a}√2 cm`], `<p>Bok naprzeciw 30° to połowa przeciwprostokątnej: <b>${a} cm</b>.</p>`);
    if (t === 'diag') return single(`<p>Przekątna kwadratu ma ${a}√2 cm. Jakie jest pole kwadratu?</p>`, `${a * a} cm²`, [`${2 * a * a} cm²`, `${a * a}√2 cm²`, `${(a * a) / 2} cm²`], `<p>Przekątna kwadratu o boku x to x√2, więc bok = ${a} cm, pole = <b>${a * a} cm²</b>.</p>`);
    return single(`<p>Wysokość trójkąta równobocznego o boku ${2 * a} cm wynosi:</p>`, `${a}√3 cm`, [`${2 * a}√3 cm`, `${a}√2 cm`, `${a} cm`], `<p>h = x√3/2 = ${2 * a}√3/2 = <b>${a}√3 cm</b>.</p>`);
  } },
  'mat-pole-xy': { subj: 'mat', title: 'Pole trójkąta w układzie współrzędnych', fn() {
    const pts = [[R(-6, 0), R(-6, 0)], [R(1, 7), R(-5, 2)], [R(-3, 5), R(3, 8)]];
    const [[x1, y1], [x2, y2], [x3, y3]] = pts;
    const area = Math.abs(x1 * (y2 - y3) + x2 * (y3 - y1) + x3 * (y1 - y2)) / 2;
    if (!area) return GENERATORS['mat-pole-xy'].fn();
    return num(`Oblicz pole trójkąta ABC, gdzie A = (${x1}, ${y1}), B = (${x2}, ${y2}), C = (${x3}, ${y3}).`, area, 'j²', `Np. metodą prostokąta opisanego lub wzorem P = ½·|x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)| = <b>${fmt(area)}</b>.`, { abs: 0.01 });
  } },
  'mat-kombinatoryka': { subj: 'mat', title: 'Kombinatoryka: odcinki, uściski, mecze', fn() {
    const n = R(4, 20);
    const t = pick(['odcinków łączących ' + n + ' punktów (żadne trzy nie są współliniowe)', 'uścisków dłoni, gdy każda z ' + n + ' osób wita się z każdą', 'meczów w turnieju „każdy z każdym” dla ' + n + ' drużyn']);
    return num(`Ile jest ${t}?`, (n * (n - 1)) / 2, '', `Każdą parę liczymy raz: n(n − 1)/2 = ${n}·${n - 1}/2 = <b>${(n * (n - 1)) / 2}</b>.`, { abs: 0 });
  } },
  'mat-procenty': { subj: 'mat', title: 'Obliczenia procentowe', fn() {
    const p = pick([10, 15, 20, 25, 30, 40]), q = pick([10, 20, 25, 50]);
    const price = R(4, 40) * 10;
    const after = price * (1 + p / 100) * (1 - q / 100);
    return num(`Cenę ${price} zł podniesiono o ${p}%, a potem obniżono o ${q}%. Ile wynosi cena końcowa?`, after, 'zł', `${price} · ${fmt(1 + p / 100)} · ${fmt(1 - q / 100)} = <b>${fmt(after)} zł</b>. Uwaga: podwyżka i obniżka o procenty nie „znoszą się”.`, { abs: 0.01 });
  } },
  // ---------------- FIZYKA ----------------
  'fiz-soczewka': { subj: 'fiz', title: 'Równanie soczewki i powiększenie', fn() {
    const f = R(5, 20); let x; do { x = R(f + 2, 4 * f); } while (x === f);
    const y = (x * f) / (x - f);
    const ask = pick(['y', 'p']);
    if (ask === 'y') return num(`Przedmiot ustawiono ${x} cm od soczewki skupiającej o ogniskowej ${f} cm. W jakiej odległości od soczewki powstanie obraz?`, y, 'cm', `1/y = 1/f − 1/x = 1/${f} − 1/${x} → y = x·f/(x − f) = <b>${fmt(y)} cm</b> (obraz rzeczywisty, odwrócony, ${y > x ? 'powiększony' : y < x ? 'pomniejszony' : 'tej samej wielkości'}).`);
    return num(`Przedmiot stoi ${x} cm od soczewki skupiającej o ogniskowej ${f} cm. Oblicz powiększenie obrazu p.`, y / x, '', `y = x·f/(x − f) = ${fmt(y)} cm, p = y/x = <b>${fmt(y / x)}</b>.`);
  } },
  'fiz-zdolnosc': { subj: 'fiz', title: 'Zdolność skupiająca', fn() {
    const f = pick([0.1, 0.2, 0.25, 0.4, 0.5, 2, 1, 0.125]) * pick([1, -1]);
    return num(`Ogniskowa soczewki wynosi ${fmt(f * 100)} cm${f < 0 ? ' (soczewka rozpraszająca)' : ''}. Oblicz zdolność skupiającą w dioptriach.`, 1 / f, 'D', `Z = 1/f, gdzie f w metrach: Z = 1/(${fmt(f)} m) = <b>${fmt(1 / f)} D</b>. Soczewki rozpraszające mają Z < 0.`);
  } },
  'fiz-fala': { subj: 'fiz', title: 'Fale: λ = v / f', fn() {
    const t = pick(['dzwiek', 'em', 'woda']);
    if (t === 'dzwiek') { const f = pick([170, 340, 440, 680, 1000, 3400]); return num(`Dźwięk o częstotliwości ${f} Hz rozchodzi się w powietrzu z prędkością 340 m/s. Oblicz długość fali.`, 340 / f, 'm', `λ = v/f = 340/${f} = <b>${fmt(340 / f)} m</b>.`); }
    if (t === 'em') { const f = pick([100, 200, 300, 600, 900]); return num(`Stacja radiowa nadaje na częstotliwości ${f} MHz. Oblicz długość fali (c = 3·10⁸ m/s).`, 300 / f, 'm', `λ = c/f = 3·10⁸ / (${f}·10⁶) = <b>${fmt(300 / f)} m</b>.`); }
    const n = R(5, 30), t_ = R(10, 40), l = R(2, 9) / 2;
    return num(`Pływak naliczył, że w ciągu ${t_} s minęło go ${n} grzbietów fali odległych od siebie o ${fmt(l)} m. Oblicz prędkość fali.`, (n / t_) * l, 'm/s', `f = ${n}/${t_} s = ${fmt(n / t_)} Hz, v = λ·f = ${fmt(l)}·${fmt(n / t_)} = <b>${fmt((n / t_) * l)} m/s</b>.`);
  } },
  'fiz-ruch': { subj: 'fiz', title: 'Ruch jednostajnie zmienny', fn() {
    const v0 = R(0, 10), a = R(1, 5), t = R(2, 10);
    const s = v0 * t + (a * t * t) / 2;
    return num(`Ciało ma prędkość początkową ${v0} m/s i przyspiesza z przyspieszeniem ${a} m/s². Jaką drogę przebędzie w czasie ${t} s?`, s, 'm', `s = v₀t + at²/2 = ${v0}·${t} + ${a}·${t}²/2 = <b>${fmt(s)} m</b> (to pole trapezu pod wykresem v(t)).`);
  } },
  'fiz-cieplo': { subj: 'fiz', title: 'Ciepło: Q = m·c·ΔT', fn() {
    const m = pick([0.2, 0.5, 1, 1.5, 2, 3]), dT = R(5, 80), mat = pick([['wody', 4200], ['aluminium', 900], ['żelaza', 450], ['miedzi', 385]]);
    return num(`Ile ciepła trzeba dostarczyć, aby ogrzać ${fmt(m)} kg ${mat[0]} (c = ${mat[1]} J/(kg·°C)) o ${dT} °C? Wynik podaj w kJ.`, (m * mat[1] * dT) / 1000, 'kJ', `Q = m·c·ΔT = ${fmt(m)}·${mat[1]}·${dT} = ${fmt(m * mat[1] * dT)} J = <b>${fmt((m * mat[1] * dT) / 1000)} kJ</b>.`);
  } },
  'fiz-obwod': { subj: 'fiz', title: 'Opór zastępczy i prawo Ohma', fn() {
    const r1 = pick([2, 3, 4, 6, 10, 12, 20]), r2 = pick([3, 4, 6, 12, 15, 30]), U = pick([6, 9, 12, 24]);
    const par = Math.random() < 0.5;
    const Rz = par ? (r1 * r2) / (r1 + r2) : r1 + r2;
    return num(`Oporniki ${r1} Ω i ${r2} Ω połączono ${par ? 'równolegle' : 'szeregowo'} i podłączono do napięcia ${U} V. Oblicz natężenie prądu płynącego ze źródła.`, U / Rz, 'A', `${par ? `1/R = 1/${r1} + 1/${r2} → R = ${fmt(Rz)} Ω` : `R = ${r1} + ${r2} = ${Rz} Ω`}; I = U/R = <b>${fmt(U / Rz)} A</b>.`);
  } },
  'fiz-wahadlo': { subj: 'fiz', title: 'Okres i częstotliwość drgań', fn() {
    const n = R(10, 60), t = R(8, 90);
    const ask = pick(['T', 'f']);
    return num(`Wahadło wykonało ${n} pełnych drgań w czasie ${t} s. Oblicz ${ask === 'T' ? 'okres drgań' : 'częstotliwość drgań'}.`, ask === 'T' ? t / n : n / t, ask === 'T' ? 's' : 'Hz', `T = t/n = ${t}/${n} = ${fmt(t / n)} s, f = n/t = 1/T = ${fmt(n / t)} Hz → <b>${ask === 'T' ? fmt(t / n) + ' s' : fmt(n / t) + ' Hz'}</b>.`);
  } },
  'fiz-echo': { subj: 'fiz', title: 'Echo i echolokacja', fn() {
    const v = pick([340, 1500]), t = pick([0.2, 0.4, 0.5, 0.8, 1, 1.2, 2, 3]);
    return num(`${v === 340 ? 'Echo od ściany lasu' : 'Sygnał sonaru odbity od dna'} wróciło po ${fmt(t)} s. Prędkość dźwięku w ${v === 340 ? 'powietrzu' : 'wodzie'} to ${v} m/s. Jaka jest odległość?`, (v * t) / 2, 'm', `Dźwięk pokonuje drogę tam i z powrotem: d = v·t/2 = ${v}·${fmt(t)}/2 = <b>${fmt((v * t) / 2)} m</b>.`);
  } },
  // ---------------- CHEMIA ----------------
  'chem-masa': { subj: 'chem', title: 'Masa cząsteczkowa', fn() {
    const f = pick(['H2SO4', 'HNO3', 'Ca(OH)2', 'Al2(SO4)3', 'CuSO4·5H2O', 'C2H5OH', 'CH3COOH', 'Na2CO3·10H2O', 'Fe2O3', 'Mg3(PO4)2', 'C6H12O6', 'NH4NO3', '(NH4)2SO4', 'Ba(OH)2', 'C3H5(OH)3', 'KMnO4', 'C17H35COONa']);
    const r = molarMass(f, true);
    return num(`Oblicz masę cząsteczkową ${sub(f)} (masy szkolne: H = 1, C = 12, N = 14, O = 16, Cl = 35,5, …).`, r.M, 'u', r.parts.map((x) => `${x.s}: ${x.n}·${fmt(x.m)}`).join(' + ') + ` = <b>${fmt(r.M)} u</b>.`, { abs: 0.6 });
  } },
  'chem-procent': { subj: 'chem', title: 'Skład procentowy związku', fn() {
    const f = pick(['H2O', 'CO2', 'Fe2O3', 'CaCO3', 'NaOH', 'SO3', 'C2H6', 'CH4', 'Al2O3', 'C2H5OH', 'NH3', 'MgO']);
    const r = molarMass(f, true);
    const el = pick(r.parts);
    const pct = (100 * el.n * el.m) / r.M;
    return num(`Oblicz zawartość procentową (masową) pierwiastka ${el.s} w ${sub(f)}.`, pct, '%', `%${el.s} = ${el.n}·${fmt(el.m)} / ${fmt(r.M)} · 100% = <b>${fmt(pct, 2)}%</b>.`, { abs: 0.15 });
  } },
  'chem-cp': { subj: 'chem', title: 'Stężenie procentowe', fn() {
    const t = pick(['cp', 'ms', 'dil']);
    if (t === 'cp') { const ms = R(5, 60), mw = R(50, 400); return num(`W ${mw} g wody rozpuszczono ${ms} g soli. Oblicz stężenie procentowe roztworu.`, (100 * ms) / (ms + mw), '%', `Cp = ms/mr·100% = ${ms}/(${ms} + ${mw})·100% = <b>${fmt((100 * ms) / (ms + mw), 2)}%</b>.`, { abs: 0.1 }); }
    if (t === 'ms') { const mr = R(2, 20) * 50, cp = pick([2, 4, 5, 8, 10, 12, 15, 20, 25]); return num(`Ile gramów substancji zawiera ${mr} g roztworu o stężeniu ${cp}%?`, (mr * cp) / 100, 'g', `ms = Cp·mr/100% = ${cp}·${mr}/100 = <b>${fmt((mr * cp) / 100)} g</b>.`); }
    const m1 = R(2, 10) * 50, c1 = pick([10, 15, 20, 25, 30, 40]), c2 = pick([2, 4, 5, 8]);
    return num(`Ile gramów wody trzeba dolać do ${m1} g roztworu ${c1}%, aby otrzymać roztwór ${c2}%?`, (m1 * c1) / c2 - m1, 'g', `Masa substancji się nie zmienia: ${m1}·${c1}% = m₂·${c2}% → m₂ = ${fmt((m1 * c1) / c2)} g; wody: <b>${fmt((m1 * c1) / c2 - m1)} g</b>.`);
  } },
  'chem-cm': { subj: 'chem', title: 'Stężenie molowe', fn() {
    const s = pick([['NaOH', 40], ['HCl', 36.5], ['KOH', 56], ['H2SO4', 98], ['NaCl', 58.5], ['KNO3', 101], ['CuSO4', 160]]);
    const t = pick(['cm', 'm', 'dil', 'conv']);
    if (t === 'cm') { const m = pick([2, 4, 5, 8, 10, 20, 0.4, 1.6]), V = pick([0.1, 0.2, 0.25, 0.5, 1, 2]); return num(`W ${fmt(V * 1000)} cm³ roztworu jest ${fmt(m)} g ${sub(s[0])} (M = ${fmt(s[1])} g/mol). Oblicz stężenie molowe.`, m / s[1] / V, 'mol/dm³', `n = m/M = ${fmt(m)}/${fmt(s[1])} = ${fmt(m / s[1], 4)} mol; Cm = n/V = ${fmt(m / s[1], 4)}/${fmt(V)} = <b>${fmt(m / s[1] / V, 3)} mol/dm³</b>.`); }
    if (t === 'm') { const c = pick([0.1, 0.2, 0.5, 1, 2]), V = pick([100, 200, 250, 500]); return num(`Ile gramów ${sub(s[0])} (M = ${fmt(s[1])} g/mol) trzeba odważyć, aby przygotować ${V} cm³ roztworu o stężeniu ${fmt(c)} mol/dm³?`, c * (V / 1000) * s[1], 'g', `n = Cm·V = ${fmt(c)}·${fmt(V / 1000)} = ${fmt(c * V / 1000, 4)} mol; m = n·M = <b>${fmt(c * (V / 1000) * s[1], 3)} g</b>.`); }
    if (t === 'dil') { const c1 = pick([1, 2, 4, 6]), v1 = pick([50, 100, 200, 250]), c2 = pick([0.1, 0.2, 0.25, 0.5]); return num(`Do ${v1} cm³ roztworu o stężeniu ${c1} mol/dm³ dolano wody, otrzymując roztwór ${fmt(c2)} mol/dm³. Oblicz objętość końcową (cm³).`, (c1 * v1) / c2, 'cm³', `C₁V₁ = C₂V₂ → V₂ = ${c1}·${v1}/${fmt(c2)} = <b>${fmt((c1 * v1) / c2)} cm³</b>.`); }
    const cp = pick([10, 20, 30, 36]), d = pick([1.05, 1.1, 1.18, 1.2]);
    return num(`Oblicz stężenie molowe roztworu ${sub(s[0])} o stężeniu ${cp}% i gęstości ${fmt(d)} g/cm³ (M = ${fmt(s[1])} g/mol).`, (cp * d * 1000) / (100 * s[1]), 'mol/dm³', `Weź 1 dm³: m roztworu = ${fmt(d * 1000)} g, m substancji = ${fmt(cp * d * 10)} g, n = ${fmt((cp * d * 10) / s[1], 4)} mol → <b>Cm = ${fmt((cp * d * 1000) / (100 * s[1]), 3)} mol/dm³</b>.`);
  } },
  'chem-mol': { subj: 'chem', title: 'Mol, masa, objętość gazu (warunki normalne)', fn() {
    const g = pick([['CO2', 44], ['O2', 32], ['H2', 2], ['N2', 28], ['CH4', 16], ['NH3', 17], ['SO2', 64], ['C2H2', 26]]);
    const t = pick(['V', 'm', 'N']);
    const n = pick([0.1, 0.25, 0.5, 1.5, 2, 3, 0.2]);
    if (t === 'V') return num(`Jaką objętość w warunkach normalnych zajmuje ${fmt(n * g[1])} g ${sub(g[0])}?`, n * 22.4, 'dm³', `n = m/M = ${fmt(n * g[1])}/${g[1]} = ${fmt(n)} mol; V = n·22,4 dm³/mol = <b>${fmt(n * 22.4)} dm³</b>.`);
    if (t === 'm') return num(`Oblicz masę ${fmt(n * 22.4)} dm³ ${sub(g[0])} (warunki normalne).`, n * g[1], 'g', `n = V/22,4 = ${fmt(n)} mol; m = n·M = ${fmt(n)}·${g[1]} = <b>${fmt(n * g[1])} g</b>.`);
    return num(`Ile cząsteczek zawiera ${fmt(n)} mola ${sub(g[0])}? Podaj wynik jako liczbę ·10²³ (np. 3,01).`, n * 6.02, '·10²³', `N = n·N<sub>A</sub> = ${fmt(n)}·6,02·10²³ = <b>${fmt(n * 6.02)}·10²³</b>.`);
  } },
  'chem-szeregi': { subj: 'chem', title: 'Wzory i nazwy węglowodorów', fn() {
    const PRE = ['met', 'et', 'prop', 'but', 'pent', 'heks', 'hept', 'okt', 'non', 'dek'];
    const n = R(2, 10), ser = pick(['an', 'en', 'yn']);
    const H = ser === 'an' ? 2 * n + 2 : ser === 'en' ? 2 * n : 2 * n - 2;
    const name = ser === 'an' ? PRE[n - 1] + 'an' : n === 2 ? (ser === 'en' ? 'eten' : 'etyn') : n === 3 ? (ser === 'en' ? 'propen' : 'propyn') : PRE[n - 1] + '-1-' + ser;
    const f = `C<sub>${n}</sub>H<sub>${H}</sub>`;
    return single(`<p>Jaki wzór sumaryczny ma <b>${name}</b>?</p>`, f, [`C<sub>${n}</sub>H<sub>${2 * n + 2}</sub>`, `C<sub>${n}</sub>H<sub>${2 * n}</sub>`, `C<sub>${n}</sub>H<sub>${2 * n - 2}</sub>`, `C<sub>${n + 1}</sub>H<sub>${H}</sub>`, `C<sub>${n}</sub>H<sub>${H + 2}</sub>`],
      `<p>Alkany C<sub>n</sub>H<sub>2n+2</sub>, alkeny C<sub>n</sub>H<sub>2n</sub>, alkiny C<sub>n</sub>H<sub>2n−2</sub>; „${PRE[n - 1]}-” oznacza ${n} atomów węgla.</p>`);
  } },
  // ---------------- BIOLOGIA ----------------
  'bio-krzyzowki': { subj: 'bio', title: 'Krzyżówki jednogenowe i dwugenowe', fn() {
    const t = pick(['mono', 'mono2', 'di', 'x', 'abo']);
    if (t === 'mono') return num('Skrzyżowano dwie heterozygoty Aa × Aa (A dominuje nad a). Jaki procent potomstwa będzie miał fenotyp recesywny?', 25, '%', 'Szachownica: AA, Aa, Aa, aa → fenotyp recesywny ma tylko aa: 1/4 = <b>25%</b>.');
    if (t === 'mono2') return num('Krzyżówka testowa: Aa × aa. Jaki procent potomstwa będzie heterozygotami?', 50, '%', 'Gamety: A, a × a → Aa : aa = 1 : 1, czyli <b>50%</b> heterozygot.');
    if (t === 'di') { const q = pick([['oba recesywne (aabb)', 6.25, '1/16'], ['oba dominujące (A_B_)', 56.25, '9/16'], ['dominujący A i recesywny b (A_bb)', 18.75, '3/16']]); return num(`Krzyżówka AaBb × AaBb (geny niezależne, pełna dominacja). Jaki procent potomstwa ma fenotyp: ${q[0]}?`, q[1], '%', `Stosunek fenotypów 9 : 3 : 3 : 1 → ${q[2]} = <b>${fmt(q[1], 2)}%</b>.`, { abs: 0.05 }); }
    if (t === 'x') return num('Matka jest nosicielką hemofilii (X<sup>H</sup>X<sup>h</sup>), ojciec zdrowy (X<sup>H</sup>Y). Jakie jest prawdopodobieństwo (w %), że ich SYN będzie chory?', 50, '%', 'Syn dostaje Y od ojca i jeden z chromosomów X matki: X<sup>H</sup> lub X<sup>h</sup> → <b>50%</b> synów chorych. (Wśród wszystkich dzieci: 25%.)');
    return single('<p>Matka ma grupę krwi A (genotyp I<sup>A</sup>i), ojciec B (I<sup>B</sup>i). Jakie grupy krwi mogą mieć ich dzieci?</p>', 'A, B, AB i 0', ['tylko A i B', 'tylko AB', 'A, B i AB', 'tylko 0'], '<p>Gamety: I<sup>A</sup>, i × I<sup>B</sup>, i → I<sup>A</sup>I<sup>B</sup> (AB), I<sup>A</sup>i (A), I<sup>B</sup>i (B), ii (0) — każda z prawdopodobieństwem 25%.</p>');
  } },
  'bio-hw': { subj: 'bio', title: 'Prawo Hardy’ego–Weinberga', fn() {
    const q = pick([0.01, 0.02, 0.03, 0.04, 0.05, 0.1, 0.2, 0.3]);
    const q2 = q * q;
    return num(`Choroba recesywna występuje u ${fmt(q2 * 100, 4)}% populacji (q² = ${fmt(q2, 6)}). Jaki procent populacji stanowią nosiciele (heterozygoty)? Wynik do dwóch miejsc po przecinku.`, 2 * (1 - q) * q * 100, '%', `q = √${fmt(q2, 6)} = ${fmt(q)}, p = 1 − q = ${fmt(1 - q)}, 2pq = 2·${fmt(1 - q)}·${fmt(q)} = ${fmt(2 * (1 - q) * q, 4)} → <b>${fmt(2 * (1 - q) * q * 100, 2)}%</b>.`, { abs: 0.02 });
  } },
  'bio-kod': { subj: 'bio', title: 'Transkrypcja i translacja', fn() {
    const codons = Object.keys(CODE).filter((c) => CODE[c] !== 'STOP' && c !== 'AUG');
    const mrna = ['AUG', pick(codons), pick(codons), pick(codons)];
    const comp = { A: 'T', U: 'A', G: 'C', C: 'G' };
    const tmpl = mrna.join('').split('').map((x) => comp[x]).join('');
    const t = pick(['mrna', 'aa']);
    if (t === 'mrna') return Q({ t: 'text', stem: `<p>Fragment nici matrycowej DNA: <b>${tmpl}</b>. Zapisz sekwencję mRNA (bez spacji).</p>`, a: [mrna.join(''), mrna.join(' ')], exp: `<p>Komplementarność: A→U, T→A, G→C, C→G. mRNA: <b>${mrna.join(' ')}</b>.</p>` });
    const aa = mrna.map((c) => CODE[c]).join('–');
    const wrong = mrna.map((c) => CODE[c[0] + c[1] + ({ U: 'A', A: 'U', G: 'C', C: 'G' })[c[2]]]).join('–');
    return single(`<p>mRNA: <b>${mrna.join(' ')}</b>. Odczytaj sekwencję aminokwasów (użyj tabeli kodu: Narzędzia → Kod genetyczny).</p>`, aa, [wrong, mrna.slice().reverse().map((c) => CODE[c]).join('–'), mrna.map((c) => CODE[c.split('').reverse().join('')] || 'Gly').join('–')], `<p>Kodon po kodonie: ${mrna.map((c) => c + '→' + CODE[c]).join(', ')}.</p>`);
  } },
};
function gcd(a, b) { return b ? gcd(b, a % b) : a || 1; }
