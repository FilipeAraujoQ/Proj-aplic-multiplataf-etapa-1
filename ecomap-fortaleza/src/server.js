require('dotenv').config()

const express = require('express')
const cors = require('cors')
const path = require('path')
const fs = require('fs')

const app = express()

app.use(cors())
app.use(express.json())


const uploadsDir = path.join(__dirname, '../uploads')

if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true })
}

app.use('/uploads', express.static(uploadsDir))

console.log('USUARIO:', process.env.DB_USER)
console.log('SENHA:', process.env.DB_PASSWORD)

const userRoutes = require('./routes/userRoutes')
app.use('/users', userRoutes)

const denunciaRoutes = require('./routes/denunciaRoutes')
app.use('/denuncias', denunciaRoutes)

app.get('/', (req, res) => {
    res.send('FUNFOU')
})

app.post('/teste-login', (req, res) => {
    res.send('rota login funcionando')
})

const authMiddleware = require('./middlewares/authMiddleware')

app.get('/perfil', authMiddleware, (req, res) => {
    res.json({
        message: 'Acesso autorizado',
        usuario: req.user
    })
})

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`)
})