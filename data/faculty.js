const image = require('./page-images');

module.exports = {
  title: 'Our Faculty',
  kicker: 'People of the college',
  introduction: 'Meet the teaching community across Arts and Commerce.',
  image: image('faculty-hero', 'faculty-silhouette.svg'),
  imageAlt: 'Abstract faculty silhouette placeholder',
  silhouette: '/images/faculty-silhouette.svg',
  sectionTitle: 'Faculty by department',
  sampleNote: 'Names, designations and qualifications below are placeholders for management review.',
  allLabel: 'All departments',
  departments: [
    { id: 'english', name: 'English', faculty: [{ name: 'Faculty Name', designation: 'Assistant Professor', qualification: 'M.A. English (sample)' }] },
    { id: 'kannada', name: 'Kannada', faculty: [{ name: 'Faculty Name', designation: 'Assistant Professor', qualification: 'M.A. Kannada (sample)' }] },
    { id: 'history', name: 'History', faculty: [{ name: 'Faculty Name', designation: 'Assistant Professor', qualification: 'M.A. History (sample)' }] },
    { id: 'economics', name: 'Economics', faculty: [{ name: 'Faculty Name', designation: 'Assistant Professor', qualification: 'M.A. Economics (sample)' }] },
    { id: 'commerce', name: 'Commerce', faculty: [{ name: 'Faculty Name', designation: 'Assistant Professor', qualification: 'M.Com (sample)' }] }
  ],
  principal: {
    role: 'Principal',
    name: 'Principal Name',
    message: 'Our learning community encourages curiosity, discipline and responsible participation in college life.',
    note: 'Sample message for management review.'
  },
  labels: { designation: 'Designation', qualification: 'Qualification', filter: 'Filter faculty by department' }
};
