import express from 'express'
import usersRoute from './users.route.js';
import authRouter from './auth.route.js'
import { authenticate } from '../middlewares/authenticate.js';

const router = express.Router();

router.get('/',(req,res)=>{
    res.status(200).json({message: "The API is running!"});
})
router.use('/users', authenticate, usersRoute);
router.use('/auth', authRouter);



export default router;