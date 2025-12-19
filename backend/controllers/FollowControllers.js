const userProfile = require("../models/UserProfile");
const follow = require("../models/Follow");


const followUser = async (req, res) => {
    try {
        const userAccountId = req.userId;
        const { profileIdToFollow } = req.params;

        const myProfile = await userProfile.findOne({userAccountId});
        
        if(!myProfile){
            return res.status(404).json({message : "My Profile is not found"});
        }

        if(myProfile._id.toString() === profileIdToFollow){
            return res.status(400).json({message: "you cannot follow yourself"});
        }

        const startFollow = new follow(
            {followerId : myProfile._id, followingId : profileIdToFollow}
        )

        await startFollow.save();

        res.json({message : "following successfull"});
    }catch(err){
        console.error(err);
        res.status(500).json("server down");
    }
}

const unfollowUser = async (req, res) => {
    try {
        const userAccountId = req.userId;
        const {profileIdToUnfollow} = req.params;

        const myProfile = await userProfile.findOne({userAccountId});

        if(!myProfile){
            return res.status(404).json({message : "user profile not found"});
        }

        await follow.findOneAndDelete({followerId : myProfile._id, followingId : profileIdToUnfollow});

        res.json({message : "unfollow successfully"});
    }catch(err){
        console.error(err);
        res.status(500).json("server down");
    }
}

const getFollowers  = async (req, res) =>{
    try{
        const {profileId} = req.params;

        if(!profileId){
            return res.status(400).json({message : "profile not found"});
        }
        
        const followers = await follow.find({followingId : profileId})
           .populate('followerId', 'displayName bio');

        res.json(followers);
    }catch(err){
        console.error(err);
        res.status(500).json({message : "server down"});
    }
}

const getFollowings = async (req, res) => {
    try{
    const {profileId} = req.params;

    const followings = await follow.find({followerId : profileId})
       .populate('followingId', 'displayName bio');

    res.json(followings);
    }catch(err){
        console.error(err);
        res.status(500).json({message : "server down"});
    }
}
module.exports = {
    followUser,
    unfollowUser,
    getFollowers,
    getFollowings
}