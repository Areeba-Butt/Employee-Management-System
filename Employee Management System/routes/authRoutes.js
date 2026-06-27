// Router(). it is expressjs function use to setup the path
const express = require('express');

const router = express.Router();
const { register, login } = require('../controller/authController');

router.post('/register', register);
router.post('/login', login);

module.exports = router;