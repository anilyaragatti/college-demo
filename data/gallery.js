const image = require('./page-images');

module.exports = {
  title: 'Gallery',
  kicker: 'College gallery',
  introduction: 'Explore campus spaces and student activities.',
  image: image('gallery-hero', 'hero-illustration.svg'),
  imageAlt: 'College campus',
  sectionTitle: 'Photo gallery',
  sampleNote: 'Photographs and illustrations are examples pending college approval.',
  filters: [
    { id: 'all', label: 'All' }, { id: 'campus', label: 'Campus' },
    { id: 'events', label: 'Events' }, { id: 'activities', label: 'Activities' }
  ],
  photos: [
    { category: 'campus', caption: 'Building exterior (illustrative)', image: image('gallery-campus', 'hero-illustration.svg'), alt: 'Building exterior' },
    { category: 'campus', caption: 'Library', image: image('gallery-library', 'library-placeholder.svg'), alt: 'Library illustration placeholder' },
    { category: 'campus', caption: 'Mathematics Museum', image: image('gallery-museum', 'museum-illustration.svg'), alt: 'Mathematics Museum illustration placeholder' },
    { category: 'events', caption: 'Auditorium gathering (illustrative)', image: image('gallery-orientation', 'campus-illustration.svg'), alt: 'Audience in an auditorium' },
    { category: 'activities', caption: 'Outdoor yoga (illustrative)', image: image('gallery-sports', 'sports-placeholder.svg'), alt: 'Group practising yoga outdoors' },
    { category: 'activities', caption: 'Mental health poster presentations (illustrative)', image: image('gallery-poster', 'campus-illustration.svg'), alt: 'Poster presentations on mental health' },
    { category: 'events', caption: 'Cultural performance (illustrative)', image: image('gallery-cultural', 'campus-illustration.svg'), alt: 'Cultural performance on stage' },
    { category: 'events', caption: 'Outdoor assembly (illustrative)', image: '/images/assembly.jpeg', alt: 'An outdoor assembly' }
  ],
  labels: { filters: 'Filter gallery', open: 'Open image', previous: 'Previous image', next: 'Next image', close: 'Close gallery' }
};
