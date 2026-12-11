import express from 'express'
import { getUSers } from '../controllers/users.controller.js';

const router = express.Router();

router.get('/', getUSers)




export default router;