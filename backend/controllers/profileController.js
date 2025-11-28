const { User } = require('../models')
exports.getProfile = async (req,res,next) => {
  try {
    res.json({ user: req.user })
  } catch (err) { next(err) }
}
exports.updateProfile = async (req,res,next) => {
  try {
    const { name, phone } = req.body
    const user = await User.update({ name, phone }, { where: { id: req.user.id } })
    const updated = await User.findByPk(req.user.id, { attributes: { exclude: ['password'] } })
    res.json({ user: updated })
  } catch (err) { next(err) }
}
exports.uploadAvatar = async (req,res,next) => {
  try {
    if(!req.file) return res.status(400).json({ message: 'No file' })
    await User.update({ avatar: `/uploads/${req.file.filename}` }, { where: { id: req.user.id } })
    const updated = await User.findByPk(req.user.id, { attributes: { exclude: ['password'] } })
    res.json({ user: updated })
  } catch (err) { next(err) }
}
