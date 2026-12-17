import {Router} from 'express'
import pool from '../config/database.js'

const router = Router()

//TODO : A vásárlók értékelhetik a termékeket, vendégként és regisztráltként is.
router.get('/', (req, res) => {
    
})

export default router