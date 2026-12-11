import db from "../config/db.js";
import bcrypt from 'bcrypt'
import { signAccess, signRefresh } from "../config/jwt.js";

export async function signup(req,res){
    try{
        const {email, password} = req.body
        if(!email || !password){
            return res.status(400).json({message: "Email and password are required"});
        }
        const [result] = await db.execute('SELECT id, email FROM users WHERE email = ?',[email]);
        if(result.length>0){
            return res.status(409).json({message: "User with that email already exist!"});
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const [user] = await db.execute('INSERT INTO users(email, password_hash) VALUES (?,?)',[email, hashedPassword]);

        res.status(201).json({message: "User Registered successfully!"});
    }catch(err){
        res.status(500).json({message: "Internal Server Error!"});
        console.log(err.stack)
    }
}
export async function login(req,res){
    try{
        const {email, password} = req.body
        if(!email || !password){
            return res.status(400).json({message: "Email and password are required"});
        }
        const [result] = await db.execute('SELECT * FROM users WHERE email = ?',[email]);
        if(result.length === 0){
            return res.status(401).json({message: "Invalid email or password!"});
        }
        const isValid = await bcrypt.compare(password, result[0].password_hash);
        if(!isValid){
            return res.status(401).json({message: "Invalid email or password!"});
        }
        res.cookie('accessToken', signAccess({userId: result[0].id}),{
            httpOnly: true,
            sameSite: 'lax',
            secure: process.env.NODE_ENV === 'production',
            maxAge: 15*60*1000,
        });
        res.cookie('refreshToken', signRefresh({userId: result[0].id}),{
            httpOnly: true,
            sameSite: 'lax',
            secure: process.env.NODE_ENV === 'production',
            maxAge: 7*24*60*60*1000,
        });

        res.status(200).json({message: "Logged in successfully!"});
    }catch(err){
        res.status(500).json({message: "Internal Server Error!"});
        console.log(err.stack)
    }
}