import  jwt  from "jsonwebtoken";



// user authentication middleware

const authUser = async (req, res, next) => {
    try {
        const {token} = req.headers
       

        
        
       
        
        if (!token) {
            
            
            
            return res.status(401).json({ success: false, message: "Not Authorized Login Again" });
        }
        // console.log(req.body.userId);
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
        req.userId=decodedToken.id;

        next()

    }
    catch (error) {
        console.error(error);
        return res.status(401).json({ success: false, message: "Invalid token" });
    }
}

export default authUser;