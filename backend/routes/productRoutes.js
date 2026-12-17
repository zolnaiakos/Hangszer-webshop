import {Router} from 'express'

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

   
})


export default router