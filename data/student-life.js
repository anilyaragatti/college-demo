const image = require('./page-images');

module.exports = {
  title: 'Student Life',
  kicker: 'Beyond the classroom',
  introduction: 'Explore service, sports and cultural activities at the college.',
  image: image('student-life-hero', 'campus-illustration.svg'),
  imageAlt: 'Student group illustration placeholder',
  activitiesTitle: 'Student activities',
  sampleNote: 'Activity descriptions and event dates are samples for management review.',
  activities: [
    { name: 'NSS', text: 'The National Service Scheme provides opportunities to participate in community service and campus activities.' },
    { name: 'Sports', text: 'Students can take part in physical activity and team sports through college programmes.' },
    { name: 'Cultural Activities', text: 'Cultural activities offer space for music, literature, performance and creative expression.' }
  ],
  eventsTitle: 'Sample events',
  events: [
    { date: '2027-07-15', displayDate: '15 July 2027', name: 'Student orientation', detail: 'Introduction to college activities and student services.' },
    { date: '2027-08-12', displayDate: '12 August 2027', name: 'NSS service activity', detail: 'A proposed community service activity.' },
    { date: '2027-09-18', displayDate: '18 September 2027', name: 'Sports meet', detail: 'A proposed campus sports programme.' },
    { date: '2027-10-09', displayDate: '9 October 2027', name: 'Cultural programme', detail: 'A proposed programme of student performances.' }
  ],
  photosTitle: 'Student life gallery',
  photos: [
    { caption: 'NSS activities', image: image('nss-activity', 'campus-illustration.svg'), alt: 'NSS activity illustration placeholder' },
    { caption: 'Sports', image: image('student-sports', 'sports-placeholder.svg'), alt: 'Sports image placeholder' },
    { caption: 'Cultural activities', image: image('cultural-activity', 'campus-illustration.svg'), alt: 'Cultural activity illustration placeholder' }
  ],
  galleryLink: 'View gallery'
};
