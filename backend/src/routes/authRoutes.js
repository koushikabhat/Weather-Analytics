const express = require('express');
const router = express.Router();
const { fetchUser } = require('../controllers/authController');



router.post('/login', fetchUser);

module.exports = router;