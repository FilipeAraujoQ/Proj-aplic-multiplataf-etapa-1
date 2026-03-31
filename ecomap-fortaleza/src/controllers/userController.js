const pool = require('../config/database')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

exports.register = async (req, res) => {
    const { nome, email, senha } = req.body

    try {
        const senhaHash = await bcrypt.hash(senha, 10)

        const result = await pool.query(
            'INSERT INTO usuarios (nome, email, senha) VALUES ($1, $2, $3) RETURNING *',
            [nome, email, senhaHash]
        )

        res.json(result.rows[0])
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}


exports.login = async (req, res) => {
    const { email, senha } = req.body

    try {
        const result = await pool.query(
            'SELECT * FROM usuarios WHERE email = $1',
            [email]
        )

        if (result.rows.length === 0) {
            return res.status(401).json({ error: 'Usuário não encontrado' })
        }

        const usuario = result.rows[0]

        const senhaValida = await bcrypt.compare(senha, usuario.senha)

        if (!senhaValida) {
            return res.status(401).json({ error: 'Senha inválida' })
        }

        const token = jwt.sign(
            { id: usuario.id, email: usuario.email },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        )

        res.json({
            message: 'Login realizado com sucesso',
            token
        })

    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}