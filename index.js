import cookieParser from 'cookie-parser';
import express from 'express'
import 'dotenv/config'
import mainRouter from './src/routes/index.js'

const app = express();

app.use(express.json());
app.use(cookieParser())
app.use('/api', mainRouter);


const PORT = process.env.PORT
app.listen(PORT,()=>{
    console.log(`Server is listening on port ${PORT}`);
})