import {Router} from 'express'
import pool from '../config/database.js'

const router = Router()

//TODO : ide jönnek a termékekkel kapcsolatos végpontok
router.get('/', (req, res) => {

    const category = req.query.category


    res.json({
        message: "Hangszerbolt első végpont teszt"
    })
})


//TODO: Termékoldal: ár, leírás, kép, készlet, változatok, csomagok
router.get('/:id', (req, res) => {
    const productId = Number(req.params.id)

    if (isNaN(productId)) {
        return res.status(400).json({ error: 'Érvénytelen termékazonosító' })
    }
})


export default router