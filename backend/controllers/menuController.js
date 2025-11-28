const { MenuItem } = require('../models')
exports.listMenu = async (req,res,next) => {
  try {
    const items = await MenuItem.findAll({ order: [['created_at','DESC']] })
    res.json({ items })
  } catch (err) { next(err) }
}
exports.getMenuItem = async (req,res,next) => {
  try {
    const item = await MenuItem.findByPk(req.params.id)
    if(!item) return res.status(404).json({ message: 'Not found' })
    res.json({ item })
  } catch (err) { next(err) }
}
exports.createMenuItem = async (req,res,next) => {
  try {
    const { name, description, price } = req.body
    const image = req.file ? `/uploads/${req.file.filename}` : null
    const item = await MenuItem.create({ name, description, price, image })
    res.json({ item })
  } catch (err) { next(err) }
}
exports.updateMenuItem = async (req,res,next) => {
  try {
    const data = req.body
    if(req.file) data.image = `/uploads/${req.file.filename}`
    await MenuItem.update(data, { where: { id: req.params.id } })
    const item = await MenuItem.findByPk(req.params.id)
    if(!item) return res.status(404).json({ message: 'Not found' })
    res.json({ item })
  } catch (err) { next(err) }
}
exports.deleteMenuItem = async (req,res,next) => {
  try {
    const deleted = await MenuItem.destroy({ where: { id: req.params.id } })
    if(!deleted) return res.status(404).json({ message: 'Not found' })
    res.json({ success: true })
  } catch (err) { next(err) }
}
