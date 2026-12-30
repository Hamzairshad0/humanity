// All text for the site. Edit here, then run `npm run build`.
// Rule from the client's brief: no invented numbers, testimonials, projects or tax status.
// tbc('...') marks something Humanity Accord still has to supply. It shows as quiet grey text; search for tbc( to find them all.
export const tbc = (t) => `<span class="tbc">${t}</span>`;

export const site = 'https://humanityaccord.org';
export const preview = true; // keeps search engines out. Forms and donations stay switched off until they are connected

export const org = {
  name: 'Humanity Accord', tagline: 'United by Compassion',
  logo: '', // path of the approved globe-and-hands logo, e.g. '/img/logo.svg'. While empty, the name is set in plain text
  email: 'info@example.com', address: '123 Example Street, Richmond, VA 00000', // PLACEHOLDERS: replace with the real ones before launch
  social: [], // social: [['Facebook', 'https://…']]
  mission: 'We work alongside communities to widen access to education, food and health care, ease poverty, and bring relief when crisis strikes.',
  vision: 'A world where every person can live in safety, health and dignity, wherever they were born.',
  intro: 'Humanity Accord is a nonprofit humanitarian organization based in Virginia. Our programs run from schooling to emergency relief, and we plan to stay with each community long enough to see things change.',
};

// Temporary Unsplash photos. To use a real one, put it in src/img/ and write its path, e.g. '/img/school.jpg'
export const photoNote = ''; // optional line about the photos, shown in the footer
export const photo = {
  hero: '1521493959102-bdd6677fdd81', reading: '1632215861513-130b66fe97f4', lesson: '1744809482817-9a9d4fc280af', writing: '1744809495173-217ca4faa8bc', books: '1666281269793-da06484657e8',
  pantry: '1628717341663-0007b0ee2597', volunteers: '1732194438313-40cb4261f49b', packing: '1593113616828-6f22bca04804', boxes: '1593113646773-028c64a8f1b8',
  doctor: '1585842378054-ee2e52f94ba2', dentist: '1758205307836-0829c799890b', eye: '1770221797840-8f5a095ad7ae',
  pump: '1751609492149-e93de149a832', mother: '1777804309137-b3c36e5d2487', walk: '1543181077-099f32f30a1c',
  flood: '1661868673189-863ca3d4b438', rubble: '1677233861362-c3aa97f11638', laugh: '1509099863731-ef4bff19e808', smile: '1543689604-6fe8dbcd1f59',
  meeting: '1779357807569-18d3df9df645', clipboard: '1758599668125-e154250f24bd', carry: '1617817546276-80b86dd60151', pupils: '1791883143730-659fa9d4065b',
};

// Home slider. The first headline and message come from the client's brief; the others follow the five programs
export const slides = [
  { photo: 'laugh', alt: 'A girl laughing with her neighbors', title: 'Compassion knows no borders', text: 'Together, we can create opportunities, restore dignity, and bring hope to people who need it most.' },
  { photo: 'reading', alt: 'A teacher reading to a full classroom', program: 'education', title: 'Every child belongs in school', text: 'Fees, books, distance and hunger keep children out of class. We want to clear the way back in.' },
  { photo: 'volunteers', alt: 'Volunteers sorting donated food', program: 'nutrition', title: 'No one should go hungry', text: 'Groceries for families this week, and steadier meals in the months ahead.' },
  { photo: 'doctor', alt: 'A doctor talking with a patient', program: 'healthcare', title: 'Good care, close to home', text: 'Check-ups, maternal care and health information, with local clinics.' },
  { photo: 'pump', alt: 'Children and a woman at a village hand pump', program: 'poverty-relief', title: 'A fair chance for every family', text: 'Help with urgent needs, then the tools and training to plan further than tomorrow.' },
  { photo: 'rubble', alt: 'People among buildings destroyed by an earthquake', program: 'humanitarian-relief', title: 'There when disaster strikes', text: 'Food, water and shelter in the first days, and help to rebuild.' },
];

// stat: the same figure, shortened for the numbers band on the home page
// need: a sourced world figure (sentence, source, link). These describe the problem, never Humanity Accord's own results
export const programs = [
  { id: 'education', stat: ['273 million', 'children and young people are out of school'], need: ["273 million children and young people are out of school.","UNESCO, 2026","https://news.un.org/en/story/2026/03/1167200"], icon: 'book', name: 'Education', photo: 'reading', wide: 'books', alt: 'A teacher reading to a full classroom', short: 'Helping children start school, stay in school and keep learning.',
    lead: 'Help with fees, books, classrooms and training.',
    body: ['Fees, books, distance and hunger all keep children out of class. We start by asking families and teachers which of these matters most where they live, and work on that first.', 'Support is planned with schools, families and local teachers, so it fits the community and can carry on.'],
    focus: [['School access', 'Fees, uniforms and supplies for families who can’t cover them.'], ['Better classrooms', 'Books, furniture and learning materials teachers ask for.'], ['Skills for work', 'Practical training for young people ready to earn a living.']], measure: 'Children enrolled, and still attending a year later' },
  { id: 'nutrition', stat: ['645 million', 'people went hungry in 2025, by UN estimate'], need: ["About 645 million people went hungry in 2025.","FAO and UN partners, 2026","https://www.fao.org/newsroom/detail/un-report--global-hunger-levels-ease-for-third-consecutive-year-as-regional-disparities-persist/en"], icon: 'bowl', name: 'Nutrition & Food Security', photo: 'pantry', wide: 'packing', alt: 'Volunteers packing grocery bags', short: 'Food for families today, and steadier meals in the months ahead.',
    lead: 'Groceries, school meals and clean water.',
    body: ['Some families need groceries this week. Others need the means to put food on the table all year. We plan for both.', 'Where we can, food is bought locally, so help also supports nearby farmers and shops.'],
    focus: [['Family food support', 'Staple groceries for households in hardship.'], ['Meals for children', 'Food at school, where hunger most affects learning.'], ['Clean water', 'Safe water close to home, because nutrition depends on it.']], measure: 'Households supported, and for how many months' },
  { id: 'healthcare', stat: ['4.6 billion', 'people can’t get the essential health services they need'], need: ["4.6 billion people can’t get the essential health services they need.","WHO and World Bank, 2025","https://www.who.int/news/item/06-12-2025-most-countries-make-progress-towards-universal-health-coverage-but-major-challenges-remain-who-world-bank-report-finds"], icon: 'cross', name: 'Healthcare', photo: 'eye', wide: 'dentist', alt: 'A woman having her eyes tested', short: 'Bringing basic care within reach of people who go without it.',
    lead: 'Check-ups, maternal care and health information, with local clinics.',
    body: ['We want to work with licensed professionals and existing clinics, so that patients still have somewhere to go after we leave.', 'Doctors, nurses and pharmacists can offer their skills through our professional volunteer program.'],
    focus: [['Basic care', 'Check-ups, screening and referral with qualified local partners.'], ['Mothers and children', 'Support before, during and after birth.'], ['Health knowledge', 'Clear, practical information in the languages people speak.']], measure: 'Patients seen, and referrals completed' },
  { id: 'poverty-relief', stat: ['811 million', 'people live on less than $3 a day, by World Bank estimate'], need: ["About 811 million people live on less than $3 a day.","World Bank, 2026","https://www.worldbank.org/en/news/press-release/2026/10/26/more-and-better-jobs-key-to-putting-poverty-reduction-back-on-track"], icon: 'home', name: 'Poverty Relief', photo: 'mother', wide: 'pump', alt: 'A mother and child collecting water at a hand pump', short: 'Practical help that eases hardship and opens a way out of it.',
    lead: 'Help with urgent needs, tools, training and steady support.',
    body: ['Hardship looks different in every household: rent, medicine, a broken tool, a lost job. Help should be just as specific.', 'Our aim is support that restores choice, so families can plan further than the next day.'],
    focus: [['Essential support', 'Help with urgent household needs.'], ['Earning a living', 'Tools, training and small starts for people ready to work.'], ['Widows and orphans', 'Steady support for families who have lost a parent.']], measure: 'Families supported, and what changed for them' },
  { id: 'humanitarian-relief', stat: ['234 million', 'people need emergency aid'], need: ["234 million people need emergency aid.","UN figures for 2027, via the International Rescue Committee","https://www.rescue.org/press-release/new-un-figures-show-234-million-need-humanitarian-aid-irc-warns-must-not-become-new"], icon: 'tent', name: 'Humanitarian Relief', photo: 'flood', wide: 'rubble', alt: 'People crossing a flooded street', short: 'Food, water and shelter when disaster or conflict strikes.',
    lead: 'Food, water and shelter in the first days, and help to rebuild.',
    body: ['Floods, earthquakes and conflict can take everything in a day. We want to deliver essentials through trusted partners already on the ground.', 'We will only appeal for funds when we have a safe, lawful way to deliver the help.'],
    focus: [['Essentials first', 'Food, safe water, hygiene supplies and shelter.'], ['Trusted partners', 'Working with groups who know the area and its people.'], ['Recovery', 'Staying to help families repair, replant and return.']], measure: 'People reached, with delivery records' },
];

// status: 'planned' hides goals, progress and giving. Change to 'open' once the campaign is approved, and fill in the numbers
export const initiatives = [
  { id: '1000-children', status: 'planned', title: '1,000 Children. 1,000 Futures.', photo: 'writing', alt: 'A pupil writing in an exercise book', program: 'education',
    text: 'A proposed education campaign to help 1,000 children begin or return to school, and stay there. We are still planning it, so it isn’t raising money yet.',
    facts: [['Location', tbc('To be confirmed')], ['Who it’s for', 'Children out of school or at risk of leaving'], ['Goal', '1,000 children supported in education'], ['Funding needed', tbc('Budget to be approved')]] },
];

// Home page: how a project runs. These describe what Humanity Accord plans to do, so keep them true
export const projectSteps = [
  { photo: 'meeting', alt: 'Women sitting together at a village gathering', title: 'We ask first', text: 'Families, teachers and local leaders tell us what’s needed and what’s already there.' },
  { photo: 'clipboard', alt: 'A person filling in a form on a clipboard', title: 'We plan it and price it', text: 'Each project gets a place, a goal and a budget, and we publish them before asking for money.' },
  { photo: 'carry', alt: 'Two men carrying a box of supplies', title: 'We deliver with local partners', text: 'Gifts for a named project are tracked and used for that project. Where we can, we buy locally.' },
  { photo: 'pupils', alt: 'Two pupils reading their textbooks', title: 'We report back', text: 'You’ll be able to read what was done, what was spent and what we’d do differently.' },
];

// Story types: each has a card on Home and Stories, and its own page at /stories/<id>. Nothing real is published yet
export const updates = [
  { id: 'beneficiary-stories', kind: 'Beneficiary stories', photo: 'smile', wide: 'laugh', alt: 'Children smiling at the camera', title: 'People’s own accounts', text: 'Told with consent, and with names changed when someone asks.',
    body: 'Stories from the people our projects are for: what life was like before, what changed, and what is still hard.',
    points: ['The person’s own words, with no made-up quotes', 'Names changed whenever someone asks', 'A parent or guardian’s agreement for every child'], first: 'The first stories will appear here once our first projects report back.', next: ['/programs', 'See our programs'] },
  { id: 'field-reports', kind: 'Field reports', photo: 'pump', wide: 'mother', alt: 'Children and a woman at a village hand pump', title: 'What our teams see', text: 'What was delivered, what it cost and what we would do differently.',
    body: 'Short reports from the places where we work, so you can see how a project went and not only how it was planned.',
    points: ['What was delivered, and how many people it reached', 'What it cost', 'What went wrong, and what we’d do differently'], first: 'The first report will appear here once our first project is under way.', next: ['/programs', 'See our programs'] },
  { id: 'project-updates', kind: 'Project updates', photo: 'lesson', wide: 'writing', alt: 'A teacher speaking to his class', title: 'Progress on each initiative', text: 'Regular notes from start to finish, including delays.',
    body: 'Notes on each initiative, from the first plan to the final report, so you can follow a project you care about.',
    points: ['What stage the project has reached', 'How much has been raised and spent', 'Any delays, and the reasons for them'], first: 'Updates will start here when our first initiative opens.', next: ['/initiatives', 'See our initiatives'] },
  { id: 'photos-and-video', kind: 'Photos and video', photo: 'volunteers', wide: 'packing', alt: 'Volunteers sorting donated food', title: 'Pictures from each project', text: 'Only images we have permission to share.',
    body: 'Pictures and short films from our projects, so you can see the work for yourself.',
    points: ['Only images we have permission to share', 'No staged scenes', 'Nothing that could put someone at risk'], first: 'The first pictures will appear here once our first project is under way.', next: ['/get-involved', 'Get involved'] },
  { id: 'news', kind: 'News', photo: 'boxes', wide: 'pantry', alt: 'Volunteers handing out food boxes', title: 'Announcements', text: 'New partners, appointments, events and milestones.',
    body: 'What’s happening at Humanity Accord, from new partners to events you can join.',
    points: ['New partnerships', 'Board and staff appointments', 'Events you can join', 'Milestones in our projects'], first: 'Our first announcement will appear here.', next: ['/get-involved', 'Get involved'] },
];

// [value, meaning, icon]
export const values = [['Dignity', 'We ask people what they need, and we describe them the way they’d describe themselves.', 'people'], ['Compassion', 'We help because someone needs it. Faith, background and politics don’t come into it.', 'heart'], ['Integrity', 'If we get something wrong, we say so and put it right.', 'shield'], ['Openness', 'Our plans, spending and results are published for anyone to read.', 'eye']];

export const board = [['Board Chair'], ['Vice Chair'], ['Secretary'], ['Treasurer']]; // when known: ['Board Chair', 'Full Name', 'Short biography', '/img/name.jpg']

// [document, what it covers, file]. Put PDFs in src/docs/ and write the path, e.g. '/docs/bylaws.pdf'
export const documents = [
  ['Registration', [['Articles of incorporation', 'Our founding registration', ''], ['EIN confirmation', 'Our federal employer identification number', ''], ['IRS tax-exempt determination', 'Published if and when recognition is granted', '']]],
  ['Governance and policies', [['Bylaws', 'How the board is chosen and makes decisions', ''], ['Conflict-of-interest policy', 'How board members declare and step back from conflicts', ''], ['Safeguarding policy', 'How we protect children and vulnerable adults', '']]],
  ['Reports', [['Annual report', 'What we did and what we learned each year', ''], ['Financial summary', 'Income, spending and reserves', ''], ['Project reports', 'Results for each completed initiative', '']]],
];

export const giving = { amounts: [25, 50, 100, 250], start: 50 };

export const faq = [
  ['Is my donation tax-deductible?', 'Not necessarily. Incorporation and an EIN do not by themselves make gifts deductible. We will state our tax status on the Transparency page once it is confirmed.'],
  ['Will I get a receipt?', 'Yes. A receipt will be emailed to you after each gift, including every monthly payment.'],
  ['Can I choose where my gift goes?', 'Yes. You can support one program, or give to the general fund and let us use it where it is needed most.'],
  ['How do I stop a monthly gift?', 'You will be able to change or cancel it yourself, at any time, through a link in every receipt.'],
  ['Is my card information safe?', 'Payments will be handled by Stripe on its own secure checkout. Card numbers never reach this website.'],
];

// Shown on the Donate page
export const otherWays = [
  ['Through your employer', 'Many companies match what their staff give. Ask your HR team, and tell us if they need any paperwork from us.'],
  ['By check', 'Contact us first and we’ll tell you who to make it out to and where to post it.'],
  ['Goods or services', 'Medical supplies, books, transport, storage and printing can all help. Ask before sending anything, so it’s something we can use.'],
  ['With other people', 'Hold a dinner, a walk or a school drive, and we’ll help you set it up.', '/get-involved#fundraise'],
];

export const policies = {
  privacy: { title: 'Privacy Policy', desc: 'What information Humanity Accord collects and how it is used.', parts: [
    ['What we collect', 'We collect what you choose to send us: your name, email, phone number, message, and a CV if you attach one. If you donate, we also receive your donation amount and contact details from our payment provider.'],
    ['How we use it', 'We use it to answer you, arrange volunteering, process and acknowledge gifts, and send news if you asked for it. We do not sell or rent personal information.'],
    ['Payments', 'Card details are entered on Stripe’s checkout and handled by Stripe. We do not see or store full card numbers.'],
    ['Newsletters', 'We only email people who opted in. Every newsletter has an unsubscribe link.'],
    ['Children', 'We share a child’s story or image only with permission from a parent or guardian, and never with details that could put the child at risk.'],
    ['Your choices', 'You can ask to see, correct or delete the information we hold about you by contacting us. Some donation records must be kept by law.']] },
  terms: { title: 'Terms of Use', desc: 'The terms for using the Humanity Accord website.', parts: [
    ['Using this site', 'You are welcome to read, share and link to this site for lawful purposes. Please don’t misuse the forms or try to disrupt the service.'],
    ['Our content', 'The Humanity Accord name, logo, text and images belong to Humanity Accord or are used with permission. Please ask before reusing them.'],
    ['Accuracy', 'We work to keep this site correct and up to date. If you find a mistake, tell us and we will look into it.'],
    ['Links to other sites', 'We link to other organizations for convenience. We are not responsible for what they publish.'],
    ['Governing law', 'These terms are governed by the laws of the Commonwealth of Virginia.']] },
  refunds: { title: 'Donation and Refund Policy', desc: 'How donations to Humanity Accord are used and when they can be refunded.', parts: [
    ['How gifts are used', 'Gifts to a program or initiative are used for that purpose. General fund gifts are used where they are needed most. If a project is fully funded or can’t go ahead, we will use the gift for the closest similar work.'],
    ['Mistakes', 'If you gave the wrong amount or gave twice, contact us within 30 days and we will refund the error to the original payment method.'],
    ['Monthly gifts', 'You can cancel a monthly gift at any time. Cancelling stops future payments and does not refund past ones.'],
    ['Receipts', 'You will receive an email receipt for each gift. It will state our tax status as it stands on that date.']] },
};
