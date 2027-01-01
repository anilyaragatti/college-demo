const image = require('./page-images');

module.exports = {
  title: 'About Us',
  kicker: 'Our story',
  introduction: 'The story of Shri Basaveshwar Shikshan Samsthe, Kalloli.',
  image: image('about-campus', 'hero-illustration.svg'),
  imageAlt: 'College campus',
  overviewTitle: 'About the College',
  factLabels: { founded: 'Founded', institutions: 'Institutions', location: 'Location' },
  location: 'Kalloli, Belagavi',
  visitTitle: 'Visit the college',
  callLabel: 'Call us',
  contactLabel: 'Contact details',
  timelineTitle: 'From primary school to graduation',
  timeline: [
    { period: '1988', title: 'A small beginning', text: 'The trust was founded as a small primary school in Kalloli.' },
    { period: 'Today', title: 'Education through graduation', text: 'The trust now offers education up to graduation across its institutions.' }
  ],
  leadershipTitle: 'Messages from leadership',
  messageNote: 'The following summaries are draft themes for management review.',
  photoPlaceholder: '/images/leadership-placeholder.svg',
  photoPendingLabel: 'Photo to be provided',
  leaders: [
    { role: 'Founder Chairman', nameKey: 'founderChairman', photo: image('founder-chairman', 'leadership-placeholder.svg'), message: 'The founding vision centres on making education accessible and building a strong foundation of learning in Kalloli.' },
    { role: 'Chairman', nameKey: 'chairman', photo: image('chairman', 'leadership-placeholder.svg'), message: 'The leadership message emphasises continuing the trust’s educational work and nurturing responsible learners.' },
    { role: 'Secretary', nameKey: 'secretary', photo: image('secretary', 'leadership-placeholder.svg'), message: 'The secretary supports the trust’s administration and educational direction.' }
  ],
  committeeTitle: 'Managing committee',
  committeeText: 'The managing committee supports the trust’s administration and educational direction.',
  valuesTitle: 'Our values',
  values: ['Discipline', 'Integrity', 'Patriotism', 'Social responsibility'],
  valuesIntro: 'The values that guide our educational community.'
};
