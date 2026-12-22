import {Router} from 'express'
import pool from '../config/database.js'

const router = Router()

//TODO : A regisztrált vásárlók értékelhetik a termékeket.
router.get('/', (req, res) => {
    const averageRating = req.query.averageRating
})

router.put('/:reviewId', (req, res) => {
    const reviewId = Number(req.params.reviewId)
})

router.delete('/:reviewId', (req, res) => {
    const reviewId = Number(req.params.reviewId)
})



export default router