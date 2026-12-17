import {Router} from 'express'
import pool from '../config/database.js'

const router = Router()

//TODO : A vásárlók rendelést adhatnak le, vendégként és regisztráltként is.
router.get('/', (req, res) => {
    const {guest, registered} = req.query

    
})


export default router