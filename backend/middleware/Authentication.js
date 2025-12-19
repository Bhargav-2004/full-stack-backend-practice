// const jwt = require('jsonwebtoken');

// const auth = async (req, res, next) => {
//     try{
//         const authHeader = req.headers.authorization;

//         if(!authHeader){
//             return res.status(401).json({message : "no header received"});
//         }
//         const token = authHeader.split(" ")[1];

//         if(!token){
//             return res.status(401).json({message :"no token received"});
//         }
        
//         const decoded = await jwt.verify(token, "SECRET KEY");
//         req.userId = decoded.userId;
//         console.log(decoded);
//         next();
//     }catch(err){
//         console.error(err);
//         res.status(500).json({message : "server error"});
//     }
// }

// module.exports = auth;


const jwt = require("jsonwebtoken");

const auth = async (req, res, next) => {
    try{
        const authHeader = req.headers.authorization;

        if(!authHeader) return res.status(400).json({message : "no header"});

        const token = authHeader.split(' ')[1];

        if(!token){
            return res.status(400).json({message : "no token"});
        }

        const decoded = jwt.verify(token,  "SECRET KEY");
        req.userId = decoded.userId;
        next();
    }
    catch(err){
        console.error(err);
        res.status(500).json({message : "server error"});
    }
};

module.exports = auth;