const fs = require('fs');
const path = require('path');

// Prefer supplied photos when they are added to public/images.
function image(name, fallback) {
  const directory = path.join(__dirname, '..', 'public', 'images');
  const file = [`${name}.webp`, `${name}.jpg`, `${name}.jpeg`, `${name}.png`]
    .find(candidate => fs.existsSync(path.join(directory, candidate)));
  return `/images/${file || fallback}`;
}

module.exports = {
  welcome: 'Welcome to Shri Basaveshwar College',
  headline: ['Education that', 'builds a', 'Better Tomorrow'],
  intro: 'Empowering minds, nurturing values and inspiring future generations since 1988.',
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
  campusTitle: 'Learn. Participate. Grow.',
  stripLabels: { pause: 'Pause photo strip', play: 'Play photo strip' },
  strip: [
    { image: image('about', 'hero-illustration.svg'), alt: 'College campus' },
    { image: image('museum', 'museum-illustration.svg'), alt: 'Mathematics Museum' },
    { image: image('campus-life', 'campus-illustration.svg'), alt: 'Students on campus' }
  ],
  closingTitle: 'Starts here.',
  images: {
    hero: image('hero', 'hero-illustration.svg'),
    about: image('about', 'hero-illustration.svg'),
    museum: image('museum', 'museum-illustration.svg'),
    campus: image('campus-life', 'campus-illustration.svg')
  }
};
