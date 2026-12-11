import { Router } from 'express'
import { verifyPassword } from '../password.js'
import { getUserByUsername, grantTempId, saveLoginChallenge } from '../db/queries.js'
import { createCipheriv, createHash, randomBytes, randomUUID } from 'node:crypto'
import { generateSecret, generateURI } from 'otplib'
const router = Router()

router.post('/', async (req, res) => {
    const {username, password} = req.body

    // ensures user already exists in db
    const user = await getUserByUsername(username)
        if (!user){
            return res.status(400).send(JSON.stringify({'message': "Username doesn't exist! Try a new one."}))
        }

    // verifies correct password
    const {id, encrypted_secret_key, password_hash} = user
    const validPassword = await verifyPassword(password, password_hash)

    if (!validPassword){
        return res.status(400).send(JSON.stringify({'message': "Incorrect password!"}))
    }

    // create temp identifier to record initial login
    const identifier = randomUUID()
    const expiresAt = Date.now() + 300000
    res.cookie('identifier', identifier, {expires: new Date(expiresAt), httpOnly: true, sameSite: 'Strict'})

    // early return if user has already set up secret key
    if (encrypted_secret_key){
        await grantTempId(id, identifier, expiresAt)
        return res.send(JSON.stringify({'message': 'Login successful!'}))
    }

    //generate secret key
    const secret = generateSecret()
    const qrUri = generateURI({ issuer: "MFA", label: username, secret })
    
    // encrypt secret_key
    const symmetric_key = process.env.SYMMETRIC_KEY
    const key = createHash('sha256').update(symmetric_key).digest()
    const iv = randomBytes(12)
    const cipher = createCipheriv('aes-256-gcm', key, iv)
    const encrypted = Buffer.concat([
        cipher.update(qrUri, 'utf8'),
        cipher.final()
    ])
    const encrypted_key = [
        iv.toString('base64'),
        cipher.getAuthTag().toString('base64'),
        encrypted.toString('base64')
    ].join(':')

    // store encrypted key in db with temp id
    await saveLoginChallenge(id, encrypted_key, identifier, expiresAt)
    return res.send(JSON.stringify({'message': 'First login attempt successful!', 'secret_key': qrUri}))
})

export default router