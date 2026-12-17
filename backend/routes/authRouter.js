import {Router} from 'express'
import pool from '../config/database.js'

const router = Router()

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