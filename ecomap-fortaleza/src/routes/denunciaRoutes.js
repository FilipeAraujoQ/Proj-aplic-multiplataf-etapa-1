const express = require('express')
const router = express.Router()

const denunciaController = require('../controllers/denunciaController')
const authMiddleware = require('../middlewares/authMiddleware')
const upload = require('../config/upload')

router.post('/', authMiddleware, upload.single('imagem'), denunciaController.create) 
router.get('/', denunciaController.getAll)

module.exports = router