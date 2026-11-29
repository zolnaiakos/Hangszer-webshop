import express from 'express'
import productRoutes from './routes/productRoutes.js'

const app = express()

app.use(express.json())

app.get('/',(req,res)=>{
    res.json({
        message: "Hangszerbolt első végpont teszt"
    })
})

app.use('/api/products', productRoutes)


export default app