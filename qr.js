/* A small QR code maker for the save-contact codes on the last slide: byte mode, error level L or M.
   Works offline. Checked module by module against the segno library for every mask.
   QR.make(text) gives the modules, QR.svg(code) draws them, QR.vcard(person) writes a contact card. */
window.QR = (() => {
  'use strict';
  // per version 1 to 40: [error words per block, blocks in group 1, data words in each, blocks in group 2, data words in each]
  const TABLE = {"L":[[7,1,19,0,0],[10,1,34,0,0],[15,1,55,0,0],[20,1,80,0,0],[26,1,108,0,0],[18,2,68,0,0],[20,2,78,0,0],[24,2,97,0,0],[30,2,116,0,0],[18,2,68,2,69],[20,4,81,0,0],[24,2,92,2,93],[26,4,107,0,0],[30,3,115,1,116],[22,5,87,1,88],[24,5,98,1,99],[28,1,107,5,108],[30,5,120,1,121],[28,3,113,4,114],[28,3,107,5,108],[28,4,116,4,117],[28,2,111,7,112],[30,4,121,5,122],[30,6,117,4,118],[26,8,106,4,107],[28,10,114,2,115],[30,8,122,4,123],[30,3,117,10,118],[30,7,116,7,117],[30,5,115,10,116],[30,13,115,3,116],[30,17,115,0,0],[30,17,115,1,116],[30,13,115,6,116],[30,12,121,7,122],[30,6,121,14,122],[30,17,122,4,123],[30,4,122,18,123],[30,20,117,4,118],[30,19,118,6,119]],"M":[[10,1,16,0,0],[16,1,28,0,0],[26,1,44,0,0],[18,2,32,0,0],[24,2,43,0,0],[16,4,27,0,0],[18,4,31,0,0],[22,2,38,2,39],[22,3,36,2,37],[26,4,43,1,44],[30,1,50,4,51],[22,6,36,2,37],[22,8,37,1,38],[24,4,40,5,41],[24,5,41,5,42],[28,7,45,3,46],[28,10,46,1,47],[26,9,43,4,44],[26,3,44,11,45],[26,3,41,13,42],[26,17,42,0,0],[28,17,46,0,0],[28,4,47,14,48],[28,6,45,14,46],[28,8,47,13,48],[28,19,46,4,47],[28,22,45,3,46],[28,3,45,23,46],[28,21,45,7,46],[28,19,47,10,48],[28,2,46,29,47],[28,10,46,23,47],[28,14,46,21,47],[28,14,46,23,47],[28,12,47,26,48],[28,6,47,34,48],[28,29,46,14,47],[28,13,46,32,47],[28,40,47,7,48],[28,18,47,31,48]]};
  const ALIGN = [[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]]; // alignment pattern centres, per version
  const EXP = [], LOG = [];
  for (let i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11D; }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
  const mul = (a, b) => (a && b ? EXP[LOG[a] + LOG[b]] : 0);
  const gen = n => { let p = [1]; for (let i = 0; i < n; i++) { const q = new Array(p.length + 1).fill(0); p.forEach((c, j) => { q[j] ^= c; q[j + 1] ^= mul(c, EXP[i]); }); p = q; } return p; };
  const ecWords = (data, n) => { const g = gen(n), r = new Array(n).fill(0); data.forEach(d => { const f = d ^ r.shift(); r.push(0); if (f) for (let j = 0; j < n; j++) r[j] ^= mul(g[j + 1], f); }); return r; };
  const MASK = [(x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, x => x % 3 === 0, (x, y) => (x + y) % 3 === 0,
    (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => (x * y) % 2 + (x * y) % 3 === 0,
    (x, y) => ((x * y) % 2 + (x * y) % 3) % 2 === 0, (x, y) => (((x + y) % 2) + (x * y) % 3) % 2 === 0];

  function make(text, level = 'M', onlyMask = -1) {
    const bytes = [...new TextEncoder().encode(text)], T = TABLE[level];
    let v = 1;
    while (v <= 40 && 4 + (v < 10 ? 8 : 16) + bytes.length * 8 > (T[v - 1][1] * T[v - 1][2] + T[v - 1][3] * T[v - 1][4]) * 8) v++;
    if (v > 40) throw new Error('QR: text too long');
    const [ecc, b1, d1, b2, d2] = T[v - 1], total = b1 * d1 + b2 * d2;
    // the data as bits: byte mode, length, bytes, end mark, then padding words
    const bits = [], put = (val, n) => { for (let i = n - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
    put(4, 4); put(bytes.length, v < 10 ? 8 : 16); bytes.forEach(b => put(b, 8));
    put(0, Math.min(4, total * 8 - bits.length)); while (bits.length % 8) bits.push(0);
    const words = []; for (let i = 0; i < bits.length; i += 8) words.push(bits.slice(i, i + 8).reduce((a, b) => (a << 1) | b, 0));
    for (let p = 0; words.length < total; p ^= 1) words.push(p ? 0x11 : 0xEC);
    // split into blocks, add error correction, interleave
    const blocks = []; for (let i = 0, k = 0; i < b1 + b2; i++) { const n = i < b1 ? d1 : d2, d = words.slice(k, k += n); blocks.push([d, ecWords(d, ecc)]); }
    const all = []; for (let i = 0; i < Math.max(d1, d2); i++) blocks.forEach(b => { if (i < b[0].length) all.push(b[0][i]); });
    for (let i = 0; i < ecc; i++) blocks.forEach(b => all.push(b[1][i]));

    const N = 17 + 4 * v, m = [], fn = [];
    for (let i = 0; i < N; i++) { m.push(new Array(N).fill(0)); fn.push(new Array(N).fill(false)); }
    const set = (x, y, on) => { m[y][x] = on ? 1 : 0; fn[y][x] = true; };
    [[0, 0], [N - 7, 0], [0, N - 7]].forEach(([x0, y0]) => { for (let dy = -1; dy <= 7; dy++) for (let dx = -1; dx <= 7; dx++) {
      const x = x0 + dx, y = y0 + dy; if (x < 0 || y < 0 || x >= N || y >= N) continue;
      const d = Math.max(Math.abs(dx - 3), Math.abs(dy - 3)); set(x, y, d !== 2 && d !== 4); } });
    for (let i = 8; i < N - 8; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    const A = ALIGN[v - 1], L = A.length;
    A.forEach((y, i) => A.forEach((x, j) => { if ((!i && !j) || (!i && j === L - 1) || (i === L - 1 && !j)) return;
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(x + dx, y + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); }));
    const format = mask => {
      const data = ((level === 'L' ? 1 : 0) << 3) | mask; let r = data;
      for (let k = 0; k < 10; k++) r = (r << 1) ^ ((r >>> 9) * 0x537);
      const f = ((data << 10) | r) ^ 0x5412, b = k => ((f >>> k) & 1) === 1;
      for (let k = 0; k <= 5; k++) set(8, k, b(k));
      set(8, 7, b(6)); set(8, 8, b(7)); set(7, 8, b(8));
      for (let k = 9; k < 15; k++) set(14 - k, 8, b(k));
      for (let k = 0; k < 8; k++) set(N - 1 - k, 8, b(k));
      for (let k = 8; k < 15; k++) set(8, N - 15 + k, b(k));
      set(8, N - 8, true);
    };
    format(0);
    if (v >= 7) { let r = v; for (let k = 0; k < 12; k++) r = (r << 1) ^ ((r >>> 11) * 0x1F25);
      const f = (v << 12) | r; for (let k = 0; k < 18; k++) { const on = ((f >>> k) & 1) === 1, a = N - 11 + (k % 3), b = Math.floor(k / 3); set(a, b, on); set(b, a, on); } }
    // the words go up and down in two-module columns from the bottom right
    let i = 0;
    for (let right = N - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < N; vert++) for (let j = 0; j < 2; j++) {
        const x = right - j, y = ((right + 1) & 2) === 0 ? N - 1 - vert : vert;
        if (!fn[y][x] && i < all.length * 8) { m[y][x] = (all[i >>> 3] >>> (7 - (i & 7))) & 1; i++; }
      }
    }
    const flip = mask => { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!fn[y][x] && MASK[mask](x, y)) m[y][x] ^= 1; };
    const score = () => {
      let p = 0, dark = 0;
      const lines = []; for (let y = 0; y < N; y++) lines.push(m[y]); for (let x = 0; x < N; x++) lines.push(m.map(r => r[x]));
      lines.forEach(line => {
        for (let k = 1, run = 1; k <= N; k++) { if (k < N && line[k] === line[k - 1]) run++; else { if (run >= 5) p += run - 2; run = 1; } }
        const s = '0000' + line.join('') + '0000';
        for (let k = s.indexOf('1011101'); k >= 0; k = s.indexOf('1011101', k + 1)) { if (s.slice(k - 4, k) === '0000' || s.slice(k + 7, k + 11) === '0000') p += 40; }
      });
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { dark += m[y][x]; if (x < N - 1 && y < N - 1) { const c = m[y][x]; if (c === m[y][x + 1] && c === m[y + 1][x] && c === m[y + 1][x + 1]) p += 3; } }
      return p + 10 * (Math.ceil(Math.abs(dark * 20 - N * N * 10) / (N * N)) - 1);
    };
    let best = onlyMask, low = Infinity;
    if (best < 0) for (let k = 0; k < 8; k++) { flip(k); format(k); const s = score(); if (s < low) { low = s; best = k; } flip(k); }
    flip(best); format(best);
    return { size: N, version: v, mask: best, rows: m };
  }

  // the code as an SVG drawing, with a white quiet zone around it
  const svg = (q, pad = 4) => {
    const n = q.size + pad * 2; let d = '';
    q.rows.forEach((row, y) => { for (let x = 0; x < q.size; x++) if (row[x]) { let w = 1; while (row[x + w]) w++; d += `M${x + pad} ${y + pad}h${w}v1h-${w}z`; x += w - 1; } });
    return `<svg class="qr" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" role="img" aria-label="QR code"><rect width="${n}" height="${n}" fill="#fff"/><path d="${d}" fill="#0A0A0B"/></svg>`;
  };

  // a contact card (vCard 3.0) that phones save straight into their contacts
  const vesc = s => String(s).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');
  // a long line is folded into 75-character lines, as contact cards expect (only the photo is that long)
  const fold = l => { const out = [l.slice(0, 75)]; for (let k = 75; k < l.length; k += 74) out.push(' ' + l.slice(k, k + 74)); return out.join('\r\n'); };
  const vcard = c => {
    const parts = c.name.trim().split(/\s+/), last = parts.length > 1 ? parts.pop() : '', first = parts.join(' '), a = c.adr;
    return ['BEGIN:VCARD', 'VERSION:3.0', `N:${vesc(last)};${vesc(first)};;;`, `FN:${vesc(c.name)}`,
      c.org && `ORG:${[c.org, c.unit].filter(Boolean).map(vesc).join(';')}`, c.title && `TITLE:${vesc(c.title)}`,
      c.phone && `TEL;TYPE=CELL,VOICE:${c.phone.replace(/[^\d+]/g, '')}`, c.mail && `EMAIL;TYPE=INTERNET,WORK:${c.mail}`,
      ...(c.urls || []).map(u => `URL:${u}`),
      a && `ADR;TYPE=WORK:;;${[a.street, a.city, a.state, a.pin, a.country].map(x => vesc(x || '')).join(';')}`,
      ...(c.social || []).map(([t, u]) => `X-SOCIALPROFILE;TYPE=${t}:${u}`),
      c.note && `NOTE:${vesc(c.note)}`, c.photo && fold(`PHOTO;ENCODING=b;TYPE=JPEG:${c.photo}`), 'END:VCARD'].filter(Boolean).join('\r\n');
  };
  return { make, svg, vcard };
})();
