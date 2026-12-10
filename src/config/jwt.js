import jwt from 'jsonwebtoken';

export function signAccess(user){
    const token = jwt.sign(user, process.env.JWT_ACCESS_SECRET, {expiresIn: '15m'});
    return token;
}

export function signRefresh(user){
    const token = jwt.sign(user, process.env.JWT_REFRESH_SECRET, {expiresIn: '7d'});
    return token;
}