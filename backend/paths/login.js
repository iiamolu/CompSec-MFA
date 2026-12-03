import { Router } from 'express'
import { parseUserInfo } from '../utils.js'
const router = Router()

router.post('/', async (req, res) => {
    const [username, password] = parseUserInfo(req)

    
    //user-pword database query for pword and salt

    //salt and hash -> compare

    //if no match - res.send(no account)

    //generate secret key

    //symmetric encrytion of secret key and store in db

    //send secret key plaintext and temporary id
    //update db with temp id
    const identifier = '123'
    const secret_key = '...'

    res.cookie('identifier', identifier, {expires: new Date(Date.now() + 300000), httpOnly: true, sameSite: 'Strict', })
    .send(JSON.stringify({'secret_key': secret_key}))
})



export default router