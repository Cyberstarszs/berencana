const { Booking } = require('../models')
exports.createBooking = async (req,res,next) => {
  try {
    const { title, description, date } = req.body
    const booking = await Booking.create({ userId: req.user.id, title, description, date })
    res.json({ booking })
  } catch (err) { next(err) }
}
exports.listBookings = async (req,res,next) => {
  try {
    const bookings = await Booking.findAll({ where: { userId: req.user.id }, order: [['created_at','DESC']] })
    res.json({ bookings })
  } catch (err) { next(err) }
}
exports.getBooking = async (req,res,next) => {
  try {
    const booking = await Booking.findOne({ where: { id: req.params.id, userId: req.user.id } })
    if(!booking) return res.status(404).json({ message: 'Not found' })
    res.json({ booking })
  } catch (err) { next(err) }
}
exports.updateBooking = async (req,res,next) => {
  try {
    await Booking.update(req.body, { where: { id: req.params.id, userId: req.user.id } })
    const booking = await Booking.findOne({ where: { id: req.params.id, userId: req.user.id } })
    if(!booking) return res.status(404).json({ message: 'Not found' })
    res.json({ booking })
  } catch (err) { next(err) }
}
exports.deleteBooking = async (req,res,next) => {
  try {
    const deleted = await Booking.destroy({ where: { id: req.params.id, userId: req.user.id } })
    if(!deleted) return res.status(404).json({ message: 'Not found' })
    res.json({ success: true })
  } catch (err) { next(err) }
}
