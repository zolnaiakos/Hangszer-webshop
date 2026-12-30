import {Router} from 'express'
import pool from '../config/database.js'

const router = Router()

//TODO : ide jönnek a termékekkel kapcsolatos végpontok
router.get('/', async(req, res) => {

    try {
        const { category } = req.query

        const where = ['p.IsActive = true']
        const params = []

        if (category) {
            if (isNaN(Number(category))) {
                return res.status(400).json({ error: 'Hibás kategória' })
            }
            where.push('p.CategoryId = ?')
            params.push(Number(category))
        }

        const [rows] = await pool.query(`
            SELECT p.ProductId, p.ProductName, p.ImageURL, p.CategoryId,
                   MIN(v.Price) AS MinPrice,
                   COALESCE(SUM(s.Quantity), 0) AS TotalStock
            FROM Products p
            LEFT JOIN ProductVariants v ON v.ProductId = p.ProductId
            LEFT JOIN Stock s ON s.VariantId = v.VariantId
            WHERE ${where.join(' AND ')}
            GROUP BY p.ProductId
            ORDER BY p.ProductId DESC`, params)

        res.json(rows)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: 'Szerverhiba' })
    }
})


//TODO: Termékoldal: ár, leírás, kép, készlet, változatok, csomagok
router.get('/:id', async(req, res) => {
    const productId = Number(req.params.id)

    if (isNaN(productId)) {
        return res.status(400).json({ error: 'Érvénytelen termékazonosító' })
    }

      const [products] = await pool.query(`
            SELECT p.ProductId, p.ProductName, p.Description, p.ImageURL,
                   p.CategoryId, c.CategoryName
            FROM Products p
            JOIN Categories c ON c.CategoryId = p.CategoryId
            WHERE p.ProductId = ? AND p.IsActive = true`, [productId])

        if (products.length === 0) {
            return res.status(404).json({ error: 'A termék nem található' })
        }
})


export default router