const mongoose = require('mongoose');

const userProfileSchema = new mongoose.Schema({
    userAccountId:{
        type :mongoose.Schema.Types.ObjectId,
        ref: 'UserAccount',
        required: true,
        unique :true
    },
    displayName : {
        type : String,
        required: true
    },
    bio :{
        type : String,
        default : ''
    },
    profileImage:{
        type : String,
        default:''
    },
}, {timestamp : true});

module.exports = mongoose.model('UserProfile', userProfileSchema);