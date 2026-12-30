const image = require('./page-images');

module.exports = {
  title: 'Academics',
  kicker: 'Learning at the college',
  introduction: 'Explore undergraduate programmes in Arts and Commerce.',
  image: image('academics-students', 'campus-illustration.svg'),
  imageAlt: 'Students learning together illustration or photograph',
  programmesTitle: 'Undergraduate programmes',
  sampleNote: 'Programme details, departments and calendar entries are samples pending college confirmation.',
  programmes: [
    { name: 'B.A.', fullName: 'Bachelor of Arts', duration: '3 years (sample)', eligibility: 'Completion of 10+2 or an equivalent qualification (sample).', subjects: ['English', 'Kannada', 'History', 'Political Science', 'Economics'] },
    { name: 'B.Com', fullName: 'Bachelor of Commerce', duration: '3 years (sample)', eligibility: 'Completion of 10+2 or an equivalent qualification (sample).', subjects: ['Financial Accounting', 'Business Economics', 'Business Studies', 'Commerce'] }
  ],
  departmentsTitle: 'Departments',
  departments: ['Languages', 'History', 'Political Science', 'Economics', 'Commerce'],
  calendarTitle: 'Sample academic calendar',
  calendar: [
    { period: 'June – July', event: 'Academic year and semester orientation' },
    { period: 'August – September', event: 'Teaching and internal learning activities' },
    { period: 'October – November', event: 'Semester review and examination period' },
    { period: 'December – March', event: 'Next semester teaching and academic activities' },
    { period: 'April – May', event: 'Semester review and examination period' }
  ],
  labels: { duration: 'Duration', eligibility: 'Eligibility', subjects: 'Sample subjects' }
};
