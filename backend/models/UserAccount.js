const mongoose = require('mongoose');

const userAccountSchema = new mongoose.Schema({
    email : {
        type : String,
        unique : true,
        required : true,
        lowercase : true
    },
    username :{
        type: String,
        unique:true,
        required:true
    },
    passwordHash: {
        type : String,
        required :true
    },
    isActive:{
        type: Boolean,
        default : true
    }
}, {timestamp : true});

module.exports = mongoose.model('UserAccount', userAccountSchema);