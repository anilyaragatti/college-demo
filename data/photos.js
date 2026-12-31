// Supplied images are illustrative until the college confirms their provenance.
const assets = {
  'building.jpeg': 'Exterior of a multistorey building',
  'courtyard.jpg': 'School buildings surrounding a courtyard',
  'auditorium.jpeg': 'Audience seated in an auditorium',
  'classroom.jpeg': 'Students in a classroom',
  'lecture.jpeg': 'A lecture in progress',
  'classroom-rows.jpeg': 'Students seated in a classroom',
  'cultural.jpeg': 'A cultural performance on stage',
  'group.jpeg': 'A student group outdoors',
  'yoga.jpeg': 'A group practising yoga outdoors',
  'students.jpeg': 'Students walking outside a building',
  'assembly.jpeg': 'An outdoor assembly',
  'poster-making.jpeg': 'Poster presentations on mental health'
};

const placements = {
  hero: 'building.jpeg',
  about: 'courtyard.jpg',
  arts: 'classroom.jpeg',
  commerce: 'lecture.jpeg',
  'campus-life': 'group.jpeg',
  'about-campus': 'courtyard.jpg',
  'academics-students': 'classroom-rows.jpeg',
  'faculty-hero': 'lecture.jpeg',
  'admissions-students': 'students.jpeg',
  'facilities-campus': 'courtyard.jpg',
  'smart-boards': 'classroom.jpeg',
  'coaching-centre': 'auditorium.jpeg',
  'sports-grounds': 'yoga.jpeg',
  'student-life-hero': 'group.jpeg',
  'gallery-hero': 'group.jpeg',
  'gallery-campus': 'building.jpeg',
  'gallery-orientation': 'auditorium.jpeg',
  'gallery-sports': 'yoga.jpeg',
  'gallery-poster': 'poster-making.jpeg',
  'gallery-cultural': 'cultural.jpeg',
  'contact-campus': 'courtyard.jpg'
};

module.exports = {
  placements,
  descriptions: Object.fromEntries(Object.entries(assets).map(([file, description]) => [
    '/images/' + file, description + ' (illustrative photograph)'
  ])),
  note: 'Photographs are illustrative and await college approval.'
};
