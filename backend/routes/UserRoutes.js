const express = require('express');
const authToken = require('../middleware/Authentication');
const userControllers = require("../controllers/UserControllers");
const router = express.Router();
router.post("/updateprofile", authToken, userControllers.updateProfile);
router.get("/getprofile", authToken, userControllers.getProfile);

module.exports = router;