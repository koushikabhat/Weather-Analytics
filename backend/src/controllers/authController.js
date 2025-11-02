
const generateToken  = require('../utils/generateToken');

const fetchUser = async(req,res)=>{

    //debug
    // console.log("inside fetchUser ......");
    try
    {
        const { email, name, picture } = req.body;

        //debug 
        // console.log("Received user data:", { email, name, picture });


        if(!email || !name || !picture)
        {
            return res.status(400).json({ success: false, message: "Missing required fields" });
        }  
        
        // generate a token 
        const token = generateToken({ email, name, picture });

        //debug
        // console.log("Generated token:", token); 

        //return  res with token
        return res.status(200).json({ success: true, data: { user : {email, name, picture} }, token: token  });

    }
    catch(error)
    {
        console.error("Error in fetchUser:", error);
        return res.status(400).json({ success: false, message: "Internal Server Error" });
    }
};



module.exports = { fetchUser }; 