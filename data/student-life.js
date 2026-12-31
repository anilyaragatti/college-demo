 const image = require('./page-images');

module.exports = {
  title: 'Student Life',
  kicker: 'Campus & community',
  introduction: 'Participation, service, sports and cultural life at Shri Basaveshwar College.',
  image: image('campus-life', 'campus-illustration.svg'),
  imageAlt: 'Students participating in campus life',
  sampleNote: 'Activities and event schedules below are samples pending management confirmation.',
  activitiesTitle: 'Clubs & initiatives',
  activities: [
    { name: 'NSS & Civic Outreach', image: image('gallery-poster', 'campus-illustration.svg'), text: 'Community service, awareness drives and campus cleanliness programmes (sample).' },
    { name: 'Sports & Athletics', image: image('gallery-sports', 'sports-placeholder.svg'), text: 'Inter-collegiate preparation and daily physical activity on the trust grounds (sample).' },
    { name: 'Cultural & Literary Forum', image: image('gallery-cultural', 'campus-illustration.svg'), text: 'Debates, Kannada and English reading circles, and annual cultural events (sample).' }
  ],
  eventsTitle: 'Annual highlights',
  events: [
    { period: 'June – July', title: 'Orientation & Induction', text: 'Introduction to degree programmes, library rules and student support (sample).' },
    { period: 'September – November', title: 'Service & Review Term', text: 'NSS camps, department seminars and mid-semester reviews (sample).' },
    { period: 'January – March', title: 'Sports & Annual Day', text: 'Athletics meets, exhibitions and student recognition (sample).' }
  ],
  galleryTitle: 'Moments from campus',
  photos: [
    { image: image('gallery-orientation', 'campus-illustration.svg'), alt: 'Student orientation placeholder', caption: 'Orientation session (sample)' },
    { image: image('gallery-sports', 'sports-placeholder.svg'), alt: 'Sports grounds placeholder', caption: 'Sports grounds (sample)' },
    { image: image('gallery-nss', 'campus-illustration.svg'), alt: 'NSS activity placeholder', caption: 'NSS outreach (sample)' }
  ]
};
