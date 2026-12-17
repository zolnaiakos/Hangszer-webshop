import 'dotenv/config'
import mysql2 from 'mysql2/promise'

const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    database: process.env.DB_DATABASE || 'hangszer',
    port: process.env.DB_PORT || 3306
}

const pool = mysql2.createPool(dbConfig)

export default pool