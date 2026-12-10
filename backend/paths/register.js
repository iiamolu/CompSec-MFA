import { Router } from 'express'
import { parseUserInfo } from '../utils.js'
import { hashPassword } from '../password.js'
const router = Router()

router.post('/', async (req, res) => {
    const [username, password] = parseUserInfo(req)

    //if user already exists - res.send(duplicate account)

    // salt and hash password
    const hashedPassword = await hashPassword(password);

    //store hashed password in db
    
    res.send('Registration succesful!')
})


export default router