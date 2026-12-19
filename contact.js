/* The contact a client saves from the last slide, by scanning a code or tapping it.
   deck.js uses it on the slide. src/make_vcards.py uses it to write team/<id>.vcf, the same card with the photo,
   which the code opens once the deck is online. Everything in it comes from content.js. */
window.contactOf = (p, D, photo = '') => {
  // The full contact (user, 2026-12-19: every detail must come on a scan). That makes a dense code, so on the slide
  // a click or tap on the code shows it large (deck.js, #qrbig).
  const site = w => 'https://' + String(w).replace(/^https?:\/\//, '');
  const urls = [p.web || D.web, ...D.companies.map(c => c.web), p.linkedin].filter(Boolean).map(site).filter((u, i, a) => a.indexOf(u) === i);
  return window.QR.vcard({
    name: p.name,
    org: 'IMG Group of Companies', unit: p.company || '',
    title: p.designation || '',
    phone: p.phone, mail: p.mail,
    urls, adr: D.office.adr,
    social: p.linkedin ? [['linkedin', site(p.linkedin)]] : [],
    note: ['IMG Group of Companies', ...D.companies.map(c => `${c.name}: ${c.what}`)].join('\n'),
    photo
  });
};
