const image = require('./page-images');

module.exports = {
  title: 'Contact Us',
  kicker: 'Get in touch',
  introduction: 'Find the college office and contact details.',
  image: image('contact-campus', 'hero-illustration.svg'),
  imageAlt: 'Campus illustration placeholder',
  detailsTitle: 'College office',
  labels: { address: 'Address', phone: 'Phone', email: 'Email', hours: 'Office hours (sample)' },
  hours: 'Monday to Saturday, 10 AM to 5 PM',
  hoursNote: 'Sample hours. Please call to confirm before visiting.',
  mapTitle: 'Map of Kalloli',
  mapNote: 'The exact college location is to be confirmed. The map shows a search for Kalloli 591224.',
  mapQuery: 'Kalloli 591224',
  mapUrl: 'https://maps.google.com/maps?q=Kalloli%20591224&output=embed',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=Kalloli%20591224',
  mapLinkLabel: 'Open Kalloli in Google Maps'
};
