const express = require('express');
const router = express.Router();
const testController = require('../controllers/testController');

router.get('/test', testController.testApi);
router.get('/db-test', testController.testDbConnection);

module.exports = router;
