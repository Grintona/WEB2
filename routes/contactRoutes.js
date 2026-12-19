const express = require('express');
const { getContact } = require('../controllers/pageController');

const router = express.Router();

router.get('/contact', getContact);

module.exports = router;