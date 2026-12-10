import express from 'express'
import './db/database.js'
import login from './paths/login.js'
import register from './paths/register.js'
import auth from './paths/auth-code.js'

const app = express()
// olu added next line, parses incoming JSON requests bodies
app.use(express.json())

app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', 'http://localhost:5173')
    res.header('Access-Control-Allow-Credentials', 'true')
    res.header('Access-Control-Allow-Headers', 'Content-Type')
    res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
    if (req.method === 'OPTIONS') return res.sendStatus(200)
    next()
})

app.get('/', (req, res) => {
    const message = 'WELCOME TO PROJECT MFA!'
    console.log(message)
    res.send(message)
})

app.use('/api/login', login)
app.use('/api/register', register)
app.use('/api/auth', auth)

app.listen(3000, () => console.log('Server running on http://localhost:3000'))