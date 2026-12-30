require('dotenv').config();

const express = require('express');
const path = require('path');
const siteData = require('./data/site');
const routes = require('./routes');

const app = express();
const port = Number(process.env.PORT) || 3000;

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

function startServer(candidatePort, attemptsRemaining = 10) {
  const server = app.listen(candidatePort, () => {
    console.log(`College website available at http://localhost:${candidatePort}`);
  });

  server.on('error', error => {
    if (error.code === 'EADDRINUSE' && attemptsRemaining > 1 && candidatePort < 65535) {
      console.log(`Port ${candidatePort} is busy. Trying ${candidatePort + 1}...`);
      startServer(candidatePort + 1, attemptsRemaining - 1);
      return;
    }
    console.error(`Could not start the website on port ${candidatePort}: ${error.message}`);
    process.exitCode = 1;
  });
}

startServer(port);
