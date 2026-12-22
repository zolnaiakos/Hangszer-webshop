import jwt from 'jsonwebtoken'
import { error } from 'node:console'

function readToken(req){
    const header = req.headers.authorization
    if(!header || !header.starsWith('Bearer')) return null
    return header.slice(7)
}


export function auth(req,res, next){
    const token = readToken(req)
    if (!token) return res.status(401).json({ error: 'Bejelentkezés szükséges'})
    try{
       req.user = jwt.verify(token, process.env.JWT_SECRET)} // {id, role}    
}