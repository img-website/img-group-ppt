(() => {
  'use strict';
  const D = window.DECK, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  // The deck always animates, also when Windows or the phone has "animation effects" switched off.
  // Add ?still to the link for a version without motion.
  const STILL = new URLSearchParams(location.search).has('still');

  /* ---------- small building blocks ---------- */
  const ICON = {
    school: '<path d="M3 21h18"/><path d="M5 21V10l7-5 7 5v11"/><path d="M10 21v-5h4v5"/><path d="M12 5V2h3"/>',
    steth: '<path d="M11 2v2M5 2v2"/><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/>',
    building: '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4M10 10h4M10 14h4M10 18h4"/>',
    bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
    bike: '<circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/>',
    bank: '<path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7"/><path d="m12 2 8 5H4z"/>',
    plane: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
    truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
    video: '<path d="m16 13 5.2 3.5a.5.5 0 0 0 .8-.4V7.9a.5.5 0 0 0-.8-.4L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
    cal: '<path d="M8 2v4M16 2v4"/><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/>',
    car: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    pin: '<path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    call: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
    heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',
    chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    dots: '<circle cx="5" cy="12" r=".7"/><circle cx="12" cy="12" r=".7"/><circle cx="19" cy="12" r=".7"/>',
    home: '<path d="m3 10 9-7 9 7v11h-6v-7H9v7H3z"/>',
    plus: '<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M8 12h8M12 8v8"/>',
    reels: '<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M3 8h18M8 3l3 5M14 3l3 5"/><path d="m10 12 5 2.7-5 2.7z"/>',
    user: '<circle cx="12" cy="8" r="4.5"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/>',
    vol: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
    back: '<path d="m15 18-6-6 6-6"/>', fwd: '<path d="m9 18 6-6-6-6"/>',
    share: '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13"/>',
    tabs: '<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M16 8V6a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v7a3 3 0 0 0 3 3h2"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    ticks: '<path d="m1.5 12.5 4.5 4.5 8.5-9"/><path d="m11 16.5.5.5 8.5-9"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
    wa: '<path d="M3.5 20.5 5 16.2A8.6 8.6 0 1 1 8 19.2Z"/><path d="M9.3 8.4c.3-.5.9-.5 1.1 0l.6 1.3c.1.3.1.6-.2.8l-.5.5a6 6 0 0 0 2.6 2.6l.5-.5c.2-.2.5-.3.8-.2l1.3.6c.5.2.5.8 0 1.1-.8.6-1.8.8-2.7.4a9 9 0 0 1-4.4-4.4c-.4-.9-.2-1.9.4-2.6Z"/>',
    chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
    fb: '<path d="M15 3h-2.5A4.5 4.5 0 0 0 8 7.5V10H5.5v4H8v7h4v-7h3l1-4h-4V8a1 1 0 0 1 1-1h3z"/>',
    ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".7"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    form: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M16 4a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3"/>',
    door: '<path d="M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17"/><path d="M2.5 21h19"/><circle cx="15" cy="12.5" r=".9"/>',
    funnel: '<path d="M3 4h18l-7 8.5V19l-4 2v-8.5z"/>',
    transfer: '<path d="m17 3 4 4-4 4"/><path d="M21 7H9"/><path d="m7 21-4-4 4-4"/><path d="M3 17h12"/>',
    doc: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    lang: '<path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    spark: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8Z"/>',
    in: '<rect x="2.5" y="2.5" width="19" height="19" rx="4"/><path d="M7.5 10.5v6M7.5 7.4v.1M11.5 16.5v-6M11.5 13a2.5 2.5 0 0 1 5 0v3.5"/>',
    yt: '<rect x="2" y="5" width="20" height="14" rx="4.5"/><path d="m10 9 5 3-5 3z"/>',
    code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
    phone: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
    box: '<path d="m21 8-9-5-9 5v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
    wallet: '<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5"/><path d="M16.5 14h.5"/>',
    pill: '<path d="m10.5 20.5 10-10a5 5 0 0 0-7-7l-10 10a5 5 0 0 0 7 7Z"/><path d="m8.5 8.5 7 7"/>',
    wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',
    shirt: '<path d="M20.4 6.6 16 4a4 4 0 0 1-8 0L3.6 6.6a1 1 0 0 0-.4 1.3l1.2 2.4a1 1 0 0 0 1.2.5L7 10v10a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V10l1.4.8a1 1 0 0 0 1.2-.5l1.2-2.4a1 1 0 0 0-.4-1.3Z"/>',
    drop: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5S12.5 5 12 2.5C11.5 5 10 7.4 8 9.5S5 13 5 15a7 7 0 0 0 7 7Z"/>',
    dumbbell: '<path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11"/>',
    grad: '<path d="M22 10 12 5 2 10l10 5z"/><path d="M6 12v5c3 2 9 2 12 0v-5M22 10v6"/>',
    clip: '<rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 2h6v4H9z"/><path d="m9 14 2 2 4-4"/>',
    play: '<rect x="2" y="4" width="20" height="14" rx="3"/><path d="m10 8 5 3-5 3z"/><path d="M8 22h8"/>',
    live: '<circle cx="12" cy="12" r="2"/><path d="M16.2 7.8a6 6 0 0 1 0 8.4M7.8 16.2a6 6 0 0 1 0-8.4M19.1 4.9a10 10 0 0 1 0 14.2M4.9 19.1a10 10 0 0 1 0-14.2"/>',
    paw: '<circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.8 1C6.5 17.5 6.5 17 4.5 16.8A3.5 3.5 0 0 1 5.5 10Z"/>',
    store: '<path d="M3 9 4.5 4h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v9h14v-9M10 21v-5h4v5"/>',
    coins: '<circle cx="8" cy="8" r="6"/><path d="M18.1 10.4A6 6 0 1 1 10.3 18M7 6h1v4"/>',
    hospital: '<path d="M12 6v4M10 8h4"/><path d="M4 22V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16"/><path d="M2 22h20M10 22v-4h4v4"/>',
    utensils: '<path d="M3 2v7a3 3 0 0 0 3 3v10M9 2v7a3 3 0 0 1-3 3M6 2v5"/><path d="M19 15V2a5 5 0 0 0-5 5v6a2 2 0 0 0 2 2h3v7"/>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
    palette: '<circle cx="13.5" cy="6.5" r=".6"/><circle cx="17.5" cy="10.5" r=".6"/><circle cx="8.5" cy="7.5" r=".6"/><circle cx="6.5" cy="12.5" r=".6"/><path d="M12 2a10 10 0 0 0 0 20 2 2 0 0 0 2-2 2 2 0 0 1 2-2h2a4 4 0 0 0 4-4A10 10 0 0 0 12 2"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
    sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
    rocket: '<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1"/><path d="m12 15-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2"/><path d="M9 12H4s.6-3 2-4c1.6-1 5 0 5 0M12 15v5s3-.6 4-2c1-1.6 0-5 0-5"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
    trend: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    torch: '<path d="M18 6c0 2-2 2-2 4v10a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V10c0-2-2-2-2-4V2h12z"/><path d="M6 6h12M12 12v.01"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z"/><path d="M2 21c0-3 1.9-5.4 5.1-6"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3.3.4 1 1.2 2 2.5 2.8Z"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M8 16H3v5"/>'
  };
  const I = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
  const esc = t => t.replace(/&/g, '&amp;');
  // a title that types itself, letter by letter
  const type = (text, cls, delay = 300, speed = 50, tag = 'h2') => {
    let i = 0; const n = text.replace(/[ |]/g, '').length;
    const html = text.split('|').map(line => line.split(' ').map(w =>
      `<span class="w">${[...w].map(c => `<b style="--i:${i};--t:${Math.round(i++ / (n - 1) * 100)}%">${esc(c)}</b>`).join('')}</span>`).join(' ')).join('<br>');
    return `<${tag} class="type ${cls}" aria-label="${esc(text.replace('|', ' '))}" style="--d:${delay}ms;--sp:${speed}ms"><span aria-hidden="true">${html}</span></${tag}>`;
  };
  // a title whose lines fly in with the slide. data-m = "extra distance, how late, turn"
  const fly = (text, cls) => `<h2 class="${cls}">${text.split('|').map((l, i) => `<span class="ln" data-m="${(.16 + i * .12).toFixed(2)},${(.25 + i * .3).toFixed(2)}">${esc(l)}</span>`).join(' ')}</h2>`;
  const status = `<div class="status"><span>9:41</span><svg viewBox="0 0 68 16" aria-hidden="true"><rect x="0" y="10" width="3.6" height="5" rx="1"/><rect x="5.4" y="7.500" width="3.6" height="7.5" rx="1"/><rect x="10.8" y="4.5" width="3.6" height="10.5" rx="1"/><rect x="16.2" y="1" width="3.6" height="14" rx="1"/><path d="M33.5 3.200c2.600 0 4.900 1 6.600 2.700l1.300-1.400A11.300 11.300 0 0 0 33.500 1.200c-3 0-5.800 1.200-7.900 3.300l1.300 1.400a9.300 9.300 0 0 1 6.600-2.700Zm0 4.400c1.400 0 2.700.600 3.600 1.500l1.400-1.400a7 7 0 0 0-10 0l1.400 1.400c.900-.900 2.200-1.500 3.600-1.500Zm2 3a2.900 2.900 0 0 0-4 0l2 2.200Z"/><rect x="46.5" y="1.5" width="17.5" height="12.6" rx="3.8" fill="none" stroke="currentColor" stroke-opacity=".45"/><rect x="48.200" y="3.200" width="14.1" height="9.200" rx="2.4"/><path d="M65.4 5.7v4.200c.9-.4 1.4-1.200 1.4-2.1s-.5-1.700-1.4-2.100Z" opacity=".5"/></svg></div>`;
  const reel = n => `<div class="reel"><video muted loop playsinline preload="none" poster="video/${n}.jpg" src="video/${n}.mp4"></video><i class="veil"></i>${status}
    <div class="acts">${I('heart')}${I('chat')}${I('send')}${I('dots')}</div>
    <div class="by"><u><img src="assets/icon-boostronixx.png" alt=""></u><strong>BoostronixX</strong><em>Follow</em></div>
    <div class="seek"><i></i></div><div class="cmt">Add a comment</div><div class="dock">${I('home')}${I('search')}${I('plus')}${I('reels', 'on')}${I('user')}</div></div>`;

  /* ---------- real devices: photo-real frames with a live screen fitted behind the glass ---------- */
  const DEV = {
    'phone-l': [402, 880, [[.11968, .02008], [.96578, .04051], [.919, .96122], [.08037, .98133]]],
    'phone-r': [402, 880, [[.03422, .04051], [.88032, .02008], [.91963, .98133], [.081, .96122]]],
    'phone-f': [402, 880, [[.05394, .02258], [.94606, .02258], [.94606, .97742], [.05394, .97742]]],
    laptop: [1320, 857, [[.10865, .02052], [.89135, .02052], [.89803, .73682], [.10197, .73682]]],
    // the chair photo is shown mirrored (slide 3), so these corners are mirrored too: x becomes 1 - x
    'table-laptop': [1320, 857, [[.27928, .22555], [.62523, .21229], [.6802, .39448], [.33398, .4279]]],
    'im-hand': [402, 880, [[.64791, .13448], [.82305, .12925], [.82818, .82403], [.65406, .83032]]],
    'table-phone': [402, 880, [[.26006, .32754], [.34183, .31913], [.3851, .46454], [.30235, .47431]]]
  };
  const screen = (kind, inner) => `<div class="scr ${kind}-scr" data-fit="${kind}">${inner}</div>`;
  const device = (kind, inner, cls = '', m = '.10,0,-46') => `<div class="dev ${kind} ${cls}" data-m="${m}"><div class="float"><i class="shade"></i>${screen(kind, inner)}<img class="frame" src="assets/${kind}.webp" alt=""></div></div>`;
  const fitScreen = el => {
    const [w, h, q] = DEV[el.dataset.fit], box = el.parentElement, W = box.offsetWidth, H = box.offsetHeight; if (!W) return;
    const cx = q.reduce((a, p) => a + p[0], 0) / 4, cy = q.reduce((a, p) => a + p[1], 0) / 4, grow = 1.006;
    const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q.map(p => [(cx + (p[0] - cx) * grow) * W, (cy + (p[1] - cy) * grow) * H]);
    const dx1 = x1 - x2, dx2 = x3 - x2, sx = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, sy = y0 - y1 + y2 - y3, d = dx1 * dy2 - dx2 * dy1;
    const g = (sx * dy2 - dx2 * sy) / d, k = (dx1 * sy - sx * dy1) / d;
    const m = [(x1 - x0 + g * x1) / w, (y1 - y0 + g * y1) / w, 0, g / w, (x3 - x0 + k * x3) / h, (y3 - y0 + k * y3) / h, 0, k / h, 0, 0, 1, 0, x0, y0, 0, 1];
    el.style.transform = `matrix3d(${m.map(v => +v.toFixed(9)).join(',')})`;
  };

  const co = id => D.companies.find(c => c.id === id), SITES = ['boostronixx', 'img', 'quto'];
  const tel = p => 'tel:' + p.replace(/\s/g, '');
  const TABS = [['boostronixx.com', 'icon-boostronixx.png', 'boostronixx'], ['imgglobalinfotech.com', '', 'img'], ['qutoai.com', 'quto-orb.png', 'quto']];
  const browser = (tabs, view) => `<div class="mac"><div class="menu"><b>Chrome</b><span>File</span><span>Edit</span><span>View</span><span>Window</span><em>9:41</em></div>
    <div class="chrome"><i></i><i></i><i></i>${tabs.map(n => `<span>${n[1] ? `<img src="assets/${n[1]}" alt="">` : I('globe')}${n[0]}</span>`).join('')}</div>
    <div class="url">${I('back')}${I('fwd')}<div>${I('lock')}${tabs.map(n => `<span>${n[0]}</span>`).join('')}</div></div>
    <div class="view">${view || tabs.map(n => `<img src="assets/web-${n[2]}.webp" alt="${n[0]}">`).join('')}</div></div>`;

  /* ---------- the group deck ---------- */
  // slide 2: our two results. Each card explains its number with a small picture:
  // reply time as two bars (before, and with us), the strategies as a line from 2014 to today.
  const sign = t => t.replace(/^-/, '−');
  const proofs = () => { const [a, b] = D.proof; return `
    <div class="pf-card" data-m=".16,.3"><strong class="pf-num" data-count>${sign(a[0])}</strong><p class="pf-line">${a[1]}</p>
      <div class="pf-race"><div class="pf-lane old"><span>Before</span><i><b></b></i><em>${I('clock')}${D.proofBefore}</em></div>
        <div class="pf-lane new"><span>With us</span><i><b></b></i><em>${I('bolt')}${D.proofAfter}</em></div></div>
      <small class="pf-foot">${I('users')}${a[2]}</small></div>
    <div class="pf-card" data-m=".28,.6"><strong class="pf-num" data-count>${sign(b[0])}</strong><p class="pf-line">${b[1]}</p>
      <div class="pf-years"><div class="pf-track"><b></b>${Array.from({ length: 13 }, (_, i) => `<i style="--n:${i}"></i>`).join('')}</div>
        <div class="pf-ends"><span>2014</span><span>Today</span></div></div>
      <small class="pf-foot">${I('cal')}${b[2]}</small></div>`; };
  // slide 4: client logos in rows that keep sliding (each row holds its logos twice, so the loop has no seam).
  // A row stops under the mouse; a tap opens the brand's Instagram (or its website) in a new tab.
  // Wide screens get 3 rows, upright phones and tablets 4; CSS shows one set.
  const att = t => esc(String(t)).replace(/"/g, '&quot;');
  const linkOf = h => (/^https?:\/\//.test(h) ? h : `https://www.instagram.com/${h}/`);
  const clTile = (c, copy) => { const web = /^https?:\/\//.test(c[3]);
    return `<a class="cl" href="${att(linkOf(c[3]))}" target="_blank" rel="noopener" draggable="false"${copy ? ' tabindex="-1" aria-hidden="true"' : ` aria-label="${att(c[0])}, ${att(c[1])}. Opens ${web ? 'their website' : 'their Instagram'}"`}>
      <span class="cl-logo"><img src="assets/clients/${c[2]}.webp" alt="" draggable="false"></span><span class="cl-cat">${esc(c[1])}</span>${I(web ? 'globe' : 'ig', 'cl-go')}</a>`; };
  const lanes = (n, cls) => `<div class="cl-rows ${cls}">${Array.from({ length: n }, (_, r) => D.clients.filter((_, i) => i % n === r)).map((row, r) =>
    `<div class="cl-row${r % 2 ? ' back' : ''}" style="--t:${(row.length * 4.4).toFixed(1)}s" data-m="${(.1 + r * .07).toFixed(2)},${(.35 + r * .18).toFixed(2)}"><div class="cl-track">${row.map(c => clTile(c)).join('')}${row.map(c => clTile(c, 1)).join('')}</div></div>`).join('')}</div>`;
  const MAIN = [
    { cls: 's-cover', back: '<div class="photo"></div>', html: `
      <div class="hello">${type('Welcome to', 'serif', 350, 55, 'p')}${type('IMG Group', 'mega', 900, 60, 'h1')}
        <p class="since"><i></i>${type(D.since, 'line', 1700, 30, 'span')}<i></i></p></div>` },

    { cls: 's-proof', bg: 'fire', html: `
      <div class="pf-say">${fly('Proof,|not promises.', 'big')}<p class="sub" data-m=".4,.7">Not just what we built. What it achieved.</p></div>
      <div class="pf-cards">${proofs()}</div>` },

    { cls: 's-toc', html: `<div class="table" data-m=".06,0">
        ${screen('table-laptop', browser(TABS.slice(0, 1)))}${screen('table-phone', reel('showreel'))}<img class="frame" src="assets/table.webp" alt=""></div>
      <div class="hub">${type('Meet the family.', 'mid', 330, 46)}
      <div class="folders">${D.companies.map((c, i) => `<button class="folder" data-go="${c.id}" data-m="${(.14 + i * .1).toFixed(2)},${(.2 + i * .25).toFixed(2)}" aria-label="Open the ${c.name} slides">
        <span class="fold"><img src="${c.logo}" alt="${c.name}"></span><strong>${c.what}</strong><span class="does">${c.does}</span></button>`).join('')}</div>
      <p class="hint rise">${I('grid')}Tap a folder to open its slides</p></div>
      <svg class="cursor" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3l16 8-7 2-3 7z"/></svg>` },

    { cls: 's-clients', bg: 'fire', html: `
      <div class="cl-say">${fly('Brands that|grow with us.', 'big')}<p class="sub" data-m=".3,.6">${D.clients.length} brands, from fashion and food to schools. Tap a logo to see their Instagram.</p></div>
      ${lanes(3, 'w3')}${lanes(4, 't4')}` },

    { cls: 's-contact', back: '<div class="desk"></div>', html: `
      <div class="pk-say">${fly('Let’s stay|in touch.', 'big')}<p class="sub rise" data-team-sub></p><div data-team-office></div></div>
      <div class="team" data-team></div>` }
  ];

  /* ==================== the Quto AI deck: opens from its folder on slide 3, or with the Q key ==================== */
  const QC = co('quto');
  const q3 = (n, cls = '') => `<img class="q3 ${cls}" src="assets/q-${n}.webp" alt="">`;
  // a pearl orb holding a line icon, made like the Quto logo
  const porb = n => `<u class="porb">${I(n)}</u>`;
  const qpill = (t, cls = '') => `<span class="qpill ${cls}"><i></i>${t}</span>`;
  const qsay = (pill, title, sub, list) => `<div class="qsay"><div data-m=".3,.45">${qpill(pill)}</div>${fly(title, 'qt')}<p class="sub" data-m=".5,.9">${sub}</p>
    <ul class="qchips" data-m=".62,1.15">${list.map((c, i) => `<li style="--n:${i}">${porb(c[0])}<span>${c[1]}</span></li>`).join('')}</ul></div>`;
  // things on a coded screen appear one by one: class rv with --i, shown once the slide's step (--st) reaches it
  const rv = (i, tag, cls, inner) => `<${tag} class="${cls} rv" style="--i:${i}">${inner}</${tag}>`;

  // the cover: the owner's phone at night, full of things Quto AI already handled
  const NOTES = [['q', 'Quto AI', '9:12 PM', 'Call answered', 'Riya asked about Saturday. Visit booked for 11 AM.'],
    ['wa', 'WhatsApp', '9:20 PM', '3 chats replied', 'A slot is booked for 6 PM, and directions are sent.'],
    ['q', 'Website chat', '9:31 PM', 'New lead from your website', 'Asked for the price list. Sent on WhatsApp.'],
    ['q', 'Quto CRM', 'now', 'Lead qualified', 'Vikas Singh: budget fits, ready to visit.']];
  const lockUI = `<div class="ui-lock"><i class="lk-a"></i><i class="lk-b"></i>${status}
    <div class="lk-time">${I('lock')}<small>Saturday, 20 December</small><strong>9:42</strong></div>
    <div class="lk-list">${NOTES.map((n, i) => rv(i + 2, 'div', 'note', `<span class="nic ${n[0]}">${n[0] === 'wa' ? I('wa') : '<img src="assets/quto-orb.png" alt="">'}</span>
      <div><p><b>${n[1]}</b><em>${n[2]}</em></p><strong>${n[3]}</strong><span>${n[4]}</span></div>`)).join('')}</div>
    <div class="lk-foot"><u>${I('torch')}</u><u>${I('camera')}</u></div></div>`;

  const qinUI = `<div class="ui-call q-call">${status}
    <span class="kind">${I('call')}Incoming call, 9:42 PM</span>
    <img class="orb" src="assets/quto-orb.png" alt="">
    <strong class="who">Quto AI</strong><span class="clock" data-clock>00:00</span>
    <div class="wave">${Array.from({ length: 27 }, (_, i) => `<i style="--n:${i};--h:${(.35 + .65 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * .6))).toFixed(2)}"></i>`).join('')}</div>
    <div class="talk">${rv(1, 'p', 'you', 'Hi, is Saturday free for a visit?')}${rv(2, 'p', 'ai', 'Yes, 11 AM is open. Shall I book it for you?')}${rv(3, 'p', 'you', 'Yes, please.')}
      ${rv(4, 'div', 'done', `<u>${I('check')}</u><div><strong>Visit booked</strong><span>Saturday, 11:00 AM</span></div>`)}</div>
    <div class="keys"><u>${I('mic')}</u><u class="end">${I('call')}</u><u>${I('vol')}</u></div></div>`;

  const qcallUI = `<div class="ui-call q-call">${status}
    <span class="kind">${I('call')}Calling a new lead</span>
    <img class="orb" src="assets/quto-orb.png" alt="">
    <strong class="who">Quto AI</strong><span class="clock" data-clock>00:00</span>
    <div class="wave">${Array.from({ length: 27 }, (_, i) => `<i style="--n:${i};--h:${(.35 + .65 * Math.abs(Math.sin(i * 1.3) * Math.cos(i * .7))).toFixed(2)}"></i>`).join('')}</div>
    <div class="talk">${rv(1, 'p', 'ai', 'Hi Rahul, you asked about 3 BHK flats. Got a minute?')}${rv(2, 'p', 'you', 'Yes. Are they ready to move in?')}
      ${rv(3, 'p', 'ai', 'Yes, they are. Shall I book a visit on Sunday?')}${rv(4, 'p', 'you', 'Sure, 11 AM works.')}
      ${rv(5, 'div', 'done', `<u>${I('check')}</u><div><strong>Site visit booked</strong><span>Sunday, 11:00 AM</span></div>`)}</div>
    <div class="keys"><u>${I('mic')}</u><u class="end">${I('call')}</u><u>${I('vol')}</u></div></div>`;

  const waUI = `<div class="ui-wa">${status}
    <div class="wa-top">${I('back')}<u>${I('steth')}</u><div><strong>City Care Clinic</strong><span class="on1">online</span><span class="ty">typing...</span></div>${I('video')}${I('call')}</div>
    <div class="wa-body"><small class="day">Today</small>
      ${rv(1, 'p', 'me', `Hi, is a skin doctor free today?<em>7:42 PM ${I('ticks')}</em>`)}
      ${rv(2, 'p', 'bot', 'Hi! Yes, Dr. Mehta sees patients from 5 to 8 PM today. Shall I book a time for you?<em>7:42 PM</em>')}
      ${rv(3, 'div', 'btns', '<span>6:00 PM</span><span>7:00 PM</span><span>Another day</span>')}
      ${rv(4, 'p', 'me', `6:00 PM<em>7:43 PM ${I('ticks')}</em>`)}
      ${rv(5, 'div', 'bot loc', `<div class="wmap"><i></i><i></i><i></i><u>${I('pin')}</u></div><p>Booked! See you today at 6:00 PM. Here is how to reach us.<em>7:43 PM</em></p><b>${I('pin')}Get directions</b>`)}</div>
    <div class="wa-in"><span>${I('plus')}Message</span><u>${I('mic')}</u></div></div>`;

  const siteUI = `<div class="site">
      <nav><b>${I('steth')}City Care Clinic</b><span>Doctors</span><span>Services</span><span>Timings</span><span>Contact</span><em>Book a visit</em></nav>
      <div class="hero"><div><small>Open 7 days a week</small><h4>Care for your whole family, close to home</h4><p>Family doctors, check-ups and lab tests under one roof.</p>
        <span class="b1">Book a visit</span><span class="b2">${I('call')}Call us</span></div><img src="assets/q-clinic.webp" alt=""></div>
      <div class="svc"><div>${I('users')}<strong>Family doctors</strong></div><div>${I('heart')}<strong>Heart check-ups</strong></div><div>${I('doc')}<strong>Same-day lab reports</strong></div></div>
      ${rv(1, 'div', 'bw', `<div class="bw-top"><img src="assets/quto-orb.png" alt=""><div><strong>Ask City Care</strong><span>Online, replies in seconds</span></div></div>
        <div class="bw-body">${rv(2, 'p', 'v', 'Are you open on Sunday?')}${rv(3, 'p', 'a', `Yes, from 10 AM to 2 PM on Sundays. Shall I book a visit for you?<small>${I('check')}Answered from your website</small>`)}
        ${rv(4, 'p', 'v', 'Do you do blood tests?')}${rv(5, 'p', 'a', `Yes. Our lab does all common blood tests, and reports come the same day.<small>${I('check')}Answered from your website</small>`)}</div>
        <div class="bw-in">Ask about the clinic<u>${I('send')}</u></div>`)}
      <u class="fab"><img src="assets/quto-orb.png" alt=""></u></div>`;

  const lead = (n, src, ic, note) => `<div class="cc"><strong>${n}</strong><span class="src">${I(ic)}${src}</span><small>${note}</small></div>`;
  const crmUI = `<div class="crm">
      <aside><b><img src="assets/quto-orb.png" alt="">Quto CRM</b>${[['chart', 'Dashboard'], ['users', 'Leads'], ['funnel', 'Pipeline'], ['call', 'Calls'], ['doc', 'Reports'], ['gear', 'Settings']].map((x, i) => `<span class="${i === 2 ? 'now' : ''}">${I(x[0])}${x[1]}</span>`).join('')}</aside>
      <section><header><h5>Lead pipeline</h5><span class="find">${I('search')}Search leads</span><em>+ Add lead</em></header>
        <div class="kpi">${[['New leads today', 24, 1], ['AI calls made', 31, 2], ['Qualified', 9, 3], ['Visits booked', 5, 0]].map(k => `<div><small>${k[0]}</small><strong class="${k[2] ? 'up u' + k[2] : ''}"><i>${k[1]}</i><i>${k[1] + 1}</i></strong></div>`).join('')}</div>
        <div class="board">
          <div class="lane c1"><h6>New <b><i>3</i><i>4</i></b></h6>${lead('Aman Verma', 'Google Ads', 'target', '2 BHK enquiry')}${lead('Sana Khan', 'Website form', 'form', 'Asked for the price list')}${lead('Rohit Jain', 'Walk-in', 'door', 'Came on Saturday')}</div>
          <div class="lane c2"><h6>AI called <b>2</b></h6>${lead('Karan Mehta', 'Facebook', 'fb', 'Call back at 6 PM')}${lead('Pooja Rao', 'Phone call', 'call', 'Wants loan help')}</div>
          <div class="lane c3"><h6>Qualified <b><i>2</i><i>3</i></b></h6>${lead('Vikas Singh', 'WhatsApp', 'wa', 'Budget fits, ready to visit')}${lead('Meera Joshi', 'Referral', 'users', 'Looking for 3 BHK')}</div>
          <div class="lane c4"><h6>Visit booked <b>1</b></h6>${lead('Ankit Sharma', 'Instagram', 'ig', 'Sunday, 11 AM')}</div>
          <div class="cc mv"><strong>Neha Gupta</strong><span class="src">${I('ig')}Instagram</span><small><i>Just now</i><i>${I('call')}AI is calling...</i><i>${I('check')}Qualified by AI</i></small></div>
        </div></section>
      <div class="ctoast">${I('spark')}<span>New lead from Instagram<b>Neha Gupta</b></span></div></div>`;

  // how it works: four small real screens, one per step
  const flowCards = [
    ['A customer reaches out', `<div class="fc-in">${[['call', 'Incoming call', '+91 98290 41236'], ['wa', 'New WhatsApp message', 'Is Saturday free?'], ['chat', 'Website chat', 'Hi, what are your timings?']].map(x => `<div>${porb(x[0])}<span><b>${x[1]}</b>${x[2]}</span></div>`).join('')}</div>`],
    ['Quto AI answers in seconds', `<div class="fc-ai"><img src="assets/quto-orb.png" alt=""><div class="wave">${Array.from({ length: 17 }, (_, i) => `<i style="--n:${i};--h:${(.3 + .7 * Math.abs(Math.sin(i * 1.4) * Math.cos(i * .5))).toFixed(2)}"></i>`).join('')}</div>
      <p>Yes, Saturday 11 AM is free. Shall I book it for you?</p></div>`],
    ['The lead lands in your CRM', `<div class="fc-crm"><small>Lead pipeline</small><div class="lc"><u>RS</u><div><strong>Riya Sharma</strong><span>${I('call')}Phone call</span></div></div>
      <div class="tags"><span class="ok">${I('check')}Qualified</span><span>Budget fits</span><span>Wants a visit</span></div></div>`],
    ['Your team gets a booked visit', `<div class="fc-cal"><div class="day"><small>Sat</small><b>20</b></div><div><strong>Visit, 11:00 AM</strong><span>Riya Sharma</span><em>${I('check')}On your team's calendar</em></div></div>`]];

  const QUTO = [
    { cls: 'q s-qcover', bg: 'fire', steps: 5, pace: [1700, 1100, 1100, 1100, 4400], hold: 5, html: `<img class="qlogo" src="assets/logo-quto.png" alt="Quto AI">
      <div class="qhead">${qpill('AI agents for calls, WhatsApp and your website', 'rise')}
        ${type('Every call.', 'qmega', 260, 48, 'h1')}${type('Every chat.', 'qmega', 860, 48, 'p')}${type('Every lead.', 'qmega', 1460, 48, 'p')}
        <p class="qans"><span>Answered within seconds.</span></p></div>
      <div class="qglow"></div>${device('phone-f', lockUI, 'lock', '.16,.25')}<img class="qorb" src="assets/quto-orb.png" alt="" data-m=".3,.5">` },

    { cls: 'q s-qwork s-qcall', bg: 'fire', steps: 5, pace: [1500, 1700, 1300, 1500, 3800], html: `${device('phone-l', qinUI, 'main')}
      ${qsay('Inbound calls', 'AI Calling|Agent', 'Picks up every call in seconds, day or night. It talks like a person, answers questions and books the visit.',
        [['lang', 'Hindi, English and Hinglish'], ['transfer', 'Live transfer to your team'], ['doc', 'A summary of every call']])}` },

    { cls: 'q s-qwork s-qcall s-qout', bg: 'fire', steps: 6, pace: [1500, 1500, 1700, 1300, 1500, 3800], html: `${device('phone-r', qcallUI, 'main')}
      ${qsay('Outbound calls', 'It calls your|leads back too', 'A new lead from an ad or a form gets a call within seconds. The agent asks your questions and books the visit.',
        [['bolt', 'Calls new leads in seconds'], ['clip', 'Asks your own questions'], ['users', 'Sends hot leads to your team']])}` },

    { cls: 'q s-qwork s-qwa', bg: 'fire', steps: 6, pace: [1300, 1800, 1100, 1300, 1500, 3800], html: `${device('phone-l', waUI, 'main')}
      ${qsay('Official WhatsApp Business API', 'AI WhatsApp|Agent', 'Replies on WhatsApp within seconds, answers questions and books the slot, right inside the chat.',
        [['check', 'Tap-to-reply buttons'], ['ticks', 'Qualifies and books in the chat'], ['send', 'Brings back leads who went quiet']])}` },

    { cls: 'q s-qbot', bg: 'fire', steps: 6, pace: [1100, 1300, 2200, 1300, 2400, 3600], html: `
      ${qsay('Quto Talk, for your website', 'AI Chatbot|Agent', 'Share your website link. The chatbot learns your pages and answers visitors in your voice, day and night.',
        [['globe', 'Answers only from your content'], ['users', 'Hands over to your team when needed'], ['spark', 'No code to write']])}
      ${device('laptop', browser([['yourclinic.com', '', '']], siteUI), '', '.12,.1,0')}` },

    { cls: 'q s-qcrm', bg: 'fire', steps: 4, pace: [1700, 2000, 2300, 3600], html: `
      <div class="qsay"><div data-m=".3,.45">${qpill('crm.qutoai.com')}</div>${fly('AI CRM for|lead management', 'qt')}<p class="sub" data-m=".45,.8">Leads from calls, WhatsApp, forms, ads and walk-ins land in one place. The AI calls every new lead and moves the genuine ones to Qualified.</p></div>
      <div class="srcs" data-m=".5,1.1">${[['call', 'Calls'], ['wa', 'WhatsApp'], ['form', 'Website forms'], ['fb', 'Facebook'], ['ig', 'Instagram'], ['target', 'Google Ads'], ['door', 'Walk-ins'], ['users', 'Referrals']].map((x, i) => `<span style="--n:${i}">${I(x[0])}${x[1]}</span>`).join('')}</div>
      ${device('laptop', browser([['crm.qutoai.com', 'quto-orb.png', '']], crmUI), '', '.12,.15,0')}` },

    { cls: 'q s-qflow', bg: 'fire', html: `${fly('How it all works together', 'qt')}<p class="sub rise">One flow, from the first hello to a booked visit.</p>
      <i class="qline"></i><i class="qdot"></i>
      <div class="flow">${flowCards.map((c, i) => `<div class="fstep" style="--i:${i + 1}" data-m="${(.12 + i * .07).toFixed(2)},${(.2 + i * .25).toFixed(2)}"><div class="fcard">${c[1]}</div><b>${i + 1}</b><p>${c[0]}</p></div>`).join('')}</div>` },

    { cls: 'q s-qind', bg: 'fire', html: `${fly('AI agents for every industry', 'qt')}<p class="sub rise">Set up for the way your business already works.</p>
      <div class="inds">${[['realestate', 'Real estate', 'Answers project questions and books site visits.', 'Site visit booked, Sun 11 AM'],
        ['hospital', 'Hospitals', 'Books OPD visits and shares doctor timings.', 'OPD slot booked, 6 PM'],
        ['auto', 'Car sales and service', 'Books test drives and service slots.', 'Test drive booked, Fri 10 AM'],
        ['school', 'Schools', 'Answers admission and fee questions, and calls fee reminders.', 'Fee reminder call done'],
        ['local', 'Local businesses', 'Takes orders and bookings at any hour.', 'Order taken at 11:40 PM']].map((x, i) =>
        `<div class="ind" data-m="${(.12 + i * .06).toFixed(2)},${(.1 + i * .18).toFixed(2)}" style="--n:${i}"><div class="pic">${q3(x[0])}<span class="won">${I('check')}${x[3]}</span></div><strong>${x[1]}</strong><span class="d">${x[2]}</span></div>`).join('')}</div>` },

    { cls: 'q s-qcontact', bg: 'fire', html: `<img class="qlogo" src="assets/logo-quto.png" alt="Quto AI">
      <div class="qend">${fly('Ready to put an|AI agent to work?', 'qt')}<p class="sub rise">Tell us what the agent should handle. We build it, test it with you and take it live.</p></div>
      <div class="qhero" data-m=".2,.3"><img src="assets/quto-orb-big.png" alt=""></div>` }
  ];

  /* ==================== the BoostronixX deck: opens from its folder on slide 3, or with the B key ==================== */
  const BX = co('bx');
  const b3 = (n, cls = '') => `<img class="b3 ${cls}" src="assets/bx-${n}.webp" alt="">`;
  const chips = (list, cls, m = '.62,1.15') => `<ul class="${cls}" data-m="${m}">${list.map((c, i) => `<li style="--n:${i}">${I(c[0])}<span>${c[1]}</span></li>`).join('')}</ul>`;
  const say = (cls, tcls, title, sub, list, lcls) => `<div class="${cls}">${fly(title, tcls)}<p class="sub" data-m=".5,.9">${sub}</p>${list ? chips(list, lcls) : ''}</div>`;
  const tile = (src, cls = '') => `<i class="pt ${cls}"><img src="${src}" alt=""></i>`;

  const igUI = `<div class="ui-ig">${status}
    <div class="ig-bar"><b>yourbrand</b>${I('plus')}${I('dots')}</div>
    <div class="ig-head"><u class="av"><i>YB</i></u><div class="ig-n"><span><b><i>248</i><i>249</i></b>posts</span><span><b><i>12.4K</i><i>12.5K</i></b>followers</span><span><b>310</b>following</span></div></div>
    <div class="ig-bio"><strong>Your Brand</strong><span>Fresh drops every week. Tap the link to order.</span></div>
    <div class="ig-btn"><span>Following</span><span>Message</span></div>
    <div class="ig-hl">${['Offers', 'Reels', 'Reviews', 'Team', 'Events'].map((h, i) => `<span><u class="h${i}"></u>${h}</span>`).join('')}</div>
    <div class="ig-tabs">${I('grid', 'on')}${I('reels')}${I('user')}</div>
    <div class="ig-grid">${rv(1, 'i', 'pt new', `<img src="video/motion.jpg" alt="">${I('reels')}`)}${tile('video/skit.jpg', 'v')}${tile('assets/bx-social.webp', 'r a')}
      ${tile('assets/bx-ads.webp', 'r b')}${tile('video/ai-film.jpg', 'v')}${tile('assets/bx-seo.webp', 'r c')}${tile('assets/bx-rocket.webp', 'r d')}${tile('assets/bx-studio.webp', 'r a')}${tile('video/showreel.jpg', 'v')}</div>
    ${rv(2, 'div', 'ig-toast', `<u>${I('check')}</u><div><strong>Reel posted</strong><span>Planned in this month's calendar</span></div>`)}
    ${rv(3, 'div', 'ig-dm', `<u>YB</u><div><strong>New message</strong><span>Is the blue one in stock?</span><em>${I('ticks')}Replied in 4 min</em></div>`)}
    <div class="dock lite">${I('home')}${I('search')}${I('plus')}${I('reels')}${I('user', 'on')}</div></div>`;

  const seoUI = `<div class="ui-g">${status}
    <div class="g-bar">${I('search')}<span>best clinic near me</span>${I('mic')}</div>
    <div class="g-tabs"><span class="on">AI Mode</span><span>All</span><span>Maps</span><span>Images</span><span>News</span></div>
    ${rv(1, 'div', 'g-ai', `<small>${I('spark')}AI Overview</small><p>For trusted care close to you, <mark>Your Business</mark> is a popular choice, known for quick appointments and friendly doctors.</p><em>${I('globe')}yourbusiness.com</em>`)}
    ${rv(2, 'div', 'g-map', `<div class="mapimg"><i></i><i></i><i></i><u>${I('pin')}</u></div><div><strong>Your Business</strong><span><b>4.9</b>${I('star')} Open now, 1.2 km</span></div>`)}
    ${rv(3, 'div', 'g-org', `<small>yourbusiness.com</small><strong>Your Business: doctors, timings, fees</strong><span>Book a visit online in two taps.</span>`)}
    ${rv(4, 'div', 'toast', `<u>${I('check')}</u><div><strong>New enquiry</strong><span>Found you on Google, just now</span></div>`)}
    <div class="dock lite">${I('back')}${I('fwd')}${I('share')}${I('tabs')}</div></div>`;

  const adsUI = `<div class="ui-ad">${status}
    <div class="ig-bar"><b class="logo">Instagram</b>${I('heart')}${I('send')}</div>
    <div class="ad-by"><u>YB</u><div><strong>yourbrand</strong><small>Sponsored</small></div>${I('dots')}</div>
    <div class="ad-media"><img src="video/motion.jpg" alt=""></div>
    <div class="ad-cta"><span>Get a call back</span>${I('fwd')}</div>
    <div class="ad-acts">${I('heart')}${I('chat')}${I('send')}</div>
    <p class="ad-cap"><b>yourbrand</b> New season, new offers. Tap to get a call back today.</p>
    ${rv(1, 'div', 'ad-form', `<small>yourbrand</small><strong>Get a call back</strong>
      <label>Full name<span>Priya Sharma</span></label><label>Phone number<span>+91 98290 12345</span></label><em>Submit</em>`)}
    ${rv(3, 'div', 'toast', `<u>${I('check')}</u><div><strong>New lead</strong><span>From your Instagram ad, just now</span></div>`)}</div>`;

  const BXS = [
    { cls: 'bx s-bcover', html: `<img class="blogo" src="${BX.logo}" alt="BoostronixX">
      <div class="bhead">${type('Get seen.', 'bmega', 260, 45, 'h1')}${type('Get chosen.', 'bmega', 760, 45, 'p')}${type('Get growing.', 'bmega hot', 1300, 45, 'p')}</div>
      <p class="sub rise">Social media, SEO, ads and websites from one team that reports on results.</p>
      <div class="bhero" data-m=".16,.25">${b3('cover', 'hero')}
        ${[['ig', 'Social media'], ['search', 'SEO and AI search'], ['target', 'Performance ads'], ['code', 'Websites']].map((c, i) => `<span class="bp p${i}" style="--n:${i}"><u>${I(c[0])}</u>${c[1]}</span>`).join('')}</div>` },

    { cls: 'bx s-bwork s-bsocial', steps: 4, pace: [1600, 2000, 2200, 3600], html: `${device('phone-l', igUI, 'main')}
      <div class="bsay">${fly('Social media|marketing', 'bt')}<p class="sub" data-m=".5,.9">We run your accounts end to end: plan, shoot, edit, post, reply and report.</p>
        ${chips([['cal', 'A content calendar every month'], ['reels', 'Reels, posts, carousels and stories'], ['chat', 'Comments and DMs answered'], ['chart', 'A clear report every month']], 'bchips')}
        <div class="plats" data-m=".7,1.3">${[['ig', 'Instagram'], ['fb', 'Facebook'], ['yt', 'YouTube'], ['in', 'LinkedIn']].map(p => `<span>${I(p[0])}${p[1]}</span>`).join('')}</div></div>` },

    { cls: 'bx s-breels', html: `<div class="rsay">${fly('Reels people|watch till|the end.', 'bt')}<p class="sub rise">Skit reels, AI videos, motion graphics and every other kind of reel your brand needs.</p></div>
      <div class="trio">${device('phone-l', reel('skit'), 'r0', '.1,.1,-40')}${device('phone-f', reel('ai-film'), 'r1', '.16,.3')}${device('phone-r', reel('motion'), 'r2', '.22,.5,40')}
        ${[['Skit reels', 'Small stories people finish'], ['AI videos', 'Ad films without a shoot'], ['Motion graphics', 'Clear even on mute']].map((x, i) => `<div class="rl l${i}"><strong>${x[0]}</strong><span>${x[1]}</span></div>`).join('')}</div>` },

    { cls: 'bx s-bwork s-bseo', steps: 5, pace: [1300, 1500, 1400, 1500, 3800], html: `${device('phone-r', seoUI, 'main')}
      <div class="bsay">${fly('SEO and|AI search', 'bt')}<p class="sub" data-m=".5,.9">Rank on Google, and get named when people ask AI. Technical, on-page and local SEO, plus the new ways people search:</p>
        <div class="acr" data-m=".62,1.15">${D.seoTypes.map((x, i) => `<div style="--n:${i}"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div></div>` },

    { cls: 'bx s-bwork s-bads', steps: 4, pace: [1800, 1500, 1700, 3800], html: `${device('phone-l', adsUI, 'main')}
      <div class="bsay">${fly('Performance|marketing', 'bt')}<p class="sub" data-m=".5,.9">Ads on Meta and Google, tested and tuned every week so your budget brings more leads.</p>
        ${chips([['fb', 'Meta ads'], ['search', 'Google ads'], ['yt', 'YouTube ads'], ['in', 'LinkedIn ads'], ['ticks', 'A/B tested creatives'], ['refresh', 'Retargeting'], ['target', 'Conversion tracking']], 'bchips')}
        <ol class="flow4" data-m=".7,1.3">${['Audit', 'Build', 'Test', 'Scale'].map((s, i) => `<li style="--n:${i}"><b>${i + 1}</b>${s}</li>`).join('')}</ol></div>` },

    { cls: 'bx s-web s-bweb', loop: true, steps: 3, pace: [5600, 5600, 5600], html: `
      <div class="wsay">${fly('Websites|that bring|enquiries.', 'bt')}<p class="sub" data-m=".4,.7">New websites and redesigns, built in any technology. Like our own three, all live today.</p>
        <div class="tech" data-m=".5,.9">${['WordPress', 'Shopify', 'WooCommerce', 'Next.js', 'React', 'Custom code'].map(t => `<span>${t}</span>`).join('')}</div></div>
      ${device('laptop', browser(TABS), '', '.12,.1,0')}${device('phone-f', `<div class="mobs">${SITES.map(k => `<img src="assets/mob-${k}.webp" alt="">`).join('')}</div>${status}`, 'small', '.34,.5,-46')}` },

    { cls: 'bx s-bplans', html: `${type('Monthly packages', 'bmid', 300, 36)}<p class="sub rise">Start small, grow when you are ready. ${D.packagesNote}</p>
      <div class="bplans">${D.packages.map((p, i) => `<div class="plan ${p.featured ? 'hot' : ''}" data-m="${(.16 + i * .13).toFixed(2)},${(.1 + i * .35).toFixed(2)},-26">${p.featured ? `<span class="flag">${p.featured}</span>` : ''}
        <h3>${p.name} plan</h3><div class="price">${p.price ? `<strong>₹${p.price}</strong><span>/ month</span>` : '<strong class="ask">Price on request</strong>'}</div>
        <ul>${p.items.map(t => `<li>${I('check')}${t}</li>`).join('')}</ul></div>`).join('')}</div>` },

    { cls: 'bx s-bcontact', html: `<img class="blogo" src="${BX.logo}" alt="BoostronixX">
      ${fly('Let’s make your brand|impossible to miss.', 'bt')}
      ${b3('rocket', 'rk')}` }
  ];

  /* ==================== the IMG Global Infotech deck (apps and software): opens from its folder, or with the I key ==================== */
  const IM = co('img');
  const i3 = (n, cls = '') => `<img class="i3 ${cls}" src="assets/im-${n}.webp" alt="">`;
  const docUI = `<div class="ui-doc">${status}
    <div class="dc-top"><small>Good morning</small><strong>Find your doctor</strong></div>
    <div class="dc-search">${I('search')}Search doctors and clinics</div>
    <div class="dc-cats">${[['heart', 'Heart'], ['eye', 'Eyes'], ['users', 'Child'], ['steth', 'General']].map(c => `<span><u>${I(c[0])}</u>${c[1]}</span>`).join('')}</div>
    ${rv(1, 'div', 'dc-card', `<u>NK</u><div><strong>Dr. Neha Kapoor</strong><span>Skin specialist</span><em>${I('star')}4.9</em></div>`)}
    ${rv(2, 'div', 'dc-slots', `<small>Today</small><div><span>10:00</span><span class="on">11:30</span><span>4:00</span><span>6:30</span></div>`)}
    ${rv(3, 'div', 'dc-near', `<small>Near you</small>${[['GP', 'Green Park Clinic', '1.2 km'], ['LV', 'Lakeview Hospital', '2.5 km']].map(c => `<div><u>${c[0]}</u><span><b>${c[1]}</b>${c[2]}, open now</span></div>`).join('')}`)}
    ${rv(4, 'div', 'dc-book', 'Book appointment')}
    ${rv(5, 'div', 'dc-done', `<u>${I('check')}</u><div><strong>Appointment booked</strong><span>Today, 11:30 AM with Dr. Neha</span></div>`)}</div>`;
  // the same food app, dressed up for three different brands
  const foodUI = (name, ic) => `<div class="ui-food">${status}
    <div class="fd-top"><div class="fd-logo"><u>${I(ic)}</u><b>${name}</b></div><small>${I('pin')}Home</small></div>
    <div class="fd-search">${I('search')}Search dishes and restaurants</div>
    <div class="fd-hero"><div><small>Today only</small><strong>20% off your<br>first order</strong><span>Order now</span></div><i class="off"><b>20%</b>OFF</i></div>
    <div class="fd-cats">${['Biryani', 'Pizza', 'Thali', 'Desserts'].map((c, i) => `<span class="${i ? '' : 'on'}">${c}</span>`).join('')}</div>
    <h6 class="fd-h">Popular near you</h6>
    <div class="fd-list">${[['Veg Biryani', '₹220', '25 min'], ['Paneer Pizza', '₹340', '30 min'], ['Veg Thali', '₹180', '20 min']].map((x, i) => `<div><i class="th t${i}"></i><div><strong>${x[0]}</strong><span>${I('star')}4.${6 + i}, ${x[2]}</span></div><b>${x[1]}</b><em>+</em></div>`).join('')}</div>
    <div class="fd-nav">${I('home', 'on')}${I('search')}${I('bag')}${I('user')}</div></div>`;
  const dashUI = `<div class="erp">
    <aside><b><u>${I('layers')}</u>Your ERP</b>${[['chart', 'Dashboard'], ['cart', 'Orders'], ['box', 'Inventory'], ['users', 'Customers'], ['user', 'Staff'], ['doc', 'Reports'], ['gear', 'Settings']].map((x, i) => `<span class="${i ? '' : 'now'}">${I(x[0])}${x[1]}</span>`).join('')}</aside>
    <section><header><h5>Good morning, Admin</h5><span class="find">${I('search')}Search orders, items, staff</span><u>${I('bell')}</u></header>
      <div class="kp">${[['Orders today', '128', '+12%'], ['Revenue today', '₹2.4L', '+8%'], ['Low stock', '6 items', 'Reorder'], ['Staff present', '42 of 45', '']].map((k, i) => `<div class="k${i}"><small>${k[0]}</small><strong>${k[1]}</strong>${k[2] ? `<em>${k[2]}</em>` : ''}</div>`).join('')}</div>
      <div class="two"><div class="chart"><h6>Sales this week</h6><svg viewBox="0 0 600 220" preserveAspectRatio="none" aria-hidden="true"><path class="ar" d="M0 170 C60 160 90 120 150 130 S250 90 300 100 S400 40 450 60 S540 30 600 20 V220 H0Z"/><path class="ln" d="M0 170 C60 160 90 120 150 130 S250 90 300 100 S400 40 450 60 S540 30 600 20"/></svg>
        <div class="days">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => `<span>${d}</span>`).join('')}</div></div>
        <div class="stock"><h6>Stock alerts</h6>${[['Cotton shirts, M', '12', 'low'], ['Steel bottles', '8', 'low'], ['Notebooks, A5', '240', 'ok'], ['Desk lamps', '31', 'ok']].map(r => `<div><span>${r[0]}</span><b>${r[1]}</b><em class="${r[2]}">${r[2] === 'low' ? 'Low' : 'In stock'}</em></div>`).join('')}</div></div>
    </section>${rv(1, 'div', 'etoast', `${I('check')}<span><b>Order #2041 packed</b>Stock updated on its own</span>`)}</div>`;
  const ichips = list => `<ul class="ichips" data-m=".62,1.15">${list.map((c, i) => `<li style="--n:${i}"><u>${I(c[0])}</u><span>${c[1]}</span></li>`).join('')}</ul>`;

  const IMS = [
    { cls: 'im s-icover', steps: 5, pace: [1200, 1200, 1300, 1300, 4200], hold: 5, back: `<div class="ishot">${screen('im-hand', docUI)}<img class="frame" src="assets/im-hand.webp" alt=""></div><i class="iveil"></i>`, html: `
      <img class="ilogo" src="${IM.logo}" alt="IMG Global Infotech">
      <div class="isay">${fly('Apps and software,|built around|your business.', 'it')}<p class="sub" data-m=".45,.8">Custom apps for Android, iOS and the web, plus 20+ ready-made apps we shape to fit you.</p>
        <div class="plat" data-m=".6,1.1">${[['phone', 'Android'], ['phone', 'iOS'], ['monitor', 'Web'], ['layers', 'Software']].map(p => `<span>${I(p[0])}${p[1]}</span>`).join('')}</div></div>` },

    { cls: 'im s-ibuild', html: `<div class="itop">${fly('What we build', 'it')}<p class="sub" data-m=".45,.8">Each one made for your business: your flow, your features, your brand.</p></div>
      <div class="shelf">${[['phone', 'Mobile apps', 'Android and iOS apps your customers enjoy using.'], ['ic_portal', 'Web apps and portals', 'Customer portals, booking systems and dashboards.'],
        ['ic_dynamic', 'Business software', 'ERP, CRM, inventory, school and hospital systems.'], ['ic_cart', 'E-commerce', 'Online stores, marketplaces and on-demand delivery apps.']].map((c, i) =>
        `<div class="pod k${i}" data-m="${(.14 + i * .08).toFixed(2)},${(.15 + i * .22).toFixed(2)}"><div class="stand">${i3(c[0])}<i class="top"></i><i class="side"></i></div><strong>${c[1]}</strong><span>${c[2]}</span></div>`).join('')}</div>
      <div class="stack rise"><small>Built with</small>${['Flutter', 'React Native', 'Swift', 'Kotlin', 'Node.js', 'Angular', 'React'].map(t => `<span>${t}</span>`).join('')}</div>` },

    { cls: 'im s-iready', html: `<div class="isay">${fly('20+ ready-made|apps, made yours.', 'it')}<p class="sub" data-m=".5,.9">Already built and tested. We add your brand and the features you need, so you launch far sooner than building from zero.</p></div>
      <div class="apps">${D.readyApps.map((a, i) => `<div class="app" style="--n:${i}"><img src="assets/app-${String(i).padStart(2, '0')}.webp" alt=""><span>${a[1]}</span></div>`).join('')}</div>` },

    { cls: 'im s-iyours', html: `<div class="isay">${fly('Same app.|Your brand.', 'it')}<p class="sub" data-m=".5,.9">Pick a ready-made app. We change everything that makes it yours, then put it live on Google Play and the App Store.</p>
        ${ichips([['palette', 'Your name, logo and colours'], ['sliders', 'Features added or taken out'], ['card', 'Your own payment gateway'], ['gear', 'An admin panel for your team']])}</div>
      <div class="itrio">${device('phone-l', foodUI('Tasty Bites', 'utensils'), 'r0 br0', '.1,.1,-36')}${device('phone-f', foodUI('Green Bowl', 'leaf'), 'r1 br1', '.16,.3')}${device('phone-r', foodUI('Spice Route', 'flame'), 'r2 br2', '.22,.5,36')}</div>` },

    { cls: 'im s-isoft', steps: 2, pace: [2600, 4200], html: `<div class="isay">${fly('Software that fits|how you work.', 'it')}<p class="sub" data-m=".45,.8">ERP, CRM, inventory, school and hospital systems, or something that does not exist yet. Built around your process, not the other way round.</p>
        ${ichips([['users', 'A login for every role'], ['chart', 'Reports at a glance'], ['monitor', 'Works on web and mobile'], ['shield', 'Support after launch']])}</div>
      ${device('laptop', browser([['app.yourcompany.com', '', '']], dashUI), '', '.12,.15,0')}` },

    { cls: 'im s-icontact', back: '<div class="idesk"></div>', html: `<img class="ilogo" src="${IM.logo}" alt="IMG Global Infotech">
      <div class="isay">${fly('Got an app idea?|Let’s build it.', 'it')}<p class="sub rise">Share the idea, or pick a ready-made app. We send a free estimate and a plan.</p></div>` }
  ];

  [...BXS, ...IMS].forEach(s => { s.bg = 'fire'; }); // their wall stays still behind them, like the group deck's fire wall

  /* ---------- build ----------
     Each deck is a set of slides with its own keys. The group deck opens first; a folder on slide 3 (HUB) opens a company deck. */
  const SETS = {
    main: { name: 'main', title: 'IMG Group', slides: MAIN, keys: '12345', hash: '' },
    bx: { name: 'bx', title: 'BoostronixX', slides: BXS, keys: '123456789', hash: 'bx-', cls: 'in-bx' },
    img: { name: 'img', title: 'IMG Global Infotech', slides: IMS, keys: '123456', hash: 'img-', cls: 'in-img' },
    quto: { name: 'quto', title: 'Quto AI', slides: QUTO, keys: '1234567890', hash: 'quto-', cls: 'in-quto' } // 0 for slide 10
  };
  const HUB = 2; // the group slide with the three folders
  const OPEN = { b: 'bx', i: 'img', q: 'quto', a: 'quto' }; // keys on the group deck that open a company deck
  const deck = $('#deck'), bars = $('#bars'), blur = $('#pushBlur');
  const partsOf = el => $$('[data-m]', el).map(e => { const [d, lag, turn] = e.dataset.m.split(',').map(Number); return { e, d, lag: lag * 230, turn: turn || 0 }; });
  Object.values(SETS).forEach(S => S.slides.forEach((s, i) => {
    const el = document.createElement('section');
    el.className = `slide d-${S.name} ${s.cls} ${s.bg || ''}`; el.setAttribute('aria-label', `${S.name === 'main' ? '' : S.title + ', '}slide ${i + 1} of ${S.slides.length}`);
    el.innerHTML = (s.back || '') + `<div class="stage">${s.html}</div>`;
    deck.append(el); s.el = el;
    s.parts = partsOf(el);
  }));
  let set = SETS.main, slides = set.slides;
  $$('.s-toc [data-go]').forEach(b => { const k = Object.keys(OPEN).find(x => OPEN[x] === b.dataset.go); if (k) b.title = `Open the ${SETS[b.dataset.go].title} slides (press ${k.toUpperCase()})`; });
  const drawBars = () => {
    bars.innerHTML = '';
    slides.forEach((s, i) => { const b = document.createElement('button'); b.setAttribute('aria-label', `Slide ${i + 1}`); b.title = `Slide ${i + 1}: press ${set.keys[i].toUpperCase()}`; b.onclick = () => go(i); bars.append(b); });
    document.body.classList.toggle('indeck', set !== SETS.main);
    Object.values(SETS).forEach(S => S.cls && document.body.classList.toggle(S.cls, S === set));
    $('#home').title = `Back to all companies (Esc)`;
  };
  let SW = 1600, K = 1;
  const fit = () => {
    // clientWidth, not innerWidth: in-app browsers on phones report odd inner sizes
    const W = deck.clientWidth || innerWidth, H = deck.clientHeight || innerHeight, tall = H > W * 1.05, root = document.documentElement.style;
    const k = tall ? Math.min(W / 900, H / 1400) : Math.min(W / 1600, H / 900);
    SW = W / k; K = k;
    document.body.classList.toggle('tall', tall); document.body.classList.toggle('short', tall && H / k < 1640);
    root.setProperty('--k', k); root.setProperty('--sw', (tall ? SW : 1600) + 'px'); root.setProperty('--sh', (tall ? H / k : 900) + 'px');
    $$('[data-fit]').forEach(fitScreen);
  };
  addEventListener('resize', fit); addEventListener('orientationchange', () => setTimeout(fit, 250)); fit();

  /* ---------- what plays on a slide ---------- */
  let timers = [];
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const stopSteps = s => { timers.forEach(clearTimeout); timers = []; if (s) { s.el.dataset.step = 0; s.el.style.setProperty('--st', 0); } };
  const runSteps = s => {
    if (!s.steps) return;
    const web = s.loop, put = k => { s.el.dataset.step = k; s.el.style.setProperty('--st', k); };
    if (STILL) { put(web ? 1 : s.hold || s.steps); return; }
    let k = 0;
    const tick = () => { k = k >= s.steps ? (web ? 1 : 0) : k + 1; put(k); timers.push(setTimeout(tick, k ? s.pace[k - 1] : 500)); };
    if (web) tick(); else timers.push(setTimeout(tick, 650));
    const c = $('[data-clock]', s.el);
    if (c) { const t0 = Date.now(), run = () => { const n = Math.floor((Date.now() - t0) / 1000) % 600; c.textContent = `0${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`; timers.push(setTimeout(run, 500)); }; run(); }
  };
  const vids = s => s ? $$('video', s.el) : [];
  const media = (s, on) => vids(s).forEach(v => { if (!on) v.pause(); else if (v.paused) { v.currentTime = 0; v.play().catch(() => {}); } });
  const warm = s => vids(s).forEach(v => { if (v.preload !== 'auto') { v.preload = 'auto'; v.load(); } });
  $$('.reel').forEach(r => { const v = $('video', r), b = $('.seek i', r); v.addEventListener('timeupdate', () => { b.style.transform = `scaleX(${v.duration ? v.currentTime / v.duration : 0})`; }); });
  const count = s => { if (!STILL) $$('[data-count]', s.el).forEach(e => {
    const full = e.dataset.full || (e.dataset.full = e.textContent), m = /^(\D*)(\d+(?:\.\d+)?)(.*)$/.exec(full); if (!m) return;
    const n = parseFloat(m[2]), dec = (m[2].split('.')[1] || '').length, t0 = performance.now() + 650;
    const f = t => { const p = Math.min(1, Math.max(0, (t - t0) / 1100)), live = p < 1 && s.el.classList.contains('on');
      e.textContent = live ? m[1] + (n * (1 - Math.pow(1 - p, 4))).toFixed(dec) + m[3] : full; if (live) requestAnimationFrame(f); };
    e.textContent = m[1] + (0).toFixed(dec) + m[3]; requestAnimationFrame(f);
  }); };

  /* ---------- the carousel ----------
     The whole slide is pushed in, and the things on it (phone, title lines, cards) travel a little further and land
     one after another. The same pose() draws a key press, a click and a finger dragging the slide. */
  let cur = -1, goal = 0, busy = false, queued = null, rate = 1, slow = 0;
  let canBlur = !STILL && !/^((?!chrome|android|crios).)*safari/i.test(navigator.userAgent) && !/iphone|ipad/i.test(navigator.userAgent);
  const PUSH = 640, LAND = 780, out4 = t => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 4);
  const spring = t => t >= 1 ? 1 : t <= 0 ? 0 : 1 - Math.pow(1 - t, 3) * Math.cos(t * Math.PI * 1.15);
  const pose = (from, to, dir, p, land, turn) => {
    if (from) { from.el.style.transform = `translate3d(${-dir * p * 100}%,0,0)`; from.parts.forEach(m => { m.e.style.translate = `${(-dir * p * m.d * .5 * SW).toFixed(1)}px`; if (m.turn) m.e.style.rotate = `y ${(m.turn * -.5 * p * dir).toFixed(2)}deg`; }); }
    to.el.style.transform = `translate3d(${dir * (1 - p) * 100}%,0,0)`;
    to.parts.forEach(m => { m.e.style.translate = `${(dir * (1 - land(m)) * m.d * SW).toFixed(1)}px`; if (m.turn) m.e.style.rotate = `y ${(m.turn * dir * (1 - turn(m))).toFixed(2)}deg`; });
  };
  const settle = s => { if (!s) return; s.landing = 0; s.el.style.transform = ''; s.parts.forEach(m => { m.e.style.translate = ''; m.e.style.rotate = ''; }); };
  const smear = v => { if (canBlur) blur.setAttribute('stdDeviation', `${Math.max(0, Math.min(innerWidth * .02, v)).toFixed(1)} 0`); };
  const mark = n => { $$('button', bars).forEach((b, i) => { b.classList.toggle('past', i < n); b.classList.toggle('now', i === n); }); history.replaceState(null, '', '#' + set.hash + (n + 1));
    document.body.classList.toggle('atend', set === SETS.main && n === slides.length - 1); };
  // the next slide waits just outside the screen, already drawn, so the first frames of the push do not stutter
  const park = n => { if (STILL || busy || cur !== n) return; slides.forEach((s, i) => { const near = i === n + 1; s.el.classList.toggle('near', near); if (near) s.el.style.transform = 'translate3d(100%,0,0)'; }); };
  const unpark = keep => Object.values(SETS).forEach(S => S.slides.forEach(s => { if (s !== slides[keep] && s.el.classList.contains('near')) { s.el.classList.remove('near'); s.el.style.transform = ''; } }));
  const arrive = n => {
    const from = cur; cur = n;
    if (from >= 0 && from !== n) { slides[from].el.classList.remove('show', 'on', 'bye'); media(slides[from], false); settle(slides[from]); }
    settle(slides[n]); media(slides[n], true); warm(slides[n + 1]); warm(slides[n - 1]); setTimeout(park, 420, n);
  };

  // p0: how far a finger already pulled the slide
  async function push(n, dir, p0 = 0, src) {
    const from = src || slides[cur], to = slides[n]; busy = true; rate = 1; unpark(n); mark(n); stopSteps(from); warm(to); from.landing = to.landing = 0;
    if (from.cls === 's-cover' && dir > 0 && !p0) { from.el.classList.add('bye'); await wait(260); }
    pose(from, to, dir, p0, () => p0, () => p0);
    to.el.classList.add('show', 'on'); media(to, true); runSteps(to); count(to);
    const ms = PUSH * (1 - p0 * .45), end = Math.max(ms, LAND + Math.max(0, ...to.parts.map(m => m.lag)));
    let t = 0, last = null, frames = 0, lastP = p0;
    if (canBlur) { smear(0); deck.style.filter = 'url(#push)'; }
    await new Promise(done => { const f = now => {
      const dt = last === null ? 16 : Math.min(frames < 3 ? 34 : 130, now - last); last = now; t += dt * rate; frames++;
      const p = p0 + (1 - p0) * out4(t / ms);
      pose(from, to, dir, p, m => p0 + (1 - p0) * out4((t - m.lag) / LAND), m => p0 + (1 - p0) * spring((t - m.lag) / LAND));
      smear((p - lastP) * innerWidth / 6.5); lastP = p;
      if (p > .999 && deck.style.filter) deck.style.filter = '';
      if (t < end) requestAnimationFrame(f); else done(); }; requestAnimationFrame(f); });
    if (rate === 1) { slow = frames < end / 34 ? slow + 1 : 0; if (slow > 1) canBlur = false; } // slow computer twice in a row: keep the movement, drop the blur
    deck.style.filter = ''; arrive(n); busy = false;
    const q = queued; queued = null; if (q !== null && q !== n) go(q);
  }
  function go(n, instant) {
    n = Math.max(0, Math.min(slides.length - 1, n)); goal = n;
    if (busy) { queued = n; rate = 3; return; }
    if (n === cur) return;
    if (instant || STILL || cur < 0) { stopSteps(slides[cur]); unpark(); mark(n); slides[n].el.classList.add('show', 'on'); arrive(n); runSteps(slides[n]); count(slides[n]); return; }
    push(n, n > cur ? 1 : -1);
  }
  // in a company deck, going back from its first slide returns to the group's contents (slide 3), and going on
  // from its last slide carries on with the group deck at slide 4, as if the company's slides sat in between
  const step = d => { if (set !== SETS.main && !busy && (goal + d < 0 || goal + d >= slides.length)) return d < 0 ? home() : cross(SETS.main, HUB + 1); go(goal + d); };

  /* ---------- company decks ----------
     A folder on slide 3 opens: the company's first slide grows out of the folder while slide 2 zooms in behind it.
     Going back, the slide shrinks into its folder again. */
  const OPEN_MS = 900;
  const inOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const folderBox = name => {
    const f = $(`.s-toc [data-go="${name}"] .fold`), r = f && f.getBoundingClientRect();
    if (r && r.width && r.right > 0 && r.left < innerWidth) return r;
    const w = innerWidth * .22, h = innerHeight * .2; return { left: (innerWidth - w) / 2, right: (innerWidth + w) / 2, top: (innerHeight - h) / 2, bottom: (innerHeight + h) / 2 };
  };
  // a company slide comes in: its parts rise into place
  const land = s => {
    const id = s.landing = Math.random(), t0 = performance.now() + 60;
    const f = now => { if (s.landing !== id) return; let live = false;
      s.parts.forEach(m => { const q = (now - t0 - m.lag * .7) / LAND; if (q < 1) live = true; m.e.style.translate = `0 ${((1 - out4(q)) * (m.d + .1) * 900).toFixed(1)}px`; });
      if (live) requestAnimationFrame(f); else settle(s); };
    requestAnimationFrame(f);
  };
  const adopt = (S, n) => { set = S; slides = S.slides; cur = n; goal = n; drawBars(); mark(n); };
  let want = 0; // the newest jump asked for while a slide was still moving: it waits until the slide has landed
  const jump = (S, n) => {
    if (busy) { const id = ++want; rate = 3; const later = () => (busy ? setTimeout(later, 50) : id === want && jump(S, n)); return void setTimeout(later, 50); }
    if (S !== set) { const s = slides[cur]; if (s) { stopSteps(s); s.el.classList.remove('show', 'on', 'bye'); media(s, false); settle(s); } unpark(); set = S; slides = S.slides; cur = -1; drawBars(); }
    go(n, true);
  };
  async function travel(S, n, inward) {
    if (busy || (grab && grab.live)) return;
    const name = inward ? S.name : set.name, outer = inward ? slides[cur] : SETS.main.slides[HUB], inner = inward ? S.slides[n] : slides[cur];
    if (STILL || !outer || !inner) return jump(S, inward ? n : HUB);
    busy = true; queued = null; stopSteps(slides[cur]); unpark(); media(slides[cur], false); settle(inner); settle(outer);
    const r = folderBox(name), W = innerWidth, H = innerHeight, cx = (r.left + r.right) / 2, cy = (r.top + r.bottom) / 2;
    outer.el.style.transformOrigin = inner.el.style.transformOrigin = `${cx}px ${cy}px`;
    outer.el.classList.add('show'); inner.el.classList.add('show', 'lift'); if (inner.bg === 'fire') inner.el.classList.add('walled');
    const frame = p => { // p: how far the folder is open, 0 to 1
      const q = 1 - p, rad = 22 * K * q;
      inner.el.style.clipPath = `inset(${(r.top * q).toFixed(1)}px ${((W - r.right) * q).toFixed(1)}px ${((H - r.bottom) * q).toFixed(1)}px ${(r.left * q).toFixed(1)}px round ${rad.toFixed(1)}px)`;
      inner.el.style.opacity = Math.min(1, p * 5).toFixed(3);
      inner.el.style.transform = `scale(${(.86 + .14 * p).toFixed(4)})`;
      outer.el.style.transform = `scale(${(1 + .22 * p).toFixed(4)})`;
      outer.el.style.opacity = (1 - .35 * p).toFixed(3);
    };
    frame(inward ? 0 : 1);
    let lit = false; const t0 = performance.now();
    await new Promise(done => { const f = now => {
      const t = Math.min(1, (now - t0) / OPEN_MS), e = inOut(t);
      frame(inward ? e : 1 - e);
      if (!lit && t > (inward ? .32 : .4)) { lit = true;
        if (inward) { inner.el.classList.add('on'); land(inner); count(inner); runSteps(inner); media(inner, true); warm(S.slides[n + 1]); }
        else outer.el.classList.add('on'); }
      t < 1 ? requestAnimationFrame(f) : done(); }; requestAnimationFrame(f); });
    [outer, inner].forEach(s => { s.el.style.clipPath = s.el.style.opacity = s.el.style.transform = s.el.style.transformOrigin = ''; s.el.classList.remove('lift', 'walled'); });
    const gone = inward ? outer : inner; gone.el.classList.remove('show', 'on', 'bye'); settle(gone);
    if (inward) adopt(S, n);
    else { adopt(SETS.main, HUB); runSteps(outer); count(outer); }
    media(slides[cur], true); warm(slides[cur + 1]); busy = false; setTimeout(park, 420, cur);
  }
  // the next slide of another deck pushes in like any next slide; both walls travel with their slides
  async function cross(S, n) {
    const from = slides[cur]; if (!from || busy) return;
    if (STILL) return jump(S, n);
    from.el.classList.add('walled'); S.slides[n].el.classList.add('walled');
    set = S; slides = S.slides; cur = -1; goal = n; drawBars();
    await push(n, 1, 0, from);
    from.el.classList.remove('show', 'on', 'bye', 'walled'); media(from, false); settle(from); S.slides[n].el.classList.remove('walled');
  }
  const open = name => { if (set === SETS.main && SETS[name]) travel(SETS[name], 0, true); };
  const home = () => { if (set !== SETS.main) travel(SETS.main, HUB, false); };
  const parse = h => {
    const m = /^#(?:([a-z]+)-)?(\d+)$/.exec(h || ''), S = (m && SETS[m[1] || 'main']) || SETS.main;
    return [S, m ? Math.max(0, Math.min(S.slides.length - 1, m[2] - 1)) : 0];
  };

  /* ---------- the last slide: the people at today's meeting ----------
     Whoever goes to a meeting opens the deck with ?by=their-id (two people: ?by=mohit,kamal), or presses P and ticks
     their names. The laptop or phone remembers it. Each card has a code that saves the person into the client's phone. */
  const TEAM = D.team || [], LAST = SETS.main.slides[SETS.main.slides.length - 1], KEY = 'imgGroupDeck.by';
  const known = ids => ids.split(/[\s,+]+/).map(x => x.trim().toLowerCase()).filter((x, i, a) => x && a.indexOf(x) === i && TEAM.some(p => p.id === x));
  const chosen = () => { const q = new URLSearchParams(location.search).get('by'); if (q !== null) return known(q); try { return known(localStorage.getItem(KEY) || ''); } catch { return []; } };
  const face = p => `<span class="face">${p.photo ? `<img src="${p.photo}" alt="">` : p.name.trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase()}</span>`;
  // each person is an ID badge on a lanyard: photo, name, number, email, website, and a code that saves the contact
  const logos = `<div class="tc-logos">${D.companies.map(c => `<img class="${c.id}" src="${c.logo}" alt="${c.name}">`).join('')}</div>`;
  const lanyard = `<i class="strap l" aria-hidden="true"><b>${'IMG GROUP '.repeat(14)}</b></i><i class="strap r" aria-hidden="true"><b>${'IMG GROUP '.repeat(14)}</b></i><i class="hook" aria-hidden="true"></i>`;
  const badge = (inner, i, cls = '') => `<div class="tcard${cls}" style="--n:${i}">${lanyard}<div class="tpaper"><i class="slot"></i>
      <div class="tb-head"><strong>IMG Group</strong><small>of Companies</small></div>${inner}${logos}</div></div>`;
  const pcard = (p, i) => {
    const web = p.web || D.web, mail = p.mail, vc = contactOf(p, D);
    return badge(`${face(p)}<div class="tb-name"><strong>${p.name}</strong>${p.designation ? `<em>${p.designation}</em>` : ''}</div>
      <div class="tc-ways"><a href="${tel(p.phone)}">${I('call')}${p.phone}</a>${mail ? `<a href="mailto:${mail}">${I('mail')}${mail}</a>` : ''}<a href="https://${web}" target="_blank" rel="noopener">${I('globe')}${web}</a></div>
      <a class="tc-qr" data-id="${p.id}" href="data:text/vcard;charset=utf-8,${encodeURIComponent(vc)}" download="${p.name}.vcf" title="Save ${p.name} in your phone">${QR.svg(QR.make(vc, 'L'))}<span>${I('user')}<b class="scan">Scan to save</b><b class="tap">Tap to save</b></span></a>`, i);
  };
  // nobody picked: a visitor pass with the office address and a code for directions
  const visit = () => badge(`<span class="face">${I('pin')}</span><div class="tb-name"><strong>Visit us</strong><em>Visitor pass</em></div>
      <div class="tc-ways"><a href="${D.office.map}" target="_blank" rel="noopener">${I('pin')}<span>${D.office.lines.join('<br>')}</span></a><a>${I('clock')}${D.office.hours}</a></div>
      <a class="tc-qr" href="${D.office.map}" target="_blank" rel="noopener">${QR.svg(QR.make(D.office.map))}<span>${I('pin')}<b>Scan for directions</b></span></a>`, 0, ' home');
  const drawTeam = () => {
    const ids = chosen(), ppl = ids.map(id => TEAM.find(p => p.id === id)), n = ppl.length, box = $('[data-team]', LAST.el);
    box.dataset.n = LAST.el.dataset.n = Math.min(n, 6);
    box.innerHTML = `<div class="trow">${n ? ppl.map(pcard).join('') : visit()}</div>`;
    $('[data-team-office]', LAST.el).innerHTML = n && n < 3 ? `<a class="toffice" href="${D.office.map}" target="_blank" rel="noopener">${I('pin')}<span>${D.office.lines.join(', ')}</span><em>${I('clock')}${D.office.hours}</em></a>` : '';
    $('[data-team-sub]', LAST.el).textContent = !n ? 'Come and meet the team, or scan the code for directions.' : n === 1 ? 'Scan the code with your phone camera to save my number.' : 'Scan a code with your phone camera to save our numbers.';
    LAST.parts = partsOf(LAST.el);
    fitTeam(); ppl.forEach(online);
  };
  // the biggest badge size that fits: try every number of badges per row, keep the one that leaves them largest
  const fitTeam = () => {
    const box = $('[data-team]', LAST.el), row = box && $('.trow', box), cards = row ? $$('.tcard', row) : [];
    if (!cards.length) return;
    box.style.setProperty('--z', 1); row.style.maxWidth = ''; row.style.paddingTop = '';
    const tall = document.body.classList.contains('tall'), say = $('.pk-say', LAST.el), n = cards.length;
    const h0 = Math.max(...cards.map(c => c.offsetHeight)), w0 = 380, hang = 96, cg = 40, rg = 66;
    const W = box.clientWidth, H = (tall ? say.offsetTop - 30 : box.clientHeight) - hang;
    if (!h0 || !W) return;
    let best = { z: 0, c: 1 };
    for (let c = 1; c <= n; c++) {
      const r = Math.ceil(n / c), z = Math.min((W - (c - 1) * cg) / (c * w0), (H - (r - 1) * rg) / (r * h0), tall ? 1.3 : 1);
      if (z > best.z + 0.004) best = { z, c };
    }
    const z = Math.floor(best.z * 1000) / 1000 - 0.002, r = Math.ceil(n / best.c);
    box.style.setProperty('--z', z);
    row.style.maxWidth = Math.ceil(best.c * w0 * z + (best.c - 1) * cg + 4) + 'px';
    // spare height goes into a longer lanyard, so the badges hang in the middle instead of at the top
    row.style.paddingTop = Math.round(hang + Math.max(0, H - r * h0 * z - (r - 1) * rg) * 0.55) + 'px';
    cards.forEach((c, i) => c.classList.toggle('low', i >= best.c)); // a lower row: its lanyard runs up behind the badge above
  };
  addEventListener('resize', () => requestAnimationFrame(fitTeam));
  if (document.fonts) document.fonts.ready.then(fitTeam);
  /* The code always carries the contact itself (name, number, email), so a scan adds it at once, with or without
     internet. Online, a tap on a phone opens team/<id>.vcf instead: the same contact with the photo. Only when that
     file matches content.js; otherwise the tap saves the card without the photo. */
  const LOCAL = !/^https?:$/.test(location.protocol) || /^(localhost|127(\.\d+){3}|\[::1\])$/.test(location.hostname);
  const bare = t => t.replace(/\r\n/g, '\n').replace(/\nPHOTO[^]*?(?=\nEND:VCARD)/, '').trim();
  const online = p => {
    if (LOCAL) return;
    const url = new URL(`team/${p.id}.vcf`, location.href).href;
    fetch(url, { cache: 'no-cache' }).then(r => (r.ok ? r.text() : '')).then(t => {
      const a = $(`.tc-qr[data-id="${p.id}"]`, LAST.el);
      if (!a || bare(t) !== bare(contactOf(p, D))) return;
      a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.removeAttribute('download');
    }).catch(() => { /* offline: the code already holds the contact */ });
  };
  // A badge's code is small for a phone held a step away, so a click or tap on it shows it large, with a button that
  // saves the contact on the device showing the deck (for a client looking at the deck on their own phone).
  const big = document.createElement('div');
  big.id = 'qrbig'; big.hidden = true; big.setAttribute('role', 'dialog'); big.setAttribute('aria-modal', 'true'); big.setAttribute('aria-labelledby', 'qrbigT');
  document.body.append(big);
  let bigFrom = null;
  const openBig = a => {
    const p = TEAM.find(x => x.id === a.dataset.id); bigFrom = a;
    big.innerHTML = `<div class="qb-box">${$('svg.qr', a).outerHTML}<div class="qb-say"><strong id="qrbigT">${p ? p.name : 'Visit us'}</strong>
      <span>${p ? 'Point a phone camera here to save the contact.' : 'Point a phone camera here for directions.'}</span></div>
      <a class="qb-save" href="${a.href}"${a.hasAttribute('download') ? ` download="${a.getAttribute('download')}"` : ' target="_blank" rel="noopener"'}>${p ? `${I('user')}Save to this phone` : `${I('pin')}Open in Google Maps`}</a>
      <button type="button" class="qb-x" aria-label="Close">${I('close')}</button></div>`;
    big.hidden = false; $('.qb-x', big).focus();
  };
  const closeBig = () => { big.hidden = true; big.innerHTML = ''; if (bigFrom) bigFrom.focus({ preventScroll: true }); bigFrom = null; };
  big.addEventListener('click', e => { if (e.target.closest('.qb-save')) setTimeout(closeBig, 300); else if (e.target === big || e.target.closest('.qb-x')) closeBig(); });
  LAST.el.addEventListener('click', e => {
    const a = e.target.closest('.tc-qr');
    if (!a || e.defaultPrevented) return;
    e.preventDefault(); openBig(a);
  });
  // the picker: P on the group deck, or the people button next to the slide controls on the last slide
  const who = document.createElement('div');
  who.id = 'who'; who.hidden = true; who.setAttribute('role', 'dialog'); who.setAttribute('aria-modal', 'true'); who.setAttribute('aria-labelledby', 'whoT');
  who.innerHTML = `<form class="who-box" method="dialog"><h3 id="whoT">Who is at this meeting?</h3><p>Their cards show on the last slide. This laptop or phone remembers it.</p>
    <div class="who-list">${TEAM.map(p => `<label><input type="checkbox" value="${p.id}">${face(p)}<b>${p.name}</b></label>`).join('')}</div>
    <div class="who-btns"><button type="button" class="who-none">Clear</button><button type="submit" class="who-done">Done</button></div></form>`;
  document.body.append(who);
  const whoBtn = document.createElement('button');
  whoBtn.id = 'whoBtn'; whoBtn.setAttribute('aria-label', 'Who is at this meeting?'); whoBtn.title = 'Who is at this meeting? (P)';
  whoBtn.innerHTML = '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M16 4a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3"/></svg>';
  $('#full').before(whoBtn);
  const openWho = () => { const ids = chosen(); $$('input', who).forEach(c => { c.checked = ids.includes(c.value); }); who.hidden = false; ($('input', who) || $('.who-done', who)).focus(); };
  const closeWho = keep => {
    if (keep) { const ids = $$('input:checked', who).map(c => c.value).join(','); try { localStorage.setItem(KEY, ids); } catch { /* private window: the link still works */ }
      const u = new URL(location.href); if (ids) u.searchParams.set('by', ids); else u.searchParams.delete('by'); history.replaceState(null, '', u.pathname + u.search.replace(/%2C/gi, ',') + location.hash); drawTeam(); }
    who.hidden = true; whoBtn.focus();
  };
  who.addEventListener('submit', e => { e.preventDefault(); closeWho(true); });
  $('.who-none', who).onclick = () => $$('input', who).forEach(c => { c.checked = false; });
  who.addEventListener('click', e => { if (e.target === who) closeWho(false); });
  whoBtn.onclick = openWho;
  { const q = new URLSearchParams(location.search).get('by'); if (q !== null) try { localStorage.setItem(KEY, known(q).join(',')); } catch { /* private window */ } }
  drawTeam();

  /* ---------- controls ---------- */
  $('#next').onclick = () => step(1); $('#prev').onclick = () => step(-1); $('#home').onclick = () => home();
  const full = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {});
  if (!document.documentElement.requestFullscreen) $('#full').remove(); else $('#full').onclick = full;
  addEventListener('keydown', e => {
    if (!who.hidden) { if (e.key === 'Escape') { e.preventDefault(); closeWho(false); } return; }
    if (!big.hidden) { if (['Escape', 'Enter', ' '].includes(e.key)) { e.preventDefault(); closeBig(); } return; }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const onButton = e.target.closest?.('button,a'), key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (set === SETS.main && OPEN[key] && !e.shiftKey) { e.preventDefault(); open(OPEN[key]); return; }
    if (set === SETS.main && key === 'p') { e.preventDefault(); openWho(); return; }
    if (key === 'Escape' && set !== SETS.main) { e.preventDefault(); home(); return; }
    const digit = /^(?:Digit|Numpad)(\d)$/.exec(e.code || ''), jump = e.shiftKey ? -1 : set.keys.indexOf(digit ? digit[1] : key.length === 1 ? key : '?');
    if (jump >= 0 && jump < slides.length) { e.preventDefault(); go(jump); return; }
    if (['ArrowRight', 'ArrowDown', 'PageDown'].includes(e.key) || (e.key === ' ' && !onButton)) { e.preventDefault(); step(1); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); step(-1); }
    else if (e.key === 'Home') go(0); else if (e.key === 'End') go(slides.length - 1);
    else if ((e.key === 'f' || e.key === 'F') && document.documentElement.requestFullscreen) full();
  });

  // drag: the next slide follows the finger (or the mouse) and lands when you let go
  let grab = null, dragged = false;
  const drop = s => { if (!s) return; s.el.classList.remove('show'); settle(s); if (s.el.classList.contains('near')) s.el.style.transform = 'translate3d(100%,0,0)'; };
  deck.addEventListener('pointerdown', e => { if (e.button || !e.isPrimary) return; dragged = false; grab = { x: e.clientX, y: e.clientY, id: e.pointerId, on: false, live: false, dir: 0, p: 0, v: 0, lx: e.clientX, lt: e.timeStamp }; });
  addEventListener('pointermove', e => {
    const g = grab; if (!g || e.pointerId !== g.id) return;
    const dx = e.clientX - g.x, dy = e.clientY - g.y;
    if (!g.on) {
      if (Math.abs(dx) < 9 || Math.abs(dx) < Math.abs(dy)) return;
      g.on = true; dragged = true; g.live = !busy && !STILL;
      if (g.live) { try { deck.setPointerCapture(g.id); } catch { /* the pointer is already gone */ } document.body.classList.add('grab'); }
    }
    if (!g.live) return;
    g.v = .6 * g.v + .4 * (e.clientX - g.lx) / Math.max(1, e.timeStamp - g.lt); g.lx = e.clientX; g.lt = e.timeStamp;
    const dir = dx < 0 ? 1 : -1, to = slides[cur + dir];
    if (dir !== g.dir) { if (g.dir) drop(slides[cur + g.dir]); settle(slides[cur]); g.dir = dir; if (to) { to.el.classList.add('show'); warm(to); } }
    if (!to) { g.p = 0; slides[cur].el.style.transform = `translate3d(${dx * .16}px,0,0)`; return; }
    g.p = Math.min(.96, Math.abs(dx) / innerWidth); pose(slides[cur], to, dir, g.p, () => g.p, () => g.p);
  });
  const release = async e => {
    const g = grab; if (!g || e.pointerId !== g.id) return; grab = null; document.body.classList.remove('grab'); if (!g.on) return;
    if (!g.live) { if (Math.abs(e.clientX - g.x) > 45) step(e.clientX < g.x ? 1 : -1); return; }
    if (busy) { drop(slides[cur + g.dir]); return; }
    const n = cur + g.dir, to = slides[n], fast = -g.v * g.dir;
    if (to && e.type === 'pointerup' && (fast > .35 || (g.p > .22 && fast > -.2))) { goal = n; push(n, g.dir, g.p); return; }
    if (!to && set !== SETS.main && e.type === 'pointerup' && Math.abs(g.lx - g.x) > 120) { settle(slides[cur]); return g.dir < 0 ? home() : cross(SETS.main, HUB + 1); } // pulled past either end of a company deck
    busy = true; const p0 = g.p, x0 = g.dir ? (g.lx - g.x) * .16 : 0, t0 = performance.now(), from = slides[cur];
    await new Promise(done => { const f = t => {
      const q = 1 - out4((t - t0) / 380);
      if (to) pose(from, to, g.dir, p0 * q, () => p0 * q, () => p0 * q); else from.el.style.transform = `translate3d(${x0 * q}px,0,0)`;
      if (q > 0) requestAnimationFrame(f); else done(); }; requestAnimationFrame(f); });
    settle(from); drop(to); busy = false; const q = queued; queued = null; if (q !== null) go(q);
  };
  addEventListener('pointerup', release); addEventListener('pointercancel', release);
  deck.addEventListener('dragstart', e => e.preventDefault());
  deck.addEventListener('click', e => {
    if (dragged) { dragged = false; e.preventDefault(); return; }
    const f = e.target.closest('[data-go]');
    if (f) return SETS[f.dataset.go] ? open(f.dataset.go) : go(slides.findIndex(s => s.co === f.dataset.go));
    if (e.target.closest('[data-home]')) return home();
    const t = e.target.closest('[data-to]');
    if (t) return go(+t.dataset.to);
    if (e.target.closest('a')) return;
    step(e.clientX < innerWidth * .28 ? -1 : 1);
  }, true);
  let wheelAt = 0;
  addEventListener('wheel', e => { if (!who.hidden || !big.hidden) return; const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX; if (e.ctrlKey || Math.abs(d) < 18 || Date.now() - wheelAt < 900) return; wheelAt = Date.now(); step(d > 0 ? 1 : -1); }, { passive: true });
  addEventListener('hashchange', () => { const [S, n] = parse(location.hash); want++; if (S !== set) jump(S, n); else if (n !== cur) go(n); });
  let idle; const wake = () => { document.body.classList.remove('idle'); clearTimeout(idle); idle = setTimeout(() => document.body.classList.add('idle'), 2600); };
  ['pointermove', 'pointerdown', 'keydown'].forEach(t => addEventListener(t, wake)); wake();
  document.addEventListener('visibilitychange', () => vids(slides[cur]).forEach(v => document.hidden ? v.pause() : v.play().catch(() => {})));
  if (STILL) document.documentElement.classList.add('still');
  const start = () => { fit(); drawBars(); const [S, n] = parse(location.hash); jump(S, n); $$('img').forEach(i => i.decode().catch(() => {}));
    // use the blur once while nothing moves, so the graphics card has it ready for the first push
    if (canBlur) setTimeout(() => { if (busy) return; smear(.4); deck.style.filter = 'url(#push)'; setTimeout(() => { if (!busy) deck.style.filter = ''; }, 120); }, 900);
  };
  (document.fonts?.ready || Promise.resolve()).then(start, start);
  window.deckGo = go; window.deckOpen = open; window.deckHome = home;
})();
