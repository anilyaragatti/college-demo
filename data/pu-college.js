const image = require('./page-images');

module.exports = {
  title: 'Pre-University College',
  introduction: 'Explore the two-year pre-university course at Shri Basaveshwar College.',
  image: image('admissions-students', 'campus-illustration.svg'),
  imageAlt: 'Illustrative student photograph',
  aboutTitle: 'About the course',
  aboutText: 'The Pre-University Course (PUC) follows SSLC and runs for two years.',
  streamsTitle: 'Streams',
  streamsNote: 'Sample subject combinations and languages. Confirm availability with the college office.',
  languageLabel: 'Sample languages',
  languages: ['English', 'Kannada'],
  streams: [
    { name: 'Arts', subjects: ['History', 'Economics', 'Political Science', 'Sociology'] },
    { name: 'Commerce', subjects: ['Business Studies', 'Accountancy', 'Economics', 'History'] }
  ],
  admissionTitle: 'Admission steps',
  admissionNote: 'Sample process. Contact the office for current requirements.',
  steps: ['Visit or call the college office', 'Submit the requested documents', 'Complete document verification', 'Confirm admission with the office'],
  documentsTitle: 'Documents',
  documentsNote: 'Sample checklist. Confirm the required documents before visiting.',
  documents: ['SSLC marks card', 'Transfer certificate', 'Recent photographs', 'Aadhaar', 'Caste and income certificate, if applicable'],
  facilitiesTitle: 'Facilities',
  facilitiesNote: 'Images are illustrative and await college approval.',
  facilities: [
    { name: 'Library', image: image('library', 'library-placeholder.svg') },
    { name: 'Computer lab', image: image('computer-lab', 'classroom-placeholder.svg') },
    { name: 'Sports grounds', image: image('sports-grounds', 'sports-placeholder.svg') }
  ],
  activitiesTitle: 'Student activities',
  activitiesNote: 'Sample activities. Ask the office about current opportunities.',
  activities: ['Cultural programmes', 'Sports and physical activities', 'Literary and community activities'],
  faqTitle: 'Frequently asked questions',
  faqs: [
    { question: 'What is the duration of PUC?', answer: 'PUC is a two-year course after SSLC.' },
    { question: 'Which streams can I enquire about?', answer: 'The sample streams shown here are Arts and Commerce. Confirm current availability with the office.' },
    { question: 'Which languages are offered?', answer: 'English and Kannada are sample languages. Please confirm the available languages with the office.' },
    { question: 'What should I bring for admission?', answer: 'See the sample document checklist above and confirm the requirements with the office.' },
    { question: 'How can I contact the college?', answer: 'Call the college office using the number below.' }
  ],
  contactTitle: 'Contact the college',
  callLabel: 'Call the office'
};
