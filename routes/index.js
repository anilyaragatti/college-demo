const express = require('express');
const router = express.Router();
const pages = require('../data/pages');

for (const page of pages) {
  router.get(page.path, (req, res) => {
    res.render(page.path === '/' ? 'home' : 'page', { title: page.title, page });
  });
}

module.exports = router;
