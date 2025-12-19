const express = require("express");
const router = express.Router();
const authToken = require("../middleware/Authentication");
const postControllers = require('../controllers/PostControllers');
const feedControllers = require("../controllers/FeedControllers");

router.post("/createpost", authToken, postControllers.createPost);
router.get("/getmyposts", authToken, postControllers.getMyPosts);
router.get("/getothersposts/:profileId", postControllers.getOthersPosts);
router.delete('/deletepost/:postId', authToken, postControllers.deletePost);
router.post('/likepost/:postId', authToken, postControllers.likePost);
router.post('/commentpost/:postId', authToken, postControllers.commentPost);
router.post("/commentcomment/:postId/:parentCommentId", authToken,postControllers.commentComment);
router.get("/getmyfeed", authToken, feedControllers.getMyFeed);


module.exports = router;