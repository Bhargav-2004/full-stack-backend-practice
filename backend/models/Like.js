const mongoose = require('mongoose');

const likeSchema = new mongoose.Schema({
    postId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'Post',
        required : true
    },
    userProfileId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'UserProfile',
        required : true
    }
}, { timestamps: true});

likeSchema.index(
    { postId: 1, userProfileId: 1},
    {unique :true}
);

module.exports = mongoose.model('Like', likeSchema);