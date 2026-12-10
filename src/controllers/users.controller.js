import db from '../config/db.js'


export async function getUSers(req, res){
    try{
        const [result] = await db.execute('SELECT id, email FROM users');
        res.status(200).json({success: true, data: result});
    }catch(err){
        res.status(500).json({status: 'Error', message: 'Internal server error'});
        console.log(err.stack);
    }
}