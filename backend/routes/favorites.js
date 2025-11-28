const express = require('express')
const router = express.Router()
const auth = require('../middleware/authMiddleware')
const { addFavorite, listFavorites, removeFavorite } = require('../controllers/favoriteController')
router.post('/', auth, addFavorite)
router.get('/', auth, listFavorites)
router.delete('/:id', auth, removeFavorite)
module.exports = router
