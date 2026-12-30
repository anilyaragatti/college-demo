const image = require('./page-images');

module.exports = {
  title: 'Gallery',
  kicker: 'College gallery',
  introduction: 'Explore campus spaces and student activities.',
  image: image('gallery-hero', 'hero-illustration.svg'),
  imageAlt: 'College campus illustration placeholder',
  sectionTitle: 'Photo gallery',
  sampleNote: 'Illustrations are placeholders until approved college photographs are available.',
  filters: [
    { id: 'all', label: 'All' }, { id: 'campus', label: 'Campus' },
    { id: 'events', label: 'Events' }, { id: 'activities', label: 'Activities' }
  ],
  photos: [
    { category: 'campus', caption: 'College campus', image: image('gallery-campus', 'hero-illustration.svg'), alt: 'Campus illustration placeholder' },
    { category: 'campus', caption: 'Library', image: image('gallery-library', 'library-placeholder.svg'), alt: 'Library illustration placeholder' },
    { category: 'campus', caption: 'Mathematics Museum', image: image('gallery-museum', 'museum-illustration.svg'), alt: 'Mathematics Museum illustration placeholder' },
    { category: 'events', caption: 'Student orientation', image: image('gallery-orientation', 'campus-illustration.svg'), alt: 'Orientation illustration placeholder' },
    { category: 'activities', caption: 'Sports grounds', image: image('gallery-sports', 'sports-placeholder.svg'), alt: 'Sports grounds illustration placeholder' },
    { category: 'activities', caption: 'NSS activities', image: image('gallery-nss', 'campus-illustration.svg'), alt: 'NSS activity illustration placeholder' },
    { category: 'events', caption: 'Cultural programme', image: image('gallery-cultural', 'campus-illustration.svg'), alt: 'Cultural programme illustration placeholder' }
  ],
  labels: { filters: 'Filter gallery', open: 'Open image', previous: 'Previous image', next: 'Next image', close: 'Close gallery' }
};
