const jwt = require("jsonwebtoken");
const jwt_secret = process.env.JWT_SECRET;


const authMiddleware = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    
    if(!authHeader || !authHeader.startsWith("Bearer ")) return res.status(402).json({msg: "User not authorized"});
    const token = authHeader.split(" ")[1];

    try{
    // console.log("Inside try block");
        const decoded = jwt.verify(token, jwt_secret);
        // console.log("verified successfully");

        if(decoded){
            req.userId = decoded.userId;
            next();
        }
    }
    catch(err){
        res.status(400).json({msg: "User not authorized"});
    }
}

module.exports = {authMiddleware};