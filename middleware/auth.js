import jwt from 'jsonwebtoken'


function readToken(req){
    const header = req.headers.authorization
    if(!header || !header.starsWith('Bearer')) return null
    return header.slice(7)
}


export function auth(req,res, next){
    const token = readToken(req)
    if (!token) return res.status(401).json({ error: 'Bejelentkezés szükséges'})
    try{
       req.user = jwt.verify(token, process.env.JWT_SECRET) // {id, role}
       next()
    } catch {
        res.status(401).json({error: "Érvénytelen vagy lejárt token"})
    }       
}

// vendég is kosárba helyezhet, és rendelhet terméket
export function optionalAuth(req, res, next){
    const token = readToken(req)
    if (token) {
        try {
            req.user = jwt.verify(token, process.env.JWT_SECRET)
        } catch{
            return res.status(401).json({error: "Érvénytelen vagy lejárt token"})
        }
    }
    next()
}

export const requireRole = (role) => (req,res,next) => {
    if(req.user?.role !== role) return res.status(403).json({error: "Nincs jogusultságod"})
    next()  
}