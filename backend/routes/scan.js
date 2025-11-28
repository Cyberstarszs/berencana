const express = require('express')
const router = express.Router()
const auth = require('../middleware/authMiddleware')
const { scanCode } = require('../controllers/scanController')
router.post('/', auth, scanCode)
module.exports = router
