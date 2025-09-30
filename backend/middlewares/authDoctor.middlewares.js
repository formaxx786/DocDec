import  jwt  from "jsonwebtoken";



// doctor authentication middleware

const authDoctor = async (req, res, next) => {
    try {
        const {dtoken} = req.headers
       

        
        
       
        
        if (!dtoken) {
            
            
            
            return res.status(401).json({ success: false, message: "Not Authorized Login Again" });
        }
        // console.log(req.body.userId);
        const decodedToken = jwt.verify(dtoken, process.env.JWT_SECRET);
        req.docId=decodedToken.id;

        next()

    }
    catch (error) {
        console.error(error);
        return res.status(401).json({ success: false, message: "Invalid token" });
    }
}

export default authDoctor;