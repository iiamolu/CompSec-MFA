import { Router } from 'express'
import { hashPassword } from '../password.js'
import { createUser, getUserByUsername } from '../db/queries.js'
const router = Router()

router.post('/', async (req, res) => {
    const {username, password} = req.body

    //check if username already exists in db
    const existingUser = await getUserByUsername(username)
    if (existingUser){
        return res.status(400).send(JSON.stringify({'message':'Username already exists.'}))
    }

    // salt and hash password
    const hashedPassword = await hashPassword(password);

    //store hashed password in db
    const lastID = await createUser(username, hashedPassword)

    // handling of failed db row creation
    if (!lastID){
        return res.status(400).send(JSON.stringify({'message':'Unsuccesful!'}))
    }

    return res.send(JSON.stringify({'message':'Registration succesful!'}))
})


export default router