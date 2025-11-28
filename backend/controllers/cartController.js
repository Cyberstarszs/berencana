const { CartItem, MenuItem } = require('../models')
exports.addToCart = async (req,res,next) => {
  try {
    const { itemId, quantity } = req.body
    const exists = await CartItem.findOne({ where: { userId: req.user.id, itemId } })
    if(exists){
      const q = quantity || 1
      await CartItem.update({ quantity: q }, { where: { id: exists.id } })
      const updated = await CartItem.findByPk(exists.id, { include: [{ model: MenuItem, as: 'MenuItem' }] })
      return res.json({ item: updated })
    }
    const ci = await CartItem.create({ userId: req.user.id, itemId, quantity: quantity || 1 })
    res.json({ item: ci })
  } catch (err) { next(err) }
}
exports.listCart = async (req,res,next) => {
  try {
    const items = await CartItem.findAll({ where: { userId: req.user.id } })
    res.json({ items })
  } catch (err) { next(err) }
}
exports.updateCartItem = async (req,res,next) => {
  try {
    await CartItem.update(req.body, { where: { id: req.params.id, userId: req.user.id } })
    const item = await CartItem.findOne({ where: { id: req.params.id, userId: req.user.id } })
    if(!item) return res.status(404).json({ message: 'Not found' })
    res.json({ item })
  } catch (err) { next(err) }
}
exports.removeCartItem = async (req,res,next) => {
  try {
    const removed = await CartItem.destroy({ where: { id: req.params.id, userId: req.user.id } })
    if(!removed) return res.status(404).json({ message: 'Not found' })
    res.json({ success: true })
  } catch (err) { next(err) }
}
exports.clearCart = async (req,res,next) => {
  try {
    await CartItem.destroy({ where: { userId: req.user.id } })
    res.json({ success: true })
  } catch (err) { next(err) }
}
