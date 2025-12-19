const express = require('express');
const router = express.Router();
const authToken = require("../middleware/Authentication");
const followControllers = require("../controllers/FollowControllers");

router.post("/followuser/:profileIdToFollow", authToken, followControllers.followUser);
router.post("/unfollowuser/:profileIdToUnfollow", authToken, followControllers.unfollowUser);
router.get("/getfollowers/:profileId", followControllers.getFollowers);
router.get("/getfollowings/:profileId", followControllers.getFollowings);

module.exports = router;