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
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'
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
    'table-laptop': [1320, 857, [[.37477, .21229], [.72072, .22555], [.66602, .4279], [.3198, .39448]]],
    'table-phone': [402, 880, [[.65817, .31913], [.73994, .32754], [.69765, .47431], [.6149, .46454]]]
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
  const tag = id => `<div class="tag" data-m=".2,.1"><img src="${co(id).logo}" alt="${co(id).name}"></div>`;
  const tel = p => 'tel:' + p.replace(/\s/g, '');
  const work = (id, title, sub, inner, size, pose = 'phone-l') => ({ co: id, cls: 's-work', bg: 'fire', html: `
    ${device(pose, inner, 'main')}
    <div class="say" style="--fs:${size}px;--fl:${Math.min(128, Math.round(850 / (title.length * .74)))}px">${fly(title, 'big')}<p class="sub" data-m=".5,.9">${sub}</p></div>${tag(id)}` });
  const TABS = [['boostronixx.com', 'icon-boostronixx.png', 'boostronixx'], ['imgglobalinfotech.com', '', 'img'], ['qutoai.com', 'quto-orb.png', 'quto']];
  const browser = tabs => `<div class="mac"><div class="menu"><b>Chrome</b><span>File</span><span>Edit</span><span>View</span><span>Window</span><em>9:41</em></div>
    <div class="chrome"><i></i><i></i><i></i>${tabs.map(n => `<span>${n[1] ? `<img src="assets/${n[1]}" alt="">` : I('globe')}${n[0]}</span>`).join('')}</div>
    <div class="url">${I('back')}${I('fwd')}<div>${I('lock')}${tabs.map(n => `<span>${n[0]}</span>`).join('')}</div></div>
    <div class="view">${tabs.map(n => `<img src="assets/web-${n[2]}.webp" alt="${n[0]}">`).join('')}</div></div>`;

  /* ---------- coded phone screens ---------- */
  const searchUI = `<div class="ui-search">${status}
    <div class="bar">${I('search')}<span class="typed">best school near me</span></div>
    <div class="chips"><span>All</span><span>Maps</span><span>Images</span><span>News</span><span>Videos</span></div>
    <div class="res ad"><small>Sponsored</small><strong>Your business</strong><span>Admissions open. Book a visit today.</span><em>${I('call')}Call now</em></div>
    <div class="res map"><div class="mapimg"><i></i><i></i><i></i><u>${I('pin')}</u></div><strong>Your business</strong><span>Open now, 1.2 km away</span></div>
    <div class="res org"><small>www.yourbusiness.com</small><strong>Your website, right here</strong><span>Fees, facilities and how to reach us.</span></div>
    <div class="toast"><u>${I('check')}</u><div><strong>New enquiry</strong><span>From your Google ad, just now</span></div></div>
    <div class="dock lite">${I('back')}${I('fwd')}${I('share')}${I('tabs')}</div></div>`;
  const callUI = `<div class="ui-call">${status}
    <img class="orb" src="assets/quto-orb.png" alt="">
    <strong class="who">Quto AI</strong><span class="clock" data-clock>00:00</span>
    <div class="wave">${Array.from({ length: 27 }, (_, i) => `<i style="--n:${i};--h:${(.35 + .65 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * .6))).toFixed(2)}"></i>`).join('')}</div>
    <div class="talk"><p class="you">Hi, is Saturday free for a visit?</p><p class="ai">Yes, 11 AM is open. Shall I book it for you?</p><p class="you">Yes, please.</p>
    <div class="done"><u>${I('check')}</u><div><strong>Visit booked</strong><span>Saturday, 11:00 AM</span></div></div></div>
    <div class="keys"><u>${I('mic')}</u><u class="end">${I('call')}</u><u>${I('vol')}</u></div></div>`;

  /* ---------- slides ---------- */
  const slides = [
    { cls: 's-cover', back: '<div class="photo"></div>', html: `
      ${type('IMG Group', 'mega', 350, 60, 'h1')}${type('of companies', 'serif', 820, 40, 'p')}` },

    { cls: 's-toc', html: `<div class="table" data-m=".06,0">
        ${screen('table-laptop', browser(TABS.slice(0, 1)))}${screen('table-phone', reel('showreel'))}<img class="frame" src="assets/table.webp" alt=""></div>
      ${type('table of contents', 'mid', 330, 42)}
      <div class="folders">${D.companies.map((c, i) => `<button class="folder" data-go="${c.id}" data-m="${(.14 + i * .1).toFixed(2)},${(.2 + i * .25).toFixed(2)}" aria-label="Go to ${c.name}">
        <span class="fold"><img src="${c.logo}" alt="${c.name}"></span><strong>${c.what}</strong><span class="does">${c.does}</span></button>`).join('')}</div>
      <svg class="cursor" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3l16 8-7 2-3 7z"/></svg>` },

    { cls: 's-about', html: `<i class="top"></i>
      <span class="tiny a">IMG Group of Companies</span><span class="tiny b">${D.year}</span>
      ${type('IMG Group', 'mega', 320, 60)}${type('about us', 'slant', 680, 55, 'p')}
      <div class="para"><p><mark>${D.about.lead}</mark> <span class="fade">${D.about.text}</span></p></div>
      <div class="stats rise"><div class="row">${D.about.stats.map(s => `<div><strong data-count>${s[0]}</strong><span>${s[1]}</span></div>`).join('')}</div><small>${D.about.source}</small></div>
      ${device('phone-r', reel('showreel'), 'main', '.16,.1,-40')}` },

    work('bx', 'SKIT|REELS', 'Small stories that people watch till the end.', reel('skit'), 212),
    work('bx', 'AI|VIDEOS', 'A full ad film without a shoot or actors. This one is our concept film.', reel('ai-film'), 206),
    work('bx', 'MOTION|GRAPHICS', 'Your offer explained in seconds, even on mute.', reel('motion'), 154),
    Object.assign(work('bx', 'ADS|& SEO', 'Show up when people search on Google and scroll on Instagram.', searchUI, 212), { steps: 6, pace: [900, 1500, 900, 900, 1000, 3200] }),

    { co: 'img', cls: 's-web', steps: 3, pace: [5600, 5600, 5600], html: `
      ${fly('WEBSITES|& APPS', 'big')}<p class="sub" data-m=".4,.7">Like our own three websites. All of them are live today.</p>
      ${device('laptop', browser(TABS), '', '.12,.1,0')}${device('phone-f', `<div class="mobs">${SITES.map(k => `<img src="assets/mob-${k}.webp" alt="">`).join('')}</div>${status}`, 'small', '.34,.5,-46')}${tag('img')}` },

    Object.assign(work('quto', 'AI CALL|AGENT', 'Answers in seconds, talks like a person and books the visit for you.', callUI, 168, 'phone-r'), { cls: 's-work s-call', bg: '', steps: 5, pace: [1500, 1700, 2000, 1400, 3600] }),

    { cls: 's-ind', bg: 'fire', html: `${type('35+ BUSINESSES SERVED', 'big', 300, 36)}<p class="sub rise">Industries our three companies work in</p>
      <div class="dots">${D.industries.map((x, i) => `<div data-m="${(.1 + (i % 6) * .05).toFixed(2)},${((i % 6) * .16).toFixed(2)}" style="--n:${i}"><i>${I(x[0])}</i><span>${x[1]}</span></div>`).join('')}</div>` },

    { co: 'bx', cls: 's-pack', back: '<i class="wedge r"></i><i class="wedge l"></i>', html: `
      <div class="head">${type('Digital marketing', 'mid', 300, 34)}${type('packages', 'slant', 760, 45, 'p')}</div>
      <div class="plans">${D.packages.map((p, i) => `<div class="plan ${p.featured ? 'hot' : ''}" data-m="${(.16 + i * .13).toFixed(2)},${(.1 + i * .35).toFixed(2)},-26">${p.featured ? `<span class="flag">${p.featured}</span>` : ''}
        <h3>${p.name} plan</h3><div class="price">${p.price ? `<strong>₹${p.price}</strong><span>/ month</span>` : '<strong class="ask">Price on request</strong>'}</div>
        <ul>${p.items.map(t => `<li>${I('check')}${t}</li>`).join('')}</ul></div>`).join('')}</div>
      <p class="note rise">${D.packagesNote}</p>${tag('bx')}` },

    { cls: 's-contact', html: `${type('CONTACT US', 'big', 300, 45)}<p class="sub rise">Three companies, one team. Call whoever you need first.</p>
      <div class="cols">${D.companies.map((c, i) => `<div class="col ${c.id}" style="--n:${i}"><div class="in"><div class="lg"><img src="${c.logo}" alt="${c.name}"></div>
        ${c.people.map(p => `<a href="${tel(p[1])}">${I('call')}<span><small>${p[0]}</small>${p[1]}</span></a>`).join('')}
        <a class="s" href="mailto:${c.mail}">${I('mail')}<span>${c.mail}</span></a><a class="s" href="https://${c.web}" target="_blank" rel="noopener">${I('globe')}<span>${c.web}</span></a></div></div>`).join('')}</div>` }
  ];

  /* ---------- build ---------- */
  const KEYS = '1234567890qw'; // the key that opens each slide: 1 to 9, 0 for slide 10, Q for 11, W for 12
  const deck = $('#deck'), bars = $('#bars'), blur = $('#pushBlur');
  slides.forEach((s, i) => {
    const el = document.createElement('section');
    el.className = `slide ${s.cls} ${s.bg || ''}`; el.setAttribute('aria-label', `Slide ${i + 1} of ${slides.length}`);
    el.innerHTML = (s.back || '') + `<div class="stage">${s.html}</div>`;
    deck.append(el); s.el = el;
    s.parts = $$('[data-m]', el).map(e => { const [d, lag, turn] = e.dataset.m.split(',').map(Number); return { e, d, lag: lag * 230, turn: turn || 0 }; });
    const b = document.createElement('button'); b.setAttribute('aria-label', `Slide ${i + 1}`); b.title = `Slide ${i + 1}: press ${KEYS[i].toUpperCase()}`; b.onclick = () => go(i); bars.append(b);
  });
  let SW = 1600;
  const fit = () => {
    // clientWidth, not innerWidth: in-app browsers on phones report odd inner sizes
    const W = deck.clientWidth || innerWidth, H = deck.clientHeight || innerHeight, tall = H > W * 1.05, root = document.documentElement.style;
    const k = tall ? Math.min(W / 900, H / 1400) : Math.min(W / 1600, H / 900);
    SW = W / k;
    document.body.classList.toggle('tall', tall); document.body.classList.toggle('short', tall && H / k < 1640);
    root.setProperty('--k', k); root.setProperty('--sw', (tall ? SW : 1600) + 'px'); root.setProperty('--sh', (tall ? H / k : 900) + 'px');
    $$('[data-fit]').forEach(fitScreen);
  };
  addEventListener('resize', fit); addEventListener('orientationchange', () => setTimeout(fit, 250)); fit();

  /* ---------- what plays on a slide ---------- */
  let timers = [];
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const stopSteps = s => { timers.forEach(clearTimeout); timers = []; if (s) s.el.dataset.step = 0; };
  const runSteps = s => {
    if (!s.steps) return;
    const web = s.cls === 's-web';
    if (STILL) { s.el.dataset.step = web ? 1 : s.steps; return; }
    let k = 0;
    const tick = () => { k = k >= s.steps ? (web ? 1 : 0) : k + 1; s.el.dataset.step = k; timers.push(setTimeout(tick, k ? s.pace[k - 1] : 500)); };
    if (web) tick(); else timers.push(setTimeout(tick, 650));
    const c = $('[data-clock]', s.el);
    if (c) { const t0 = Date.now(), run = () => { const n = Math.floor((Date.now() - t0) / 1000) % 600; c.textContent = `0${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`; timers.push(setTimeout(run, 500)); }; run(); }
  };
  const vids = i => slides[i] ? $$('video', slides[i].el) : [];
  const media = (i, on) => vids(i).forEach(v => { if (!on) v.pause(); else if (v.paused) { v.currentTime = 0; v.play().catch(() => {}); } });
  const warm = i => vids(i).forEach(v => { if (v.preload !== 'auto') { v.preload = 'auto'; v.load(); } });
  $$('.reel').forEach(r => { const v = $('video', r), b = $('.seek i', r); v.addEventListener('timeupdate', () => { b.style.transform = `scaleX(${v.duration ? v.currentTime / v.duration : 0})`; }); });
  const count = s => { if (!STILL) $$('[data-count]', s.el).forEach(e => {
    const full = e.dataset.full || (e.dataset.full = e.textContent), n = parseInt(full, 10), tail = full.replace(/^\d+/, ''), t0 = performance.now() + 650;
    const f = t => { const p = Math.min(1, Math.max(0, (t - t0) / 1100)); e.textContent = p < 1 && s.el.classList.contains('on') ? Math.round(n * (1 - Math.pow(1 - p, 4))) + tail : full; if (e.textContent !== full || p < 1 && s.el.classList.contains('on')) requestAnimationFrame(f); };
    e.textContent = '0' + tail; requestAnimationFrame(f);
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
  const settle = s => { if (!s) return; s.el.style.transform = ''; s.parts.forEach(m => { m.e.style.translate = ''; m.e.style.rotate = ''; }); };
  const smear = v => { if (canBlur) blur.setAttribute('stdDeviation', `${Math.max(0, Math.min(innerWidth * .02, v)).toFixed(1)} 0`); };
  const mark = n => { $$('button', bars).forEach((b, i) => { b.classList.toggle('past', i < n); b.classList.toggle('now', i === n); }); history.replaceState(null, '', '#' + (n + 1)); };
  // the next slide waits just outside the screen, already drawn, so the first frames of the push do not stutter
  const park = n => { if (STILL || busy || cur !== n) return; slides.forEach((s, i) => { const near = i === n + 1; s.el.classList.toggle('near', near); if (near) s.el.style.transform = 'translate3d(100%,0,0)'; }); };
  const unpark = keep => slides.forEach((s, i) => { if (i !== keep && s.el.classList.contains('near')) { s.el.classList.remove('near'); s.el.style.transform = ''; } });
  const arrive = n => {
    const from = cur; cur = n;
    if (from >= 0 && from !== n) { slides[from].el.classList.remove('show', 'on', 'bye'); media(from, false); settle(slides[from]); }
    settle(slides[n]); media(n, true); warm(n + 1); warm(n - 1); setTimeout(park, 420, n);
  };

  // p0: how far a finger already pulled the slide
  async function push(n, dir, p0 = 0) {
    const from = slides[cur], to = slides[n]; busy = true; rate = 1; unpark(n); mark(n); stopSteps(from); warm(n);
    if (from.cls === 's-cover' && dir > 0 && !p0) { from.el.classList.add('bye'); await wait(260); }
    pose(from, to, dir, p0, () => p0, () => p0);
    to.el.classList.add('show', 'on'); media(n, true); runSteps(to); count(to);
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
  const step = d => go(goal + d);

  /* ---------- controls ---------- */
  $('#next').onclick = () => step(1); $('#prev').onclick = () => step(-1);
  const full = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {});
  if (!document.documentElement.requestFullscreen) $('#full').remove(); else $('#full').onclick = full;
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const onButton = e.target.closest?.('button,a');
    const digit = /^(?:Digit|Numpad)(\d)$/.exec(e.code || ''), jump = e.shiftKey ? -1 : KEYS.indexOf(digit ? digit[1] : e.key.length === 1 ? e.key.toLowerCase() : '?');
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
    if (dir !== g.dir) { if (g.dir) drop(slides[cur + g.dir]); settle(slides[cur]); g.dir = dir; if (to) { to.el.classList.add('show'); warm(cur + dir); } }
    if (!to) { g.p = 0; slides[cur].el.style.transform = `translate3d(${dx * .16}px,0,0)`; return; }
    g.p = Math.min(.96, Math.abs(dx) / innerWidth); pose(slides[cur], to, dir, g.p, () => g.p, () => g.p);
  });
  const release = async e => {
    const g = grab; if (!g || e.pointerId !== g.id) return; grab = null; document.body.classList.remove('grab'); if (!g.on) return;
    if (!g.live) { if (Math.abs(e.clientX - g.x) > 45) step(e.clientX < g.x ? 1 : -1); return; }
    if (busy) { drop(slides[cur + g.dir]); return; }
    const n = cur + g.dir, to = slides[n], fast = -g.v * g.dir;
    if (to && e.type === 'pointerup' && (fast > .35 || (g.p > .22 && fast > -.2))) { goal = n; push(n, g.dir, g.p); return; }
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
    if (f) return go(slides.findIndex(s => s.co === f.dataset.go));
    if (e.target.closest('a')) return;
    step(e.clientX < innerWidth * .28 ? -1 : 1);
  }, true);
  let wheelAt = 0;
  addEventListener('wheel', e => { const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX; if (e.ctrlKey || Math.abs(d) < 18 || Date.now() - wheelAt < 900) return; wheelAt = Date.now(); step(d > 0 ? 1 : -1); }, { passive: true });
  addEventListener('hashchange', () => { const h = parseInt(location.hash.slice(1), 10); if (h && h - 1 !== cur) go(h - 1); });
  let idle; const wake = () => { document.body.classList.remove('idle'); clearTimeout(idle); idle = setTimeout(() => document.body.classList.add('idle'), 2600); };
  ['pointermove', 'pointerdown', 'keydown'].forEach(t => addEventListener(t, wake)); wake();
  document.addEventListener('visibilitychange', () => vids(cur).forEach(v => document.hidden ? v.pause() : v.play().catch(() => {})));
  if (STILL) document.documentElement.classList.add('still');
  const start = () => { fit(); go((parseInt(location.hash.slice(1), 10) || 1) - 1, true); $$('img').forEach(i => i.decode().catch(() => {}));
    // use the blur once while nothing moves, so the graphics card has it ready for the first push
    if (canBlur) setTimeout(() => { if (busy) return; smear(.4); deck.style.filter = 'url(#push)'; setTimeout(() => { if (!busy) deck.style.filter = ''; }, 120); }, 900);
  };
  (document.fonts?.ready || Promise.resolve()).then(start, start);
  window.deckGo = go;
})();
