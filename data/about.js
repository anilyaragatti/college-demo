const image = require('./page-images');

module.exports = {
  title: 'About Us',
  kicker: 'Our story',
  introduction: 'The story of Shri Basaveshwar Shikshan Samsthe, Kalloli.',
  image: image('about-campus', 'hero-illustration.svg'),
  imageAlt: 'Campus illustration or photograph',
  timelineTitle: 'From primary school to graduation',
  timeline: [
    { period: '1988', title: 'A small beginning', text: 'The trust was founded as a small primary school in Kalloli.' },
    { period: 'Today', title: 'Education through graduation', text: 'The trust now offers education up to graduation across its institutions.' }
  ],
  leadershipTitle: 'Messages from leadership',
  messageNote: 'The following summaries are draft themes for management review.',
  leaders: [
    { role: 'Founder Chairman', name: 'Irappa Ramappa Belakud', message: 'The founding vision centres on making education accessible and building a strong foundation of learning in Kalloli.' },
    { role: 'Chairman', name: 'Ramesh Irappa Belakud', message: 'The leadership message emphasises continuing the trust’s educational work and nurturing responsible learners.' }
  ],
  secretaryRole: 'Secretary',
  committeeTitle: 'Managing committee',
  committeeText: 'The secretary and managing committee support the trust’s administration and educational direction.',
  valuesTitle: 'Our values',
  values: ['Discipline', 'Integrity', 'Patriotism', 'Social responsibility'],
  valuesIntro: 'The values that guide our educational community.'
};
