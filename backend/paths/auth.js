import { Router } from 'express'
import { createSession, getUserByTempId } from '../db/queries.js'
import { verify } from 'otplib'
import { createDecipheriv, createHash, randomUUID } from 'node:crypto'
const router = Router()

router.post('/', async (req, res) => {
    let {code} = req.body

    // check temp id in db
    const identifier = req.cookies.identifier
    const user = await getUserByTempId(identifier)
    
    if (!user){
        return res.status(400).send(JSON.stringify({'message': 'Session timed out. Try logging in again!'}))
    }

    //symmetric decryption of secret key
    const { encrypted_secret_key } = user
    const symmetric_key = process.env.SYMMETRIC_KEY
    const key = createHash('sha256').update(symmetric_key).digest()
    const [iv, authTag, encrypted] = encrypted_secret_key.split(':').map(value => Buffer.from(value, 'base64'))
    const decipher = createDecipheriv('aes-256-gcm', key, iv)
    decipher.setAuthTag(authTag)
    const qrUri = Buffer.concat([
        decipher.update(encrypted),
        decipher.final()
    ]).toString('utf8')
    const secret = new URL(qrUri).searchParams.get('secret')

    // verify otp
    const result = await verify({ secret, token: code })

    //if not match res.send(wrong code)
    if (!result.valid){
        return res.status(400).send(JSON.stringify({'message': 'Incorrect code. Try again!'}))
    }

    const timestep = result.timeStep
    if (user.last_used_timestep >= timestep) {
        return res.status(400).send(JSON.stringify({'message': 'This code has already been used.'}))
    }

    //if match, create session and res.send()
    const sessionToken = randomUUID()
    const expiresAt = Date.now() + 30 * 60 * 1000
    await createSession(user.id, sessionToken, expiresAt, timestep)

    res.cookie('session', sessionToken, {
        expires: new Date(expiresAt),
        httpOnly: true,
        sameSite: 'Strict',
        secure: process.env.NODE_ENV === 'production'
    })
    .clearCookie('identifier', { httpOnly: true, sameSite: 'Strict' })
    .send(JSON.stringify({'message':'Welcome to the jungle!'}))
})


export default router