import { fileURLToPath } from 'node:url'

process.loadEnvFile(fileURLToPath(new URL('./.env', import.meta.url)))

import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import './db/database.js'
// import { getUserByUsername, getAll } from './db/queries.js'
import login from './paths/login.js'
import register from './paths/register.js'
import auth from './paths/auth.js'

const app = express()

app.use(
    cors({
        origin: process.env.CLIENT_URL,
        credentials: true,
    })
)

// olu added next line, parses incoming JSON requests bodies
app.use(express.json())
app.use(cookieParser())

app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', process.env.CLIENT_URL)
    res.header('Access-Control-Allow-Credentials', 'true')
    res.header('Access-Control-Allow-Headers', 'Content-Type')
    res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
    if (req.method === 'OPTIONS') return res.sendStatus(200)
    next()
})

// app.get('/', async (req, res) => {
//     const rows = await getAll()
//     console.log(rows)
//     res.send(rows)
// })

// app.get('/users/:userId', async (req, res) => {
//     const message = 'WELCOME TO PROJECT MFA!'
//     const {userId} = req.params
//     const userRow = await getUserByUsername(userId)
//     console.log(userRow)
//     res.send(userRow)
// })

app.use('/api/login', login)
app.use('/api/register', register)
app.use('/api/auth', auth)

app.listen(3000, () => console.log('Server running on http://localhost:3000'))