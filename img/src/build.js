// Графика README: баннер, полосы разделов, схема конвейера, график по неделям.
// Надписи превращаются в кривые: GitHub не грузит внешние шрифты в SVG.
// Запуск — из любой папки, где поставлены пакеты:
//   npm i opentype.js @fontsource/jost @fontsource/golos-text
//   NODE_PATH=$PWD/node_modules node <репо>/img/src/build.js
// Новая неделя — строка в WEEKS (и в таблицах README, цифры — из отчёта ретро).
const fs = require('fs'), path = require('path');
const opentype = require('opentype.js');
const OUT = path.resolve(__dirname, '..');

const WEEKS = [ // [рус, англ, слито PR, оценка $]; null — нет замера
  ['01–07.10', 'Oct 1–7', 41, null],
  ['08–12.10', 'Oct 8–12', 24, 52],
  ['13–14.10', 'Oct 13–14', 3, 3],
  ['15–21.10', 'Oct 15–21', 44, 92],
  ['22–28.10', 'Oct 22–28', 35, 101],
  ['29.10–04.11', 'Oct 29 – Nov 4', 48, 69],
  ['05–11.11', 'Nov 5–11', 33, 140],
  ['12–18.11', 'Nov 12–18', 68, 289],
  ['19–25.11', 'Nov 19–25', 24, 127],
  ['26.11–08.12', 'Nov 26 – Dec 8', null, null],
  ['09–15.12', 'Dec 9–15', 6, 51],
  ['16–22.12', 'Dec 16–22', 121, 479],
];

const STATS = { // [число, две строки подписи]; те же числа — в alt картинки в README
  ru: [['9', 'приложений и бот,', 'два — с сервером'], ['600+', 'слитых PR агентов', 'с 01.10.2026'], ['≈ 2,7 $', 'крупная задача', 'по медиане'], ['256', 'решений записаны', 'с «почему так»']],
  en: [['9', 'apps and a bot,', 'two with a server'], ['600+', 'merged agent PRs', 'since Oct 1, 2026'], ['≈ $2.7', 'a large task', 'by median'], ['256', 'decisions recorded,', 'each with its "why"']],
};

const THEMES = {
  light: { surface: '#ffffff', panel: '#e9eef4', ink: '#16202c', mute: '#51606e', line: '#8098b0', gold: '#b8790a', mark: '#d99a16', onGold: '#16202c', blue: '#2f6fae' },
  dark: { surface: '#0d1117', panel: '#161e29', ink: '#f0f3f6', mute: '#9fadba', line: '#58728e', gold: '#c48f17', mark: '#e3a92c', onGold: '#161e29', blue: '#4f8fd0' },
};

// --- текст кривыми -------------------------------------------------------
const cache = {};
function font(family, subset, weight) {
  const key = `${family}-${subset}-${weight}`;
  if (!cache[key]) {
    const b = fs.readFileSync(require.resolve(`@fontsource/${family}/files/${key}-normal.woff`));
    cache[key] = opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
  }
  return cache[key];
}
// нет знака в шрифте — берётся из golos-text, нет и там — ошибка, а не пропуск
const has = (f, ch) => f.charToGlyphIndex(ch) > 0;
function pick(ch, family, weight) {
  const sub = /[\u0400-\u04ff]/.test(ch) ? 'cyrillic' : 'latin';
  const f = [font(family, sub, weight), font('golos-text', sub, 600)].find(x => has(x, ch));
  if (!f) throw new Error(`нет знака «${ch}» в шрифтах`);
  return f;
}
function runs(str, family, weight) {
  const out = [];
  for (const ch of str) {
    if (ch === '≈') { out.push({ f: pick('~', family, weight), s: '~', twice: true }); continue; } // знака нет ни в одном: две тильды
    const f = pick(ch, family, weight), last = out[out.length - 1];
    if (last && last.f === f && !last.twice) last.s += ch; else out.push({ f, s: ch });
  }
  return out;
}
function text(str, x, y, size, fill, { family = 'golos-text', weight = 500, anchor = 'start' } = {}) {
  const rs = runs(str, family, weight);
  const w = rs.reduce((a, r) => a + r.f.getAdvanceWidth(r.s, size), 0);
  let cx = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  let d = '';
  for (const r of rs) {
    for (const dy of r.twice ? [-0.1, 0.1] : [0]) d += r.f.getPath(r.s, cx, y + dy * size, size).toPathData(1);
    cx += r.f.getAdvanceWidth(r.s, size);
  }
  return `<path fill="${fill}" d="${d}"/>`;
}
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const svg = (w, h, title, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(title)}"><title>${esc(title)}</title>${body}</svg>\n`;
const save = (name, s) => fs.writeFileSync(path.join(OUT, name), s);
const line = (d, c, w = 5, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const ring = (x, y, r, bg, c, w = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${bg}" stroke="${c}" stroke-width="${w}"/>`;
const tick = (x, y, k, c) => line(`M${x - 11 * k} ${y + 1 * k}l${8 * k} ${8 * k}l${15 * k} ${-17 * k}`, c, 6 * k);

// --- баннер --------------------------------------------------------------
function banner(t, L) {
  const W = 846, H = 236, y0 = 118;
  let b = `<rect width="${W}" height="${H}" rx="14" fill="${t.panel}"/>`;
  // пять линий сходятся в одну — и в одну станцию «слить»
  const src = [[500, 38, 610], [462, 78, 575], [540, 158, 640], [480, 198, 575]];
  for (const [x, y, turn] of src) {
    const dy = y0 - y, k = Math.abs(dy);
    b += line(`M${x} ${y}H${turn}l${k} ${dy}`, t.line, 6);
  }
  b += line(`M446 ${y0}H770`, t.mark, 9);
  for (const [x, y] of src) b += ring(x, y, 8, t.panel, t.line, 5);
  b += ring(446, y0, 10, t.panel, t.mark, 6);
  b += `<circle cx="770" cy="${y0}" r="37" fill="${t.panel}"/><circle cx="770" cy="${y0}" r="31" fill="${t.mark}"/>` + tick(769, y0, 1.15, t.onGold);
  b += text(L.name, 36, 118, 104, t.ink, { family: 'jost', weight: 700 });
  b += text(L.l1, 40, 166, 26, t.ink) + text(L.l2, 40, 200, 26, t.ink);
  return svg(W, H, L.alt, b);
}

// --- четыре цифры: два на два, чтобы читались и на телефоне --------------
function stats(t, S) {
  const W = 846, H = 196;
  let b = `<path d="M423 14V182M0 98H846" stroke="${t.line}" stroke-opacity=".45" stroke-width="2"/>`;
  S.forEach(([n, l1, l2], i) => {
    const x = i % 2 ? 451 : 4, y = i < 2 ? 0 : 100;
    b += text(n, x, y + 65, 48, t.ink, { family: 'jost', weight: 700 });
    b += text(l1, x + 184, y + 43, 21, t.ink) + text(l2, x + 184, y + 70, 21, t.mute);
  });
  return svg(W, H, S.map(q => q.join(' ')).join(' · '), b);
}

// --- полоса раздела: линия с шестью станциями, текущая — золотая ----------
function strip(t, i, n = 6) {
  const W = 846, H = 36, y = 18, x = k => 18 + k * (W - 36) / (n - 1);
  let b = line(`M${x(0)} ${y}H${x(n - 1)}`, t.line, 5);
  if (i) b += line(`M${x(0)} ${y}H${x(i)}`, t.mark, 5);
  for (let k = 0; k < n; k++) if (k !== i) b += ring(x(k), y, 7, t.surface, k < i ? t.mark : t.line, 5);
  b += `<circle cx="${x(i)}" cy="${y}" r="18" fill="${t.surface}"/><circle cx="${x(i)}" cy="${y}" r="14" fill="${t.mark}"/>`;
  return svg(W, H, `${i + 1} / ${n}`, b);
}

// --- схема конвейера -----------------------------------------------------
function scheme(t, L) {
  const W = 846, H = 474, X = [106, 318, 530, 742], r1 = 194, r2 = 356;
  const opt = { anchor: 'middle' };
  let b = '';
  const dash = ' stroke-dasharray="1 11"';
  // линии возврата: вверх, вбок, вверх — со скруглением, как на схеме метро
  const back = (from, to, y) => `M${from} ${r2}V${y + 18}Q${from} ${y} ${from + 18} ${y}H${to - 18}Q${to} ${y} ${to} ${y - 18}V${r1}`;
  b += line(back(X[1], X[2], 296), t.mark, 5) + line(back(X[0], X[1], 256), t.line, 5, dash);
  // по расписанию → в спецификатора
  b += line(`M${X[1]} 44H230Q212 44 212 62V${r1}`, t.line, 5, dash);
  // основная линия
  b += line(`M${X[0]} ${r1}H${X[3] + 30}Q${X[3] + 66} ${r1} ${X[3] + 66} ${r1 + 36}V${r2 - 36}Q${X[3] + 66} ${r2} ${X[3] + 30} ${r2}H${X[1]}`, t.mark, 8);
  b += line(`M${X[1]} ${r2}H${X[0]}`, t.line, 5);
  // куда идёт поток
  const arrow = (x, y, a, c) => `<path fill="${c}" stroke="${c}" stroke-width="3" stroke-linejoin="round" transform="translate(${x} ${y}) rotate(${a})" d="M-9 -11L11 0L-9 11z"/>`;
  b += arrow(270, r1, 0, t.mark) + arrow(425, r1, 0, t.mark) + arrow(638, r1, 0, t.mark) + arrow(X[3] + 66, 276, 90, t.mark)
    + arrow(634, r2, 180, t.mark) + arrow(422, r2, 180, t.mark) + arrow(208, r2, 180, t.line)
    + arrow(X[2], 236, -90, t.mark) + arrow(X[1], 228, -90, t.line);
  X.forEach((x, k) => { b += ring(x, r1, 11, t.surface, t.mark, 6); });
  b += ring(X[3], r2, 11, t.surface, t.mark, 6) + ring(X[2], r2, 11, t.surface, t.mark, 6);
  b += ring(X[0], r2, 10, t.surface, t.line, 5) + ring(X[1], 44, 10, t.surface, t.line, 5);
  b += `<circle cx="${X[1]}" cy="${r2}" r="30" fill="${t.surface}"/><circle cx="${X[1]}" cy="${r2}" r="24" fill="${t.mark}"/>` + tick(X[1] - 1, r2, 0.9, t.onGold);
  const lab = (x, y, [h, ...rest]) => {
    let s = text(h, x, y, 24, t.ink, { ...opt, weight: 600 });
    rest.forEach((q, i) => { s += text(q, x, y + 25 + i * 23, 20, t.mute, opt); });
    return s;
  };
  L.top.forEach((l, k) => { b += lab(X[k], r1 - 28 - 23 * (l.length - 1) - (l.length > 1 ? 4 : 0), l); });
  L.bottom.forEach((l, k) => { b += lab(X[k], r2 + 56, l); });
  b += text(L.sched[0], X[1] + 24, 36, 24, t.ink, { weight: 600 }) + text(L.sched[1], X[1] + 24, 62, 20, t.mute);
  L.next.forEach((q, i) => { b += text(q, X[2] + 22, r1 + 66 + i * 24, 20, t.mute); });
  L.finds.forEach((q, i) => { b += text(q, X[0] + 20, r2 - 70 + i * 24, 20, t.mute); });
  return svg(W, H, L.alt, b);
}

// --- график: две панели на общих строках ----------------------------------
function chart(t, L, col) {
  const W = 760, rowH = 31, top = 80, H = top + WEEKS.length * rowH + 10;
  const P = [{ x: 178, w: 226, c: t.gold, k: 2 }, { x: 480, w: 226, c: t.blue, k: 3 }];
  let b = '';
  P.forEach((p, i) => {
    b += text(L.panels[i][0], p.x, 26, 23, t.ink, { weight: 600 }) + text(L.panels[i][1], p.x, 52, 19, t.mute);
    const max = Math.max(...WEEKS.map(r => r[p.k] || 0));
    WEEKS.forEach((r, j) => {
      const y = top + j * rowH, h = 17, v = r[p.k];
      if (v == null) { b += text('—', p.x + 6, y + 15, 19, t.mute); return; }
      const w = Math.max(3, v / max * p.w), q = Math.min(4, w / 2);
      b += `<path fill="${p.c}" d="M${p.x} ${y}h${(w - q).toFixed(1)}q${q} 0 ${q} ${q}v${h - 2 * q}q0 ${q} ${-q} ${q}h${-(w - q).toFixed(1)}z"/>`;
      b += text(String(v) + (p.k === 3 && L.star[r[0]] ? '*' : ''), p.x + w + 8, y + 15, 19, t.ink, { weight: 500 });
    });
    b += `<path d="M${p.x} ${top - 6}V${H - 8}" stroke="${t.line}" stroke-width="1"/>`;
  });
  WEEKS.forEach((r, j) => { b += text(r[col], 160, top + j * rowH + 15, 19, t.mute, { anchor: 'end' }); });
  return svg(W, H, L.alt, b);
}

const TXT = {
  ru: {
    banner: { name: 'Штаб', l1: 'На входе — задача текстом,', l2: 'на выходе — слитый код', alt: '«Штаб» — конвейер ИИ-агентов: на входе задача текстом, на выходе слитый код' },
    scheme: {
      top: [['Задача', 'текстом или', 'боту'], ['Спецификатор', 'признаки', '«готово»'], ['Очередь'], ['Исполнитель', 'код, тесты,', 'снимки экранов']],
      bottom: [['Приёмщик', 'проходит слитое', 'как пользователь'], ['Человек', '«слить»', 'с телефона'], ['Ревьюер', 'вердикт'], ['Автопроверки']],
      sched: ['Ретро · аналитик · консультант', 'правят инструкции, предлагают задачи'],
      next: ['следующая задача', 'стартует сама'], finds: ['находки —', 'задачами'],
      alt: 'Схема конвейера: задача текстом или сообщение боту → спецификатор (признаки «готово») → очередь → исполнитель (код, тесты, снимки экранов) → автопроверки → ревьюер (вердикт) → человек («слить» с телефона). После слияния следующая задача стартует из очереди сама. Приёмщик проходит слитое как пользователь, находки возвращаются задачами. Ретро, аналитик и консультант правят инструкции и предлагают задачи.',
    },
    chart: { panels: [['Слито PR агентов', 'штук за период'], ['Оценка работы, $', 'мера объёма, не счёт']], star: { '29.10–04.11': 1 }, alt: 'Слитые PR агентов и оценка объёма работы в долларах по периодам с 01.10 по 22.12.2026; числа — в таблице под графиком' },
  },
  en: {
    banner: { name: 'Shtab', l1: 'A task in plain text goes in,', l2: 'merged code comes out', alt: 'Shtab, an AI agent pipeline: a task in plain text goes in, merged code comes out' },
    scheme: {
      top: [['Task', 'plain text or', 'bot message'], ['Specifier', 'acceptance', 'criteria'], ['Queue'], ['Executor', 'code, tests,', 'screenshots']],
      bottom: [['Tester', 'walks through it', 'as a user'], ['Human', 'merges from', 'the phone'], ['Reviewer', 'verdict'], ['Checks', 'automated']],
      sched: ['Retro · analyst · consultant', 'fix instructions, propose tasks'],
      next: ['the next task', 'starts by itself'], finds: ['findings', 'become tasks'],
      alt: 'Pipeline diagram: task in plain text or a bot message → specifier (acceptance criteria) → queue → executor (code, tests, screenshots) → automated checks → reviewer (verdict) → human (merges from the phone). After a merge the next task starts from the queue by itself. The acceptance tester walks through what was merged as a user, and findings come back as tasks. Retro, analyst and consultant fix instructions and propose tasks.',
    },
    chart: { panels: [['Merged agent PRs', 'per period'], ['Work estimate, $', 'a measure, not a bill']], star: { '29.10–04.11': 1 }, alt: 'Merged agent PRs and the dollar estimate of work by period, Oct 1 – Dec 22, 2026; the numbers are in the table below the chart' },
  },
};

for (const [th, t] of Object.entries(THEMES)) {
  for (const [lang, L] of Object.entries(TXT)) {
    save(`banner-${lang}-${th}.svg`, banner(t, L.banner));
    save(`stats-${lang}-${th}.svg`, stats(t, STATS[lang]));
    save(`scheme-${lang}-${th}.svg`, scheme(t, L.scheme));
    save(`weeks-${lang}-${th}.svg`, chart(t, L.chart, lang === 'ru' ? 0 : 1));
  }
  for (let i = 0; i < 6; i++) save(`section-${i + 1}-${th}.svg`, strip(t, i));
}
