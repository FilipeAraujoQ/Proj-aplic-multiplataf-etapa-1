const pool = require('../config/database')


exports.create = async (req, res) => {
    const { titulo, descricao, bairro, rua, numero, comentario } = req.body || {}
    const usuario_id = req.user.id

    


    const imagem = req.file ? req.file.filename : null

    try {
        const result = await pool.query(
            `INSERT INTO denuncias 
            (titulo, descricao, bairro, rua, numero, comentario, imagem, usuario_id)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
            RETURNING *`,
            [titulo, descricao, bairro, rua, numero, comentario, imagem, usuario_id]
        )

        res.json(result.rows[0])
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

exports.getAll = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM denuncias')
        res.json(result.rows)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}
