const express = require('express');
const { getHome, getAbout } = require('../controllers/pageController');

const router = express.Router();

router.get('/', getHome);
router.get('/about', getAbout);

module.exports = router;
