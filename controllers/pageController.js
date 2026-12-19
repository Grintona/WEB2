const path = require('path');

function getHome(req, res) {
  res.sendFile(path.join(__dirname, '..', 'views', 'index.html'));
}

function getAbout(req, res) {
  res.sendFile(path.join(__dirname, '..', 'views', 'about.html'));
}
function getContact(req, res) {
  res.sendFile(path.join(__dirname, '..', 'views', 'contact.html'));
}

module.exports = { getHome, getAbout, getContact };