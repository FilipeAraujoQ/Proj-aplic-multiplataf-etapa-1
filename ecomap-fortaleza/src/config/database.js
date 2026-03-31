const { Pool } = require('pg')
require('dotenv').config()

const pool = new Pool({
    user: 'appuser',
    host: 'localhost',
    database: 'ecomap',
    password: 'clash',
    port: 5432,
})

module.exports = pool