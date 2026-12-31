require('dotenv').config();

const express = require('express');
const path = require('path');
const siteData = require('./data/site');
const routes = require('./routes');

const app = express();
const port = Number(process.env.PORT) || 3199;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use((req, res, next) => {
  res.locals.site = siteData;
  res.locals.showPreviewBanner = process.env.SHOW_PREVIEW_BANNER !== 'false';
  next();
});

app.use('/', routes);
app.use((req, res) => {
  res.status(404).render('404', { title: 'Page not found' });
});

const server = app.listen(port, () => {
  console.log(`College website available at http://localhost:${port}`);
});

server.on('error', error => {
  console.error(`Could not start the website on port ${port}: ${error.message}`);
  process.exitCode = 1;
});
