const follow = require("../models/Follow");
const userProfile = require("../models/UserProfile");
const post = require("../models/Post");

const getMyFeed = async (req, res) =>{
    try{
        const userAccountId = req.userId;
        
        const profile = await userProfile.findOne({userAccountId});

        if(!profile){
            return res.status(400).json({message : "profile not found"});
        }

        const following = await follow.find({followerId : profile._id})
        .select('followingId');

        const followingIds = following.map(f => f.followingId);

        followingIds.push(profile._id);

        const feedPosts = await post.find(
            {
                authorId : { $in : followingIds},
                visibility: 'public'
            }
        )
        .sort({createdAt : -1})
        .limit(50)
        .populate('authorId', 'displayName profileImage');

    res.json(feedPosts);


    }catch(err){
        console.error(err);
        res.status(500).json({message : "server down"});
    }
}

module.exports = {getMyFeed};