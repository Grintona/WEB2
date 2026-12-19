const express = require('express');
const { getSearch, getItem } = require('../controllers/exploreController');

const router = express.Router();

router.get('/search', getSearch);
router.get('/item/:id', getItem);

module.exports = router;