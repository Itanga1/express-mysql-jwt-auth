import jwt from 'jsonwebtoken'
import 'dotenv/config'

export function authenticate(req, res, next){
    try{
        const token = req.cookies.accessToken;
        if(!token){
            return res.status(401).json({message: "Unauthorized"});
        }

        const payload = jwt.verify(token, process.env.JWT_ACCESS_SECRET);

        if(!payload){
            return res.status(401).json({message: "Invalid or expired token!"});
        }
        req.user = payload;

        next();
    }catch(err){
        res.status(500).json({message: "internal server error!"});
        console.log(err.stack);
    }
}