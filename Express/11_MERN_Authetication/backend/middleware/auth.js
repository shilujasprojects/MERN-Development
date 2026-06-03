// middleware/auth.js

const jwt = require('jsonwebtoken');
const SECRET_KEY = "b244cb128a0079e25f0a76b435acb21cfbefdc620d90c5dc74cfd1f1fdd0e433";

const authMiddleware = (req, res, next) =>{
    const authHeader = req.headers.authorization;

    if(!authHeader ||!authHeader.startsWith("Bearer")){
        return res.status(401).json({ message : "NO token provided" });
    }

    const token = authHeader.split(" ")[1];

    try{
        const decoded = jwt.verify(token,SECRET_KEY);
        req.user = decoded;  //This contains the decoded token, e.g., { id : userId, iat, exp }
        next();
    } catch(error){
        return res.status(403).json({ message : "Invalid Token"});
    }
};

module.exports = authMiddleware;
