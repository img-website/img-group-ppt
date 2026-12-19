/* ------------------------------------------------------------------
   Everything you may want to change is in this one file.
   Save it and reload the page. On GitHub: open this file, press the
   pencil, edit, then "Commit changes". The live link updates itself.
   ------------------------------------------------------------------ */
window.DECK = {
  year: '2026',

  // Slide 1: the line under "Welcome to IMG Group"
  since: 'Powering businesses since 2014.',

  // Slide 2: what our work achieved. [the number, what it means, for whom]
  proof: [
    ['-99.99%', 'less time to reply to a new lead', 'For 50+ businesses'],
    ['550+', 'online business strategies delivered', 'In 12 years of work']
  ],
  // the two bars on the first card: how long a new lead waited for a reply before, and with us
  proofBefore: 'Hours', proofAfter: 'Seconds',

  /* Slide 5: the people at today's meeting. Only they show on the last slide, each with a code
     that saves them into the client's phone. Add everyone who meets clients.
     - id: a short name for the link, small letters, no spaces
     - designation: printed on the card and saved in the contact ('' leaves it out)
     - company: which of our companies they work in, saved as the department (optional)
     - mail: their work email ('' leaves it out). linkedin: their LinkedIn link (optional)
     - photo: a WebP portrait (4:5) in assets/team/, for example 'assets/team/mohit.webp' ('' shows initials)
     Scanning a card's code saves the full contact: name, designation, company, mobile, email,
     our websites, office address and, once the deck is online, the photo. After adding a person
     or a photo, run src/make_vcards.py so team/<id>.vcf carries the photo too.
     Open the deck with ?by=mohit at the end of the link (two people: ?by=mohit,kamal),
     or press P during the deck and tick the names. That laptop or phone remembers it. */
  team: [
    { id: 'mohit', name: 'Mohit Mittal', designation: '', company: '', phone: '+91 96940 97244', mail: 'mohit@imgglobalinfotech.com', linkedin: '', photo: 'assets/team/mohit.webp' },
    { id: 'kamal', name: 'Kamal Phoolwani', designation: '', company: '', phone: '+91 96940 97242', mail: 'growth@imgglobalinfotech.com', linkedin: '', photo: 'assets/team/kamal.webp' },
    { id: 'yatika', name: 'Yatika', designation: '', company: '', phone: '+91 63759 37134', mail: '', linkedin: '', photo: 'assets/team/yatika.webp' },
    { id: 'hitesh', name: 'Hitesh Khandelwal', designation: '', company: '', phone: '+91 86901 11913', mail: 'hitesh@imgglobalinfotech.com', linkedin: '', photo: 'assets/team/hitesh.webp' },
    { id: 'rajat', name: 'Rajat Saini', designation: '', company: '', phone: '+91 86901 11912', mail: 'rajat@imgglobalinfotech.com', linkedin: '', photo: 'assets/team/rajat.webp' },
    { id: 'jitendra', name: 'Jitendra Kumar Bijarnia', designation: '', company: '', phone: '+91 92511 98435', mail: 'website@imgglobalinfotech.com', linkedin: '', photo: 'assets/team/jitendra.webp' }
  ],
  web: 'www.imgglobalinfotech.com', // shown on every card and saved with the contact

  office: {
    lines: ['880, Rani Sati Nagar, Gautam Marg', 'Nirman Nagar, Jaipur 302019'],
    hours: 'Mon to Sat, 9:30 AM to 7 PM',
    map: 'https://maps.google.com/?cid=8393166036343723367',
    // the same address, in the parts a phone's contact card keeps
    adr: { street: '880, Rani Sati Nagar, Gautam Marg, Nirman Nagar', city: 'Jaipur', state: 'Rajasthan', pin: '302019', country: 'India' }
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

  /* Slide 4: our clients. The logos scroll by on their own and stop under the mouse; a tap opens
     the brand's Instagram in a new tab. [name, what they do, logo file in assets/clients/, Instagram id]
     A brand without Instagram can have a full https:// link in place of the Instagram id.
     The order here is the order on screen, spread over the rows. */
  clients: [
    ['Nykaa Fashion', 'Fashion', 'nykaa-fashion', 'nykaafashion'],
    ['Zepto Café', 'Café', 'zepto-cafe', 'cafebyzepto'],
    ['Bhuramal Rajmal Surana', 'Fine jewellery', 'surana', 'suranajewellersjaipur'],
    ['Mount Litera Zee School, Alwar', 'School', 'mlzs-alwar', 'mlzs_alwar'],
    ['Blue Tyga', 'Sun-safe clothing', 'blue-tyga', 'blutyga_'],
    ['SambharSa', 'Restaurants', 'sambharsa', 'sambharsaindia'],
    ['Primark', 'Interior showroom', 'primark', 'primarkindia'],
    ['Zapminton', 'Sports', 'zapminton', 'zapminton'],
    ['Our DVE', 'Handcrafted wear', 'our-dve', 'our.dve'],
    ['Anayna', 'Women’s wear', 'anayna', 'anaynaclothing'],
    ['Taru Jaipur', 'Women’s wear', 'taru-jaipur', 'tarujaipur'],
    ['Ever Shine School', 'School', 'ever-shine', 'evershineschool'],
    ['Twenty5th', 'Perfumes', 'twenty5th', 'twenty5.th'],
    ['Two Beans Coffee', 'Coffee', 'two-beans', 'twobeanscoffeecurers'],
    ['Sunflower Homes', 'Interiors', 'sunflower-homes', 'sunflowerhomesjpr'],
    ['Onyxe', 'Mobile accessories', 'onyxe', 'onyxeindia'],
    ['Pal.Being', 'Pet care', 'pal-being', 'pal.being'],
    ['Lunia Jewels', 'Jewellery', 'lunia', 'lunia.jewels'],
    ['Khirki', 'Kidswear', 'khirki', 'khirkisworld'],
    ['Fit Phata Fut', 'Fitness coaching', 'fitphatafut', 'fitphatafut'],
    ['Earthora', 'Eco packaging', 'earthora', 'earthora.eco'],
    ['Nineth Space', 'Coworking', 'nineth-space', 'ninethspacecoworking'],
    ['Butter Bunnie', 'Healthy café', 'butter-bunnie', 'thebutterbunnie'],
    ['Cabana Hills', 'Hair and skin care', 'cabana-hills', 'cabanahills.official'],
    ['Baaro Masi', 'Ethnic wear', 'baaro-masi', 'shopbaaromasi'],
    ['Green Gains', 'Healthy food', 'green-gains', 'greengains.official'],
    ['Trimurti Doors', 'Doors', 'trimurti-doors', 'trimurtidoors_'],
    ['Veliorya', 'Jewellery', 'veliorya', 'velioryajewels'],
    ['Absolute Protein', 'Protein snacks', 'absolute-protein', 'absoluteprotein'],
    ['Deepakshi Designs', 'Boutique', 'deepakshi-designs', 'deepakshidesigns'],
    ['Thryll', 'Dating app', 'thryll', 'thryll.world'],
    ['Harit Rasoi', 'Cloud kitchen', 'harit-rasoi', 'harit_rasoi7'],
    ['Sattvica', 'Ayurveda', 'sattvica', 'sattvica_india'],
    ['PolliNation', 'Home decor', 'pollination', 'pollination.jaipur'],
    ['Somya Ratna', 'Jewellery', 'somya-ratna', 'somya.ratna'],
    ['Qalb', 'Chikankari', 'qalb', 'qalblucknow'],
    ['Navesaa', 'Skincare', 'navesaa', 'navesaa_skincare'],
    ['Antiqula', 'Brass crafts', 'antiqula', 'antiqulaofficial'],
    ['9to5', 'Workwear', '9to5', 'ninetofivestores'],
    ['Dhisukham', 'Counselling', 'dhisukham', 'dhisukhamofficial'],
    ['House of Riga', 'Ethnic wear', 'house-of-riga', 'houseofriga'],
    ['House of Kishori Ju', 'Craft clothing', 'kishori-ju', 'houseofkishoriju'],
    ['Jagannath Polymers', 'Packaging', 'jppl', 'https://www.jagannathpolymers.com'],
    ['Nayruz Jewels', 'Jewellery', 'nayruz', 'nayruzjewels'],
    ['Anigo Professional', 'Skincare', 'anigo', 'anigoprofessional'],
    ['Anubhuti Vastram', 'Handloom wear', 'anubhuti-vastram', 'anubhutivastram'],
    ['Label Deepakshi', 'Casual wear', 'label-deepakshi', 'label.deepakshi'],
    ['Abhay Keshri', 'Social work', 'abhay-keshri', 'abhaykeshrijpr']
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
