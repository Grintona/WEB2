const express = require('express');
const { getInfo, getExternal } = require('../controllers/externalController');

const router = express.Router();

router.get('/info', getInfo);
router.get('/external', getExternal);

module.exports = router;
