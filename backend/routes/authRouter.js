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
router.get('/me', (req, res) => {
    const userId = req.query.userId
})



router.post('/register', (req, res) => {
    const {username, email, password} = req.body
})



router.post('/login', (req, res) => {
    const {email, password} = req.body
})

export default router