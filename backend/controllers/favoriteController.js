const { Favorite } = require('../models')
exports.addFavorite = async (req,res,next) => {
  try {
    const { itemId, itemType } = req.body
    const exists = await Favorite.findOne({ where: { userId: req.user.id, itemId } })
    if(exists) return res.status(400).json({ message: 'Already favorite' })
    const fav = await Favorite.create({ userId: req.user.id, itemId, itemType })
    res.json({ favorite: fav })
  } catch (err) { next(err) }
}
exports.listFavorites = async (req,res,next) => {
  try {
    const favs = await Favorite.findAll({ where: { userId: req.user.id }, order: [['created_at','DESC']] })
    res.json({ favorites: favs })
  } catch (err) { next(err) }
}
exports.removeFavorite = async (req,res,next) => {
  try {
    const removed = await Favorite.destroy({ where: { id: req.params.id, userId: req.user.id } })
    if(!removed) return res.status(404).json({ message: 'Not found' })
    res.json({ success: true })
  } catch (err) { next(err) }
}
