// All facts come from humanityfirstusa.org pages (as indexed by search, Dec 2026). Edit here, then run `npm run build`.
// Photos are Unsplash stand-ins. To use a real one, put it in src/img/ and write its path instead, e.g. '/img/water.jpg'.
export const site = 'https://humanityfirstusa.org';
export const photoNote = 'Photos are representative and do not show Humanity First USA programs or the people we serve.'; // delete the text once real photos are in
export const org = {
  name: 'Humanity First USA', phone: '877-994-3872', phoneLabel: '877-99HFUSA', email: 'info@humanityfirstusa.org',
  address: ['4221 Walney Rd, Suite #202', 'Chantilly, VA 20151'], ein: '20-0464012',
  donateUrl: 'https://fundraise.humanityfirst.org/give/59013/', served: 5645420,
};

export const photo = {
  pumpKids: '1601662583487-20630f298aed', pumpMother: '1777804309137-b3c36e5d2487', pumpField: '1751609492149-e93de149a832', waterWalk: '1543181077-099f32f30a1c',
  pantry: '1628717341663-0007b0ee2597', volunteers: '1732194438313-40cb4261f49b', packing: '1593113616828-6f22bca04804', boxes: '1593113646773-028c64a8f1b8',
  floodKids: '1617494532674-67d22df2addb', floodStreet: '1661868673189-863ca3d4b438', rubble: '1650638727175-347f9f3a83c8', rubble2: '1677233861362-c3aa97f11638',
  doctor: '1585842378054-ee2e52f94ba2', dentist: '1758205307836-0829c799890b', clinic: '1698795635777-09ddc4efbecd', eye: '1770221797840-8f5a095ad7ae',
  classroom: '1632215861513-130b66fe97f4', girlsBooks: '1666281269793-da06484657e8', teacher: '1744809482817-9a9d4fc280af', writing: '1744809495173-217ca4faa8bc',
  smile: '1543689604-6fe8dbcd1f59', window: '1521493959102-bdd6677fdd81', crowd: '1509099863731-ef4bff19e808',
};

export const slides = [
  { photo: 'pumpKids', alt: 'Children filling buckets at a water tap', tab: 'Water', title: 'Clean water, close to home', text: '2,640,500 people now have clean drinking water through Water for Life.', link: 'water-for-life' },
  { photo: 'classroom', alt: 'A teacher reading to a full classroom', tab: 'Education', title: 'A classroom changes what comes next', text: '66,585 children educated in schools we support.', link: 'knowledge-for-life' },
  { photo: 'floodKids', alt: 'Children wading through a flooded street', tab: 'Relief', title: 'When the water rises, we show up', text: '88 disaster responses, reaching more than 1,135,000 people.', link: 'disaster-relief' },
  { photo: 'volunteers', alt: 'Volunteers sorting donated food', tab: 'Food', title: 'No family should go without a meal', text: '1,333,000 people served through food pantries and distribution centers.', link: 'food-security' },
  { photo: 'doctor', alt: 'A doctor talking with a patient', tab: 'Health', title: 'Care for people who have gone without', text: '326,500 patients seen in our clinics and on 75 medical missions.', link: 'global-health' },
];

export const programs = [
  { id: 'water-for-life', photo: 'pumpMother', wide: 'pumpField', alt: 'A mother and child collecting water from a hand pump', name: 'Water for Life', short: 'New wells and repaired hand pumps.',
    lead: 'When clean water is close, families are spared the long walk for it.',
    body: ['We refurbish nearly a hundred hand pumps a year and install new ones where they are needed, giving whole communities a dependable source of clean drinking water.', 'So far that adds up to 1,740 installations in 5 countries.'],
    stats: [[2640500, '', 'people given clean drinking water'], [1740, '', 'installations'], [5, '', 'countries']],
    gives: [['$10 a month', 'supports a water source'], ['$200 a month, or $2,400', 'refurbishes a hand pump']] },
  { id: 'food-security', photo: 'pantry', wide: 'packing', alt: 'Volunteers packing grocery bags at an outdoor pantry', name: 'Food Security', short: 'Pantries feeding families across the U.S.',
    lead: 'Groceries for families here at home, handed over by neighbors.',
    body: ['Nearly 1,000 volunteers each year help run our food pantries and distribution centers.', 'In 2024 our Dallas Fort Worth site alone provided 240,000 meals.'],
    stats: [[1333000, '', 'people served'], [9, '', 'U.S. pantries or distribution centers'], [240000, '', 'meals in Dallas Fort Worth in 2024']],
    gives: [['$10 a month', 'helps fund a week of food distribution'], ['$40 a month', 'provides a family’s food for a month']] },
  { id: 'disaster-relief', photo: 'floodStreet', wide: 'floodKids', alt: 'People crossing a flooded street', name: 'Disaster Relief', short: 'On the ground after floods, quakes and conflict.',
    lead: 'Emergencies don’t wait, so our volunteers are already in place.',
    body: ['A robust network of volunteers lets us respond quickly, wherever a disaster strikes.', 'For families fleeing the war in Ukraine, that meant 100,000 meals, more than 30,000 hygiene kits and 880 SIM cards to stay in touch with home.'],
    stats: [[1135000, '+', 'people served'], [88, '', 'disaster responses'], [100000, '', 'meals for people fleeing Ukraine']],
    gives: [['$50 a month', 'supplies bottled water in a disaster']] },
  { id: 'global-health', photo: 'dentist', wide: 'clinic', alt: 'A dentist treating a boy', name: 'Global Health', short: 'Clinics and medical missions.',
    lead: 'Doctors, dentists and nurses giving their time where care is out of reach.',
    body: ['Doctors 4 Humanity, our network of medical volunteers, staffs missions abroad and free clinics at home.', 'In April 2026 a pop-up clinic in Chantilly, Virginia gave 321 patients no-cost medical, dental and vision care.'],
    stats: [[326500, '', 'patients seen'], [75, '', 'medical missions'], [3, '', 'hospitals and clinics']],
    gives: [['Any amount', 'supports missions and clinics']] },
  { id: 'knowledge-for-life', photo: 'girlsBooks', wide: 'classroom', alt: 'Schoolgirls holding their textbooks', name: 'Knowledge for Life', short: 'Schools for children, job skills for youth.',
    lead: 'School for children, and a trade for young people ready to work.',
    body: ['Our primary and secondary schools educate thousands of children.', 'Skill centers give young people the vocational training to earn a living and support their families.'],
    stats: [[66585, '', 'children educated'], [15575, '', 'vocational skills gained'], [32, '', 'schools and skill centers']],
    gives: [['$25 a month, or $300', 'sponsors a young person’s vocational training']] },
  { id: 'gift-of-sight', photo: 'eye', wide: 'eye', alt: 'An optometrist examining a patient’s eyes', name: 'Gift of Sight', short: 'Free cataract surgery by local doctors.',
    lead: 'A short operation can give someone their sight back.',
    body: ['Cataracts cloud the eye until a person can no longer work, read or recognize a face.', 'We fund free surgery performed by local doctors, so the skills and the care stay in the community.'],
    stats: [[19000, '', 'patients seen'], [5680, '', 'cataract surgeries'], [4, '', 'countries']],
    gives: [['$150, or $12.50 a month', 'pays for one cataract surgery']] },
  { id: 'orphan-care', photo: 'writing', wide: 'teacher', alt: 'A pupil writing in an exercise book', name: 'Orphan Care', short: 'Education and support after loss.',
    lead: 'Children who have lost their parents need support that lasts.',
    body: ['After the Haiti earthquake we supported 700 orphans across five orphanages.', 'Monthly gifts go towards the education of children growing up without parents.'],
    stats: [[700, '', 'orphans supported in Haiti'], [5, '', 'orphanages in Haiti']],
    gives: [['$30 a month', 'goes towards an orphan’s education']] },
];

export const gifts = {
  monthly: [[10, 'helps fund a week of food distribution'], [25, 'sponsors a youth’s vocational training each year'], [40, 'provides a family’s food for a month'], [200, 'refurbishes a hand pump each year']],
  once: [[40, 'provides a family’s food for a month'], [150, 'pays for one cataract surgery'], [300, 'sponsors vocational training'], [2400, 'refurbishes a hand pump']],
};

export const stories = [
  { tag: 'Health', photo: 'clinic', when: 'April 2026', title: 'A free clinic for 321 patients in Virginia', text: 'With Remote Area Medical we hosted a weekend of no-cost medical, dental and vision care in Chantilly, valued by RAM at about $167,000. More than 1,500 people came to the resource fair.', to: 'global-health' },
  { tag: 'Relief', photo: 'rubble2', when: 'July 2026', title: 'Assessing needs after the Venezuela earthquake', text: 'Our team carried out a rapid needs assessment following the earthquake.', to: 'disaster-relief' },
  { tag: 'Food', photo: 'boxes', when: '2024', title: '240,000 meals from one Texas site', text: 'About 1,300 volunteers helped our Dallas Fort Worth site feed families through the year.', to: 'food-security' },
  { tag: 'Relief', photo: 'packing', when: 'Ukraine', title: 'Meals, hygiene kits and a way to call home', text: 'People fleeing the war received 100,000 meals, more than 30,000 hygiene kits and 880 SIM cards.', to: 'disaster-relief' },
  { tag: 'Water', photo: 'waterWalk', when: 'Every year', title: 'Nearly a hundred pumps brought back to life', text: 'Repairing a broken hand pump returns clean water to a whole community.', to: 'water-for-life' },
  { tag: 'Relief', photo: 'rubble', when: 'Haiti', title: 'Standing by 700 children after the earthquake', text: 'We supported orphans across five orphanages in the response to the Haiti earthquake.', to: 'orphan-care' },
];

export const event = { month: 'Jan', days: '3–9', year: '2027', start: '2027-01-03', end: '2027-01-10', title: 'Gift of Health Mission to Mexico', place: 'San Cristóbal de las Casas, Mexico',
  text: 'Organized with student groups at the University of Minnesota and the University of Michigan. The cost is $1,500 before airfare, and medical professionals are needed.' };

export const values = [['Impartiality', 'We serve everyone, regardless of background or affiliation.'], ['Efficiency', 'Approximately 90% of donations go directly toward projects.'], ['Collaboration', 'We work with volunteers, local doctors and partner organizations.'], ['Empowerment', 'We help communities move toward self-sufficiency.']];

export const faq = [
  ['How much of my donation reaches the projects?', 'Approximately 90% of donations go directly toward projects that serve the vulnerable. The rest covers necessary administrative costs.'],
  ['Is my donation tax-deductible?', 'Humanity First USA is a registered 501(c)(3) nonprofit, EIN 20-0464012, so gifts are generally tax-deductible in the U.S. as the law allows. Your tax adviser can confirm your situation.'],
  ['Who do you help?', 'Anyone in need. Impartiality is one of our core values, and we serve people regardless of background or affiliation.'],
  ['Can I give by check or phone?', 'Yes. Make checks out to “Humanity First USA” and mail them to 4221 Walney Rd, Suite #202, Chantilly, VA 20151, or call 877-994-3872.'],
  ['Do I need medical training to volunteer?', 'No. Pantries, tutoring, fundraising and disaster response all need people. Roles outside disaster response ask for at least three months.'],
];

// Map pins. at: [latitude, longitude], side: where the label sits
export const places = [
  { name: 'Virginia', at: [38.9, -77], side: 'right', photo: 'dentist', big: '321 patients', text: 'came to our free weekend clinic in Chantilly in April 2026.', to: 'global-health' },
  { name: 'Texas', at: [32.8, -97], side: 'left', photo: 'boxes', big: '240,000 meals', text: 'went out from our Dallas Fort Worth food site in 2024.', to: 'food-security' },
  { name: 'Mexico', at: [16.7, -92.6], side: 'left', photo: 'doctor', big: 'January 3–9, 2027', text: 'Gift of Health medical mission in San Cristóbal de las Casas.', to: 'global-health' },
  { name: 'Haiti', at: [18.9, -72.3], side: 'right', photo: 'rubble', big: '700 orphans', text: 'supported across five orphanages after the earthquake.', to: 'orphan-care' },
  { name: 'Venezuela', at: [8, -66], side: 'right', photo: 'rubble2', big: 'July 2026', text: 'Our team assessed what people needed after the earthquake.', to: 'disaster-relief' },
  { name: 'Bosnia', at: [44, 18], side: 'left', photo: 'pantry', big: 'Since 1995', text: 'Humanity First International began here, helping people caught in the war.', to: 'disaster-relief' },
  { name: 'Ukraine', at: [49, 32], side: 'top', photo: 'packing', big: '100,000 meals', text: 'and more than 30,000 hygiene kits for people fleeing the war.', to: 'disaster-relief' },
];

export const timeline = [
  { year: '1995', photo: 'boxes', title: 'It starts with Bosnia', text: 'Humanity First International is founded to help people caught in the war.' },
  { year: '2004', photo: 'pumpKids', title: 'Humanity First USA begins', text: 'We are established as a 501(c)(3) nonprofit in the United States.' },
  { year: '2010', photo: 'rubble', title: 'The Haiti earthquake', text: 'We support 700 orphans across five orphanages.' },
  { year: '2022', photo: 'packing', title: 'War in Ukraine', text: 'People fleeing the war receive 100,000 meals, more than 30,000 hygiene kits and 880 SIM cards.' },
  { year: '2024', photo: 'pantry', title: '240,000 meals in Texas', text: 'About 1,300 volunteers keep our Dallas Fort Worth site running through the year.' },
  { year: '2026', photo: 'doctor', title: 'A free clinic in Virginia', text: '321 patients receive no-cost medical, dental and vision care over one weekend.' },
];
