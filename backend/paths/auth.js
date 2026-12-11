import { Router } from 'express'
// import { generate, verify } from 'otplib'
const router = Router()

router.post('/', async (req, res) => {
    const {id, code} = req.body

    //user-secret database query -> secretkey

    //symmetric decryption of secret key

    //calc otp for past, present, and future 30 second intervals
    // const token = await generate({secret})
    // const result = await verify({ secret, token }) // { valid: true }

    //if not match res.send(wrong code)

    //if match, create session and res.send()
    res.send('Welcome to the jungle!')
})


export default router