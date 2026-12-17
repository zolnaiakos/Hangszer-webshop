import {Router} from 'express'
import pool from '../config/database.js'

const router = Router()

//TODO : Kosárhoz kapcsolódó végpontok
router.get('/', (req, res) => {
    
})

router.post('/items', (req, res) => {
    
})

router.patch('/items/:itemId', (req, res) => {
    
})


router.delete('/items/:itemId', (req, res) => {
    
})



export default router