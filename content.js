/* ------------------------------------------------------------------
   Everything you may want to change is in this one file.
   Save it and reload the page. On GitHub: open this file, press the
   pencil, edit, then "Commit changes". The live link updates itself.
   ------------------------------------------------------------------ */
window.DECK = {
  year: '2026',

  // Monthly packages. Type only the number, for example price: '10,000'.
  // While price is empty the card says "Price on request".
  packages: [
    { name: 'Starter', price: '', items: [
      'Social media posts', 'Monthly content calendar', 'Profile optimisation',
      'Comment and DM replies', 'Monthly report'] },
    { name: 'Growth', price: '', featured: 'Recommended', items: [
      'Everything in Starter', 'Reels with a video shoot', 'Google and Meta ads',
      'Landing page for your ads', 'Every enquiry tracked'] },
    { name: 'Pro', price: '', items: [
      'Everything in Growth', 'SEO and AI search', 'AI-made ad videos',
      'Full website design', 'AI call agent by Quto AI'] }
  ],
  packagesNote: 'Ad spend is extra.',

  companies: [
    { id: 'bx', name: 'BoostronixX', logo: 'assets/logo-boostronixx.png', what: 'Digital marketing',
      does: 'Videos, social media, ads and SEO',
      people: [['Mohit Mittal', '+91 96940 97244'], ['Yatika', '+91 63759 37134']],
      mail: 'growth@boostronixx.com', web: 'www.boostronixx.com' },
    { id: 'img', name: 'IMG Global Infotech', logo: 'assets/logo-img.png', what: 'Websites and apps',
      does: 'Websites, mobile apps and software',
      people: [['Mohit Mittal', '+91 96940 97244'], ['Kamal Phoolwani', '+91 96940 97242']],
      mail: 'growth@imgglobalinfotech.com', web: 'www.imgglobalinfotech.com' },
    { id: 'quto', name: 'Quto AI', logo: 'assets/logo-quto.png', what: 'AI agents',
      does: 'AI agents for calls, chat and web',
      people: [['Line 1', '+91 96806 21321'], ['Line 2', '+91 80581 00200']],
      mail: 'growth@qutoai.com', web: 'www.qutoai.com' }
  ],

  about: {
    lead: 'One group for everything your business needs online.',
    text: 'BoostronixX brings you enquiries through videos, ads and SEO. IMG Global Infotech builds your website, app and software. Quto AI answers calls and chats, day or night.',
    stats: [['12+', 'years in business'], ['520+', 'projects shipped'], ['80+', 'countries served']],
    source: 'IMG Global Infotech, since 2014'
  },

  industries: [
    ['school', 'Schools'], ['steth', 'Hospitals'], ['building', 'Real estate'], ['bag', 'D2C brands'],
    ['cart', 'E-commerce'], ['bike', 'On-demand apps'], ['bank', 'Banking'], ['plane', 'Travel'],
    ['truck', 'Logistics'], ['video', 'Media'], ['cal', 'Events'], ['car', 'Automobile']
  ]
};
