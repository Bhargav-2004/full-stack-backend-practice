const express = require('express');
const router = express.Router();
const authControllers = require('../controllers/AuthControllers');
const authToken = require('../middleware/Authentication');

router.post('/signup', authControllers.signupHandler);
router.post('/login', authControllers.loginHandler);

router.get('/me', authToken, (req, res) => {
    res.json({
        message : "authenticated successfully",
        userId : req.userId
    })
});

module.exports = router;
