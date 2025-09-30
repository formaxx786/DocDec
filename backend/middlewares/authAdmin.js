import  jwt  from "jsonwebtoken";


// admin authentication middleware

const authAdmin = async (req, res, next) => {
    try {
        const {atoken} = req.headers
        if (!atoken) {
            return res.status(401).json({ success: false, message: "Not Authorized Login Again" });
        }
        const decodedToken = jwt.verify(atoken, process.env.JWT_SECRET);

        if(decodedToken !== process.env.ADMIN_EMAIL+process.env.ADMIN_PASSWORD){
            return res.status(401).json({ success: false, message: "Unauthorized admin" });
        }

        next()

    }
    catch (error) {
        console.error(error);
        return res.status(401).json({ success: false, message: "Invalid token" });
    }
}

export default authAdmin;