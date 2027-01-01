const express = require('express');
const router = express.Router();
const pages = require('../data/pages');

for (const page of pages) {
  router.get(page.path, (req, res) => {
    const view = { '/': 'home', '/about': 'about', '/academics': 'academics', '/faculty': 'faculty', '/admissions': 'admissions', '/facilities': 'facilities', '/student-life': 'student-life', '/gallery': 'gallery', '/contact': 'contact', '/pu-college': 'pu-college' }[page.path] || 'page';
    res.render(view, { title: page.title, page });
  });
}

module.exports = router;
