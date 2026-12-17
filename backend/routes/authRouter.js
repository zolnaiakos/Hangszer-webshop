import {Router} from 'express'
import pool from '../config/database.js'

const router = Router()

//TODO:  A felhasználók regisztrálhatnak és bejelentkezhetnek
router.get('/', (req, res) => {
    const userId = req.query.userId
})

export default router