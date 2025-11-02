require("dotenv").config();
const jwt = require("jsonwebtoken");


const protect = async(req,res, next)=>{
    try
    {
        console.log("inisde protect middleware");
        const authHeader = req.headers.authorization;

        //debug
        // console.log("Authorization Header:", authHeader);


        if (!authHeader || !authHeader.startsWith("Bearer"))
        {
            return res.status(401).json({ error: "Not authorized, token missing" });
        }

        const token = authHeader.split(" ")[1];


        //debug
        // console.log("Extracted Token:", token);


        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded; 
        next();
    }
    catch(error)
    {
        return res.status(401).json({ error: "Not authorized, token failed retry Login.." });
    }
};


module.exports = { protect };