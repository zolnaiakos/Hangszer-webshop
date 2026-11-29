import pool from '../config/database.js'

export const getProducts = async (req, res) => {
    try {
        //teszt lekérdezés adatok még nincsenek,ezért üres tömböt ad vissza
        const [products] = await pool.query(`
            SELECT p.ProductId, p.ProductName, p.Description, p.ImageURL, c.CategoryName, p.SalePrice
            FROM products p
            INNER JOIN Categories c ON p.CategoryId = c.CategoryId
            WHERE p.IsActive = true
            ORDER BY p.ProductName
        `)

        res.status(200).json(products)

    } catch (error) {
        console.error(error)

        res.status(500).json({
            error: 'Hiba történt a termékek lekérdezésekor!'
        })
    }
}