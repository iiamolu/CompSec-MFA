import { Router } from 'express'
const router = Router()

router.post('/', async (req, res) => {
    const {username, password} = req.body
    //if user already exists - res.send(duplicate account)

    // generate salt string
    
    //salt and hash password

    //store password and salt string in db
    
    res.send('Registration succesful!')
})


export default router