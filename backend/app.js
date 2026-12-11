import express from 'express'
import cors from 'cors'
import { initDB } from './utils.js'
import login from './paths/login.js'
import register from './paths/register.js'
import auth from './paths/auth-code.js'


await initDB()
const app = express()

app.use(
    cors({
        origin: process.env.CLIENT_URL,
        credentials: true,
    })
)

// olu added next line, parses incoming JSON requests bodies
app.use(express.json())

app.get('/', (req, res) => {
    const message = 'WELCOME TO PROJECT MFA!'
    console.log(message)
    res.send(message)
})


app.use('/api/login', login)
app.use('/api/register', register)
app.use('/api/auth', auth)


app.listen(3000)