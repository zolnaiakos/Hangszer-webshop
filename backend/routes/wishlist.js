import {Router} from 'express'
import pool from '../config/database.js'

const router = Router()

//TODO: A regisztrált felhasználók kívánságlistát vezethetnek
router.get('/', (req, res) => {
    const userId = Number(req.query.userId)
    const registered = req.query.registered
})

export default router