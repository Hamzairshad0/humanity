// All text for the site. Edit here, then run `npm run build`.
// Rule from the client's brief: no invented numbers, testimonials, projects or tax status.
// tbc('...') marks something Humanity Accord still has to supply; it shows as a small tag on the page.
export const tbc = (t) => `<span class="tbc">${t}</span>`;

export const site = 'https://humanityaccord.org';
export const preview = true; // shows the preview strip, keeps search engines out, and keeps forms and donations switched off

export const org = {
  name: 'Humanity Accord', tagline: 'United by Compassion',
  logo: '', // path of the approved globe-and-hands logo, e.g. '/img/logo.svg'. While empty, the name is set in plain text
  email: '', address: '', social: [], // social: [['Facebook', 'https://…']]
  mission: 'We work alongside communities to widen access to education, food and health care, ease poverty, and bring relief when crisis strikes.',
  vision: 'A world where every person can live in safety, health and dignity, wherever they were born.',
  intro: 'Humanity Accord is a nonprofit humanitarian organization based in Virginia. We are building something meant to last: careful programs, honest reporting and long friendships with the communities we serve.',
};

// Temporary Unsplash photos. To use a real one, put it in src/img/ and write its path, e.g. '/img/school.jpg'
export const photoNote = 'Photos are temporary stock images and do not show Humanity Accord’s work or the people it serves.'; // empty this once real photos are in
export const photo = {
  hero: '1521493959102-bdd6677fdd81', reading: '1632215861513-130b66fe97f4', lesson: '1744809482817-9a9d4fc280af', writing: '1744809495173-217ca4faa8bc', books: '1666281269793-da06484657e8',
  pantry: '1628717341663-0007b0ee2597', volunteers: '1732194438313-40cb4261f49b', packing: '1593113616828-6f22bca04804', boxes: '1593113646773-028c64a8f1b8',
  doctor: '1585842378054-ee2e52f94ba2', dentist: '1758205307836-0829c799890b', eye: '1770221797840-8f5a095ad7ae',
  pump: '1751609492149-e93de149a832', mother: '1777804309137-b3c36e5d2487', walk: '1543181077-099f32f30a1c',
  flood: '1661868673189-863ca3d4b438', rubble: '1677233861362-c3aa97f11638', laugh: '1509099863731-ef4bff19e808', smile: '1543689604-6fe8dbcd1f59',
};

export const programs = [
  { id: 'education', icon: 'book', name: 'Education', photo: 'reading', wide: 'books', alt: 'A teacher reading to a full classroom', short: 'Helping children start school, stay in school and keep learning.',
    lead: 'A child who can read can choose what comes next.',
    body: ['Fees, books, distance and hunger all keep children out of class. We want to remove the barrier that matters most in each place, instead of assuming it is the same everywhere.', 'Support is planned with schools, families and local teachers, so it fits the community and can carry on.'],
    focus: [['School access', 'Fees, uniforms and supplies for families who can’t cover them.'], ['Better classrooms', 'Books, furniture and learning materials teachers ask for.'], ['Skills for work', 'Practical training for young people ready to earn a living.']], measure: 'Children enrolled, and still attending a year later' },
  { id: 'nutrition', icon: 'bowl', name: 'Nutrition & Food Security', photo: 'pantry', wide: 'packing', alt: 'Volunteers packing grocery bags', short: 'Food for families today, and steadier meals in the months ahead.',
    lead: 'Hunger makes everything else harder, from learning to healing.',
    body: ['Some families need groceries this week. Others need the means to put food on the table all year. We plan for both.', 'Where we can, food is bought locally, so help also supports nearby farmers and shops.'],
    focus: [['Family food support', 'Staple groceries for households in hardship.'], ['Meals for children', 'Food at school, where hunger most affects learning.'], ['Clean water', 'Safe water close to home, because nutrition depends on it.']], measure: 'Households supported, and for how many months' },
  { id: 'healthcare', icon: 'cross', name: 'Healthcare', photo: 'doctor', wide: 'dentist', alt: 'A doctor talking with a patient', short: 'Bringing basic care within reach of people who go without it.',
    lead: 'Distance and cost should not decide who gets care.',
    body: ['We want to work with licensed professionals and existing clinics, adding to local care instead of replacing it.', 'Doctors, nurses and pharmacists can offer their skills through our professional volunteer program.'],
    focus: [['Basic care', 'Check-ups, screening and referral with qualified local partners.'], ['Mothers and children', 'Support before, during and after birth.'], ['Health knowledge', 'Clear, practical information in the languages people speak.']], measure: 'Patients seen, and referrals completed' },
  { id: 'poverty-relief', icon: 'home', name: 'Poverty Relief', photo: 'mother', wide: 'pump', alt: 'A mother and child collecting water at a hand pump', short: 'Practical help that eases hardship and opens a way out of it.',
    lead: 'People know what they need. We start by asking.',
    body: ['Hardship looks different in every household: rent, medicine, a broken tool, a lost job. Help should be just as specific.', 'Our aim is support that restores choice, so families can plan further than the next day.'],
    focus: [['Essential support', 'Help with urgent household needs.'], ['Earning a living', 'Tools, training and small starts for people ready to work.'], ['Widows and orphans', 'Steady support for families who have lost a parent.']], measure: 'Families supported, and what changed for them' },
  { id: 'humanitarian-relief', icon: 'tent', name: 'Humanitarian Relief', photo: 'flood', wide: 'rubble', alt: 'People crossing a flooded street', short: 'Food, water and shelter when disaster or conflict strikes.',
    lead: 'In a crisis, the first days matter, and so do the months after.',
    body: ['Floods, earthquakes and conflict can take everything in a day. We want to deliver essentials through trusted partners already on the ground.', 'We will only appeal for funds when we have a safe, lawful way to deliver the help.'],
    focus: [['Essentials first', 'Food, safe water, hygiene supplies and shelter.'], ['Trusted partners', 'Working with groups who know the area and its people.'], ['Recovery', 'Staying to help families repair, replant and return.']], measure: 'People reached, with delivery records' },
];

// status: 'planned' hides goals, progress and giving. Change to 'open' once the campaign is approved, and fill in the numbers
export const initiatives = [
  { id: '1000-children', status: 'planned', title: '1,000 Children. 1,000 Futures.', photo: 'writing', alt: 'A pupil writing in an exercise book', program: 'education',
    text: 'A proposed education campaign to help 1,000 children begin or return to school, and stay there. We are still planning it, so it isn’t raising money yet.',
    facts: [['Location', tbc('To be confirmed')], ['Who it’s for', 'Children out of school or at risk of leaving'], ['Goal', '1,000 children supported in education'], ['Funding needed', tbc('Budget to be approved')]] },
];

export const updates = [
  { kind: 'Beneficiary stories', photo: 'laugh', title: 'People, in their own words', text: 'Told with consent, and with names changed when someone asks.' },
  { kind: 'Field reports', photo: 'pump', title: 'What our teams see', text: 'What was delivered, what it cost and what we would do differently.' },
  { kind: 'Project updates', photo: 'lesson', title: 'Progress on each initiative', text: 'Regular notes from start to finish, including delays.' },
  { kind: 'Photos and video', photo: 'volunteers', title: 'The work, up close', text: 'Only images we have permission to share.' },
  { kind: 'News', photo: 'boxes', title: 'Announcements', text: 'New partners, appointments, events and milestones.' },
];

export const values = [['Dignity', 'People are partners in their own future. We speak about them the way we would want to be spoken about.'], ['Compassion', 'Need comes first. We don’t ask about faith, background or politics before helping.'], ['Integrity', 'We say what we know, admit what we don’t, and keep our promises small enough to keep.'], ['Openness', 'Donors, partners and communities can see what we planned, what we spent and what happened.']];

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
  ['Can I choose where my gift goes?', 'Yes. You can support one program, or give to the general fund and let us use it where it is needed most.'],
  ['How do I stop a monthly gift?', 'You will be able to change or cancel it yourself, at any time, through a link in every receipt.'],
  ['Is my card information safe?', 'Payments will be handled by Stripe on its own secure checkout. Card numbers never reach this website.'],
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
