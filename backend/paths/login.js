import { Router } from 'express'
import { parseUserInfo } from '../utils.js'
import { verifyPassword } from '../password.js'
const router = Router()

router.post('/', async (req, res) => {
    const [username, password] = parseUserInfo(req)

    // Temporary simulation of stored database password
    // const storedHash = await hashPassword("TestPassword123");

    
    // Verify password using salt embedded in stored hash
    const isMatch = await verifyPassword(password, storedHash);

    // Reject invalid credentials before MFA
    if (!isMatch) {
        return res.status(401).json({
            message: "Invalid username or password"
        });
    }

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