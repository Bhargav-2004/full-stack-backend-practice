const userAccount = require('../models/UserAccount');
const userProfile = require('../models/UserProfile');


const getProfile = async (req, res) =>{
    try{
        const userAccountId = req.userId;

        const profile = await userProfile.findOne({userAccountId});

        if(!profile){
            return res.status(404).json({message : "profile not created"});
        }

        res.json(profile);
    }
    catch(err){
        console.error(err);
        res.status(500).json({message : "server down"});
    }
};
const updateProfile = async (req, res) =>{
    try {
        const userAccountId = req.userId;
        const { displayName, bio, profileImage} = req.body;

        if(!displayName){
            return res.status(401).json({message : "display name is required"});
        }

        const profile = await userProfile.findOneAndUpdate(
            {userAccountId},
            {displayName, bio, profileImage},
            {new : true, upsert : true}
        );

        res.json(profile);
    }catch(err){
        console.error(err);
        res.status(500).json({message : "server error"});
    }
}

module.exports = {
    updateProfile,
    getProfile
}