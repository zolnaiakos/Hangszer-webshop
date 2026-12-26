import {Router} from 'express'
import bycrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import pool from '../config/database.js'
import { auth } from '../middleware/auth.js'


const router = Router()

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// kisbetű, nagybetű, szám, speciális karakter, legalább 8 karakter
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/


//TODO:  A felhasználók regisztrálhatnak és bejelentkezhetnek
router.get('/me', async (req, res) => {
    try {
        const [rows] = await pool.query(
            'SELECT UserId, Username, Email, Role FROM Users WHERE UserId = ?',
            [req.user.id]
        )
        if (rows.length === 0) {
            return res.status(404).json({ error: 'A felhasználó nem található' })
        }
        res.json(rows[0])
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: 'Szerverhiba' })
    }
})



router.post('/register', async (req, res) => {
    const {username, email, password} = req.body

    if(!username || !email || !password){
        return res.status(400).json({error: 'Hiányzó adatok'})
    }

    if(!EMAIL_REGEX.test(email)){
        return res.status(400).json({
            error: 'A jelszónak tartalmaznia kell kis- és nagybetűt, számot és speciális karaktert, és legalább 8 karakter hosszú legyen'
        })
    }

    if(!PASSWORD_REGEX.test(password)){
        return res.status(400).json({
            error: 'A jelszónak tartalmaznia kell kis- és nagybetűt, számot és speciális karaktert, és legalább 8 karakter hosszú legyen'
        })
    }

    try {
        const hash = await bycrypt.hash(password, 10)

        const [result] = await pool.query(
            'INSERT INTO Users (Username, Email, PasswordHash) VALUES (?, ?, ?)',
            [username, email, hash]
        )

        res.status(201).json({ message: 'Sikeres regisztráció', userId: result.insertId })
    } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ error: 'Ez az e-mail cím vagy felhasználónév már foglalt' })
        }
        console.error(err)
        res.status(500).json({ error: 'Szerverhiba' })
    }
})



router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body
        if (!email || !password) {
            return res.status(400).json({ error: 'Hiányzó adatok' })
        }

        const [rows] = await pool.query(
            'SELECT UserId, Username, Email, PasswordHash, Role FROM Users WHERE Email = ?',
            [email]
        )
        const user = rows[0]

        if (!user || !(await bcrypt.compare(password, user.PasswordHash))) {
            return res.status(401).json({ error: 'Hibás e-mail cím vagy jelszó' })
        }

        const token = jwt.sign(
            { id: user.UserId, role: user.Role },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        )

        res.json({
            token,
            user: { id: user.UserId, username: user.Username, email: user.Email, role: user.Role }
        })
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: 'Szerverhiba' })
    }
})

export default router