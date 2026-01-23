const express = require('express');
const { getCurrentUser, registerUser, loginUser } = require('../controllers/userController');
const validateToken = require('../middleware/validatetokenHandler');
const router = express.Router();

router.post('/register', registerUser);
router.post('/login',loginUser);
router.get('/current', validateToken, getCurrentUser);//validate trước rồi mới chạy

module.exports = router;