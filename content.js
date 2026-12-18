/* ------------------------------------------------------------------
   Everything you may want to change is in this one file.
   Save it and reload the page. On GitHub: open this file, press the
   pencil, edit, then "Commit changes". The live link updates itself.
   ------------------------------------------------------------------ */
window.DECK = {
  year: '2026',

  // Slide 2: what our work achieved, printed as a receipt. [what, number, for whom]
  proof: [
    ['Online business strategies', '550+', 'for businesses, in 12 years'],
    ['Time to reply to a new lead', '-99.99%', 'for 50+ businesses']
  ],

  about: 'IMG Group has helped businesses grow online since 2014. Three companies, each great at one job, working as one team.',

  office: {
    lines: ['880, Rani Sati Nagar, Gautam Marg', 'Nirman Nagar, Jaipur 302019'],
    hours: 'Mon to Sat, 9:30 AM to 7 PM',
    map: 'https://maps.google.com/?cid=8393166036343723367'
  },

  companies: [
    { id: 'bx', name: 'BoostronixX', logo: 'assets/logo-boostronixx.png', what: 'Marketing',
      does: 'Social media, SEO, ads and websites',
      people: [['Mohit Mittal', '+91 96940 97244'], ['Yatika', '+91 63759 37134']],
      mail: 'growth@boostronixx.com', web: 'www.boostronixx.com' },
    { id: 'img', name: 'IMG Global Infotech', logo: 'assets/logo-img.png', what: 'Apps and software',
      does: 'Custom apps and 20+ ready-made',
      people: [['Mohit Mittal', '+91 96940 97244'], ['Kamal Phoolwani', '+91 96940 97242']],
      mail: 'growth@imgglobalinfotech.com', web: 'www.imgglobalinfotech.com' },
    { id: 'quto', name: 'Quto AI', logo: 'assets/logo-quto.png', what: 'AI agents',
      does: 'Calls, WhatsApp, chatbot and AI CRM',
      people: [['', '+91 96496 21321'], ['', '+91 80581 00200']],
      mail: 'growth@qutoai.com', web: 'www.qutoai.com' }
  ],

  industries: [
    ['school', 'Schools'], ['steth', 'Hospitals'], ['building', 'Real estate'], ['bag', 'D2C brands'],
    ['cart', 'E-commerce'], ['bike', 'On-demand apps'], ['bank', 'Banking'], ['plane', 'Travel'],
    ['truck', 'Logistics'], ['video', 'Media'], ['cal', 'Events'], ['car', 'Automobile']
  ],

  /* ---------- BoostronixX slides ---------- */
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

  // The new ways people search, on the SEO slide
  seoTypes: [
    ['AEO', 'Be the answer Google and voice assistants read out'],
    ['GEO', 'Get named by ChatGPT, Gemini and Perplexity'],
    ['AIO', 'Show up in Google AI Overviews'],
    ['SXO', 'Turn the click into an enquiry'],
    ['SIO', 'Match what people really mean when they search']
  ],

  /* ---------- IMG Global Infotech slides ---------- */
  // Ready-made apps: [icon, name]. Icons: see ICON in deck.js.
  readyApps: [
    ['utensils', 'Food delivery'], ['cart', 'Grocery delivery'], ['car', 'Taxi booking'], ['wrench', 'Home services'],
    ['shirt', 'Laundry'], ['pill', 'Medicine delivery'], ['steth', 'Doctor on call'], ['drop', 'Car wash'],
    ['dumbbell', 'Fitness'], ['grad', 'E-learning'], ['clip', 'Online exams'], ['play', 'OTT streaming'],
    ['live', 'Live streaming'], ['building', 'Real estate'], ['paw', 'Pet care'], ['bag', 'Online store'],
    ['store', 'Marketplace'], ['wallet', 'e-Wallet'], ['coins', 'Loans'], ['school', 'School ERP'],
    ['hospital', 'Hospital system'], ['box', 'Inventory'], ['cal', 'Gym software'], ['users', 'CRM']
  ]
};
