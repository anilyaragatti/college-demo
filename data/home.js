const image = require('./page-images');

module.exports = {
  welcome: 'Welcome to Shri Basaveshwar College',
  headline: 'Shri Basaveshwar College',
  intro: 'Arts and Commerce degree education in Kalloli, Belagavi.',
  aboutTitle: 'A legacy of knowledge & values',
  aboutCopy: 'Founded in 1988, Shri Basaveshwar Shikshan Samsthe, Kalloli, continues its work in education and service.',
  coursesIntro: 'Undergraduate programmes in Arts and Commerce.',
  courses: [
    { name: 'B.A.', fullName: 'Bachelor of Arts', image: image('arts', 'arts-illustration.svg') },
    { name: 'B.Com', fullName: 'Bachelor of Commerce', image: image('commerce', 'commerce-illustration.svg') }
  ],
  stats: [
    { figure: '1988', label: 'Founded' },
    { figure: '38', label: 'Years' },
    { figure: '7', label: 'Institutions' },
    { figure: '1999', label: 'Batch donated our museum' }
  ],
  campusTitle: 'Campus Life',
  stripLabels: { pause: 'Pause photo strip', play: 'Play photo strip' },
  strip: [
    { image: image('gallery-orientation', 'campus-illustration.svg'), alt: 'Auditorium illustration' },
    { image: image('gallery-poster', 'campus-illustration.svg'), alt: 'Poster presentations' },
    { image: image('gallery-cultural', 'campus-illustration.svg'), alt: 'Cultural performance' }
  ],
  closingTitle: 'Admissions',
  images: {
    hero: image('hero', 'hero-illustration.svg'),
    about: image('about', 'hero-illustration.svg'),
    museum: image('museum', 'museum-illustration.svg'),
    campus: image('campus-life', 'campus-illustration.svg')
  }
};
