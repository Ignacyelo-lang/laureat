// Oficjalne arkusze WKP (Kuratorium Oświaty w Łodzi) — tylko linki, pliki pozostają na stronie kuratorium.
const B = 'https://www.kuratorium.lodz.pl/wp-content/uploads/';
const S = { bio: 'biologii', chem: 'chemii', fiz: 'fizyki', mat: 'matematyki' };
const std = (ym, stage, subj, year, sfx = '') => ({
  test: `${B}${ym}/test-etap-${stage}-wojewodzki-konkurs-przedmiotowy-z-${S[subj]}-${year}${sfx}.docx`,
  key: `${B}${ym}/schemat-oceniania-etap-${stage}-wojewodzki-konkurs-przedmiotowy-z-${S[subj]}-${year}.docx`,
});
const E = [];
const add = (year, stage, subj, files) => E.push({ year, stage, subj, ...files });

// 2026/2027
add('2026/2027', 'szk', 'bio', std('2026/11', 'szkolny', 'bio', '2026-2027'));
add('2026/2027', 'szk', 'mat', std('2026/11', 'szkolny', 'mat', '2026-2027'));
add('2026/2027', 'szk', 'chem', std('2026/11', 'szkolny', 'chem', '2026-2027'));
add('2026/2027', 'szk', 'fiz', std('2026/11', 'szkolny', 'fiz', '2026-2027'));
add('2026/2027', 'rej', 'fiz', std('2026/12', 'rejonowy', 'fiz', '2026-2027'));
add('2026/2027', 'rej', 'chem', { test: B + '2026/12/test-etap-rejonowy-wojewodzki-konkurs-przedmiotowy-z-chemii-2026-2027-3.docx', key: B + '2026/12/schemat-oceniania-etap-rejonowy-wojewodzki-konkurs-przedmiotowy-z-chemii-2026-2027-1.docx' });
// 2025/2026
add('2025/2026', 'woj', 'bio', std('2026/02', 'wojewodzki', 'bio', '2025-2026'));
add('2025/2026', 'woj', 'mat', std('2026/02', 'wojewodzki', 'mat', '2025-2026'));
add('2025/2026', 'woj', 'chem', std('2026/02', 'wojewodzki', 'chem', '2025-2026'));
add('2025/2026', 'woj', 'fiz', std('2026/03', 'wojewodzki', 'fiz', '2025-2026'));
add('2025/2026', 'rej', 'bio', std('2025/11', 'rejonowy', 'bio', '2025-2026'));
add('2025/2026', 'rej', 'mat', std('2025/11', 'rejonowy', 'mat', '2025-2026'));
add('2025/2026', 'rej', 'chem', std('2025/12', 'rejonowy', 'chem', '2025-2026'));
add('2025/2026', 'rej', 'fiz', std('2025/12', 'rejonowy', 'fiz', '2025-2026'));
for (const s of ['bio', 'mat', 'chem', 'fiz']) add('2025/2026', 'szk', s, std('2025/10', 'szkolny', s, '2025-2026'));
// 2024/2025
for (const s of ['bio', 'mat', 'chem', 'fiz']) add('2024/2025', 'woj', s, std('2025/01', 'wojewodzki', s, '2024-2025'));
add('2024/2025', 'rej', 'bio', std('2024/11', 'rejonowy', 'bio', '2024-2025'));
for (const s of ['mat', 'chem', 'fiz']) add('2024/2025', 'rej', s, std('2024/12', 'rejonowy', s, '2024-2025'));
add('2024/2025', 'szk', 'bio', std('2024/10', 'szkolny', 'bio', '2024-2025'));
add('2024/2025', 'szk', 'mat', std('2024/10', 'szkolny', 'mat', '2024-2025'));
add('2024/2025', 'szk', 'chem', std('2024/11', 'szkolny', 'chem', '2024-2025'));
add('2024/2025', 'szk', 'fiz', std('2024/11', 'szkolny', 'fiz', '2024-2025'));
// 2023/2024
const w24 = (s) => ({ test: `${B}2024/03/test-etap-wojewodzki-wojewodzki-konkurs-przedmiotowy-z-${S[s]}-2023-2024.docx`, key: `${B}2024/03/schemat-oceniania-wojewodzki-konkurs-przedmiotowy-${s === 'chem' ? 'z-chemii-etap-wojewodzki' : 'etap-wojewodzki-z-' + S[s]}-2023-2024.docx` });
for (const s of ['bio', 'mat', 'chem', 'fiz']) add('2023/2024', 'woj', s, w24(s));
add('2023/2024', 'rej', 'bio', { test: B + '2024/03/test-etap-rejonowy-wojewodzki-konkurs-przedmiotowy-z-biologii-2023-2024-1.docx', key: B + '2024/03/schemat-oceniania-etap-rejonowy-wojewodzki-konkurs-przedmiotowy-z-biologii-2023-2024.docx' });
add('2023/2024', 'rej', 'mat', std('2024/02', 'rejonowy', 'mat', '2023-2024'));
add('2023/2024', 'rej', 'fiz', std('2024/02', 'rejonowy', 'fiz', '2023-2024'));
add('2023/2024', 'rej', 'chem', { test: B + '2024/02/test-etap-rejonowy-wkp-z-chemii.docx', key: B + '2024/02/schemat-oceniania-wkp-etap-rejonowy-z-chemii.docx' });
for (const s of ['bio', 'mat', 'chem', 'fiz']) add('2023/2024', 'szk', s, std('2023/11', 'szkolny', s, '2023-2024'));
// 2022/2023
add('2022/2023', 'woj', 'bio', { test: B + '2023/03/test-etap-wojewodzki-biologia.pdf', key: B + '2023/03/schemat-oceniania-etap-wojewodzki-biologia.pdf' });
add('2022/2023', 'woj', 'chem', { test: B + '2023/03/test-etap-wojewodzki-chemia.pdf', key: B + '2023/03/schemat-oceniania-etap-wojewodzki-chemia.pdf' });
add('2022/2023', 'woj', 'fiz', { test: B + '2023/03/test-etap-wojewodzki-fizyka.pdf', key: B + '2023/03/schemat-oceniania-etap-wojewodzki-fizyka.pdf' });
add('2022/2023', 'woj', 'mat', { test: B + '2023/03/test-etap-woj-z-matematyki.docx' });
add('2022/2023', 'rej', 'mat', { test: B + '2023/02/test-etap-rejonowy-matematyka.docx', key: B + '2023/02/klucz_etap-rejonowy-matematyka.docx' });
add('2022/2023', 'rej', 'bio', { test: B + '2023/02/etap-rejonowy-biologia.doc' });
add('2022/2023', 'rej', 'chem', { test: B + '2023/02/test-etap-rejonowy-chemia.docx', key: B + '2023/02/schemat-oceniania-etap-rejonowy-chemia.docx' });
add('2022/2023', 'rej', 'fiz', { test: B + '2023/02/test-etap-rejonowy-wkp-z-fizyki-1.pdf', key: B + '2023/02/schemat-oceniania-etap-rejonowy-wkp-fizyka.docx' });
add('2022/2023', 'szk', 'chem', { test: B + '2022/11/test-chemia.pdf', key: B + '2022/11/schemat-chemia.pdf' });

export const ARCHIVE = {
  source: 'https://www.kuratorium.lodz.pl/kategoria/wojewodzkie-konkursy-przedmiotowe-2026-2027/',
  tables: 'https://cke.gov.pl/images/_EGZAMIN_MATURALNY_OD_2015/Informatory/2009-2014/tablice_chemia.pdf',
  items: E,
  facts: [
    'Etap wojewódzki trwa 120 minut (etap rejonowy 90 min, szkolny 60 min).',
    'Laureat: co najmniej 90% punktów na etapie wojewódzkim (jeśli próg osiągnie mniej niż 20% uczestników, laureatami zostaje 20% najlepszych).',
    'Finalista: co najmniej 50% punktów na etapie wojewódzkim.',
    'Fizyka 2025/26 (woj.): 19 zadań, 100 pkt — dużo wieloetapowych obliczeń, także z działów szkolnego i rejonowego.',
    'Chemia 2025/26 (woj.): 19 zadań — stężenia i hydraty, reakcje nieorganiczne, izomeria, homologi, etyn, alkohole, kwasy i estry, wzór ze spalania.',
    'Matematyka 2025/26 (woj.): 14 zadań — zadania zamknięte 3 pkt i otwarte do 7 pkt, wzory skróconego mnożenia, równania w liczbach całkowitych, geometria płaska i przestrzenna.',
    'Biologia 2025/26 (woj.): 25 zadań — genetyka, ewolucja, ekologia i ochrona przyrody oraz zadania z wcześniejszych etapów.',
  ],
};
