const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    authorId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'UserProfile',
        required : true
    },
    contentText :{
        type :String,
        default : ''
    },
    mediaUrl:{
        type : String,
        default : ''
    },
    visibility: {
        type : String,
        enum : ['public', 'private'],
        default : 'public'
    },
    likeCount: {
        type : Number,
        default : 0
    },
    CommentCount :{
        type: Number,
        default :0
    }
}, {timestamps : true});


module.exports = mongoose.model('Post', postSchema);