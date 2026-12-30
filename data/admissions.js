const image = require('./page-images');

module.exports = {
  title: 'Admissions',
  kicker: 'Join the college',
  introduction: 'Find the steps and information for admission to Shri Basaveshwar College.',
  image: image('admissions-students', 'campus-illustration.svg'),
  imageAlt: 'Student group illustration placeholder',
  stepsTitle: 'Admission steps',
  steps: ['Visit the office', 'Submit documents', 'Verification', 'Confirm admission'],
  detailsTitle: 'Admission information',
  sampleNote: 'Fees and dates for 2027–28 are samples. Contact the college for the approved details.',
  sections: [
    { id: 'eligibility', title: 'Eligibility', type: 'list', items: ['B.A. and B.Com applicants may be eligible after completing 10+2 or an equivalent qualification. Confirm programme requirements with the office.'] },
    { id: 'fees', title: 'Fee table', type: 'table', heading: 'Sample fees for 2027–28', columns: ['Programme', 'Illustrative annual fee'], rows: [['B.A.', '₹ 5,000'], ['B.Com', '₹ 6,000']] },
    { id: 'dates', title: 'Important dates', type: 'table', heading: 'Sample dates for 2027–28', columns: ['Activity', 'Illustrative date'], rows: [['Office enquiries begin', '1 June 2027'], ['Document submission window opens', '7 June 2027'], ['Admission review begins', '21 June 2027']] },
    { id: 'documents', title: 'Documents needed', type: 'list', items: ['Class 10 and 12 marks cards', 'Transfer certificate', 'Identity document and recent photographs', 'Any applicable category or scholarship documents'] },
    { id: 'scholarships', title: 'Scholarships', type: 'list', items: ['Ask the office about available scholarship schemes, eligibility and required documents. Availability must be confirmed.'] },
    { id: 'apply', title: 'How to apply', type: 'list', items: ['Visit the college office with your documents. The office can guide you through verification and admission confirmation.'] }
  ],
  contactTitle: 'Speak to the college office',
  contactText: 'Call for current admission information and office hours.',
  callLabel: 'Call the college'
};
