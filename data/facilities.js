const image = require('./page-images');

module.exports = {
  title: 'Our Facilities',
  kicker: 'Learning spaces',
  introduction: 'Explore the facilities of Shri Basaveshwar Shikshan Samsthe, Kalloli.',
  image: image('facilities-campus', 'hero-illustration.svg'),
  imageAlt: 'Campus illustration placeholder',
  sectionTitle: 'Facilities of the trust',
  sectionIntro: 'These facilities belong to the trust. Contact the college for details about access and timings.',
  spaces: [
    { name: 'Library', text: 'A space for reading, reference and independent study.', image: image('library', 'library-placeholder.svg'), alt: 'Library image placeholder' },
    { name: 'Digital Library', text: 'A resource for accessing digital learning material.', image: image('digital-library', 'library-placeholder.svg'), alt: 'Digital library image placeholder' },
    { name: 'Smart Boards', text: 'Classroom tools for presenting learning material.', image: image('smart-boards', 'classroom-placeholder.svg'), alt: 'Smart board image placeholder' },
    { name: 'Computer Lab', text: 'A space for computer based learning and practice.', image: image('computer-lab', 'classroom-placeholder.svg'), alt: 'Computer lab image placeholder' },
    { name: 'Coaching Centre', text: 'A space for additional learning support.', image: image('coaching-centre', 'classroom-placeholder.svg'), alt: 'Coaching centre image placeholder' },
    { name: 'Sports Grounds', text: 'Outdoor space for sports and physical activity.', image: image('sports-grounds', 'sports-placeholder.svg'), alt: 'Sports grounds illustration placeholder' },
    { name: 'Canteen', text: 'A place for refreshments during the college day.', image: image('canteen', 'canteen-placeholder.svg'), alt: 'Canteen image placeholder' }
  ],
  museum: {
    title: 'District Level Mathematics Museum',
    kicker: 'Featured facility',
    text: 'The Mathematics Museum was donated by the 1999 batch alumni.',
    image: image('museum', 'museum-illustration.svg'),
    alt: 'Geometric illustration placeholder for the Mathematics Museum'
  }
};
