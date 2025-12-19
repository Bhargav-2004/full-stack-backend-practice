const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const userAccount = require('../models/UserAccount');



const signupHandler = async (req, res) => {
    try{
    const {email, username, password} = req.body;

    if(!email || !username || !password){
        return res.status(400).json({message : "* marks details are compulsory"});
    }

    const existingUser = await userAccount.findOne({username});

    if(existingUser){
        return res.status(409).json({message: "user already exists"});
    }

    const salt = await bcrypt.genSalt(10);

    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new userAccount({
        email,
        username,
        passwordHash : hashedPassword
    });

    await newUser.save();

    res.status(201).json({
        message: "Signed Up Successfully"
    });
}catch(err){
    console.error(err);
    res.status(500).json({
        message : "server error"
    });
}
}
const loginHandler = async (req, res) => {
    try{
        const {username, password} = req.body;
        
        if(!username || !password){
            return res.status(400).json({message : "username and password are needed"});
        }

        const user = await userAccount.findOne({username});

        if(!user){
            return res.status(401).json({message : "Invalid Credentials"});
        }

        const isMatch = await bcrypt.compare(password, user.passwordHash);

        if(!isMatch){
            return res.status(401).json({message : "Invalid Credentials"});
        }

        const token = jwt.sign(
            {userId :user._id },
            'SECRET KEY',
            {expiresIn : '1d'}
        );

        res.json({
            message : "Login Successful",
            token
        });
    }catch(err){
        console.error(err);
        res.status(500).json({
            message : "server error"
        })
    }
}


module.exports = {loginHandler, signupHandler};