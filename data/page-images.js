const fs = require('fs');
const path = require('path');
const { placements } = require('./photos');

module.exports = function pageImage(name, fallback) {
  const directory = path.join(__dirname, '..', 'public', 'images');
  const file = [`${name}.webp`, `${name}.jpg`, `${name}.jpeg`, `${name}.png`]
    .find(candidate => fs.existsSync(path.join(directory, candidate)));
  return `/images/${file || placements[name] || fallback}`;
};
