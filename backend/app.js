import 'dotenv/config'
import express from 'express'
import productRoutes from './routes/productRoutes.js'
import authRouter from './routes/authRouter.js'

const app = express()
const port = 3000

app.use(express.json())

app.use('/api/products', productRoutes)
app.use('/api/auth', authRouter)


app.listen(3000, () => {
  console.log('Szerver fut:  http://localhost:3000')
})