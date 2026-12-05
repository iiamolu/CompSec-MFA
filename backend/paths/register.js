import { Router } from 'express'
import { parseUserInfo } from '../utils.js'
const router = Router()

router.post('/', async (req, res) => {
    const [username, password] = parseUserInfo(req)

    //if user already exists - res.send(duplicate account)

    // generate salt string
    
    //salt and hash password

    //store password and salt string in db
    
    res.send('Registration succesful!')
})


export default router