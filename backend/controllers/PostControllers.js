const userProfile = require("../models/UserProfile");
const posts = require("../models/Post");
const like = require("../models/Like");
const comment = require("../models/Comment");

const createPost = async (req, res) =>{
    try{
        const userAccountId = req.userId;
        const { contentText, mediaUrl, visibility} = req.body;

        if(!contentText || !mediaUrl){
            return res.status(401).json({message : "required details"});
        }

        const userProfileId = await userProfile.findOne({userAccountId});

        if(!userProfileId){
            return res.status(400).json({message : "profile not found"});
        }

        const newPost = new posts(
            {authorId : userProfileId._id, 
            contentText, mediaUrl, visibility}
        );

        await newPost.save();

        res.json(newPost);
    }catch(err){
        console.error(err);
        res.status(500).json({message : "server down"});
    }
}

const getMyPosts = async (req, res) => {
    try{
        const userAccountId = req.userId;
        
        const profile = await userProfile.findOne({ userAccountId});

        if(!profile){
            return res.status(400).json({message : "profile not found"});
        }

        const getPosts = await posts.find({authorId : profile._id});
        
        res.status(201).json(getPosts);
    }catch(err){
        console.error(err);
        res.status(500).json({message : "server error"});
    }
}

const getOthersPosts = async (req, res) =>{
    try {
        const {profileId} = req.params;
        console.log(profileId);

        if(!profileId) {
            return res.status(400).json({messsage : "no profile"});
        }

        const getPosts = await posts.find({authorId : profileId, visibility : "public"}).sort({createdAt : -1});

        res.json(getPosts);
    }catch(err){
        console.error(err);
        res.status(500).json({message : "server error"});
    }
}

const deletePost = async (req, res) =>{
    try{
        const userAccountId = req.userId;
        const {postId} = req.params;

        const profile = await userProfile.findOne({userAccountId});

        if(!profile){
            return res.status(400).json({message : "profile not found"});
        }

        await posts.findOneAndDelete({_id : postId});

        res.json({message : "successfully deleted"})
    }
    catch(err){
        console.error(err);
        res.status(500).json({message : "server down"});
    }
}

const likePost = async (req, res) => {
    try{
        const userAccountId = req.userId;
        const {postId} = req.params;

        const profile = await userProfile.findOne({userAccountId});

        if(!postId) {
            return res.status(400).json({message : "no post"});
        }


        await like.create(
            {postId, userProfileId : profile._id}
        );

        res.send({message : "liked post"})
    }catch(err){
        if(err.code === 11000){
            res.status(400).json({message : "Already Exists"});
        }
        console.error(err);
        res.status(500).json({message : "server error"});
    }
}

const commentPost = async (req, res) => {
    try {
        const userAccountId = req.userId;
        const {postId} = req.params;
        const {commentText} = req.body;

        if(!postId) return res.status(400).json({message : "no post"});
        
        if(!commentText) return res.status(400).json({message : "no comment"});
        const profile = await userProfile.findOne({userAccountId});

        const newComment = new comment(
            {postId, authorProfileId : profile._id, commentText}
        )

        await newComment.save();

        res.json({newComment});
    }catch(err){
        console.error(err);
        res.status(500).json({message : "server error"});
    }

}

const commentComment = async (req, res) =>{
     try {
        const userAccountId = req.userId;
        const {postId,parentCommentId} = req.params;
        const {commentText} = req.body;

        if(!postId || !parentCommentId) return res.status(400).json({message : "no post"});
        
        if(!commentText) return res.status(400).json({message : "no comment"});
        const profile = await userProfile.findOne({userAccountId});

        const newComment = new comment(
            {postId, authorProfileId : profile._id, commentText, parentCommentId}
        )

        await newComment.save();

        res.json({newComment});
    }catch(err){
        console.error(err);
        res.status(500).json({message : "server error"});
    }

}

module.exports = {
    createPost,
    getMyPosts,
    getOthersPosts,
    deletePost,
    likePost,
    commentPost,
    commentComment
}