/** Authentication routes definition */
const express = require('express');
const { registerUser, loginUser } = require('../controllers/authController');
const gmailOnly = require('../middleware/gmailOnly');

const router = express.Router();

router.post('/register', gmailOnly, registerUser);
router.post('/login', gmailOnly, loginUser);

module.exports = router;