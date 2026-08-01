const jwt = require("jsonwebtoken");

async function  UserMiddleware(req, res, next) {
    
    const token = req.cookies.token;
  
    if(!token) {
        return res.status(401).json({ message: "Unauthorized" });
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_TOKEN);
        req.user = decoded;
        next();

    }catch(error) {
        console.error(error);
        res.status(500).json({ message: "Error while verifying token" });
    }


}

module.exports = UserMiddleware;