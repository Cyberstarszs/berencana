const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const { User } = require('../models')
exports.register = async (req,res,next) => {
  try {
    const { name, email, password, phone } = req.body
    if(!email || !password) return res.status(400).json({ message:'Email & password required' })
    const exists = await User.findOne({ where: { email } })
    if(exists) return res.status(400).json({ message:'Email already registered' })
    const hash = await bcrypt.hash(password, 10)
    const user = await User.create({ name, email, password: hash, phone })
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN })
    res.json({ user: { id: user.id, name: user.name, email: user.email }, token })
  } catch (err) { next(err) }
}
exports.login = async (req,res,next) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ where: { email } })
    if(!user) return res.status(400).json({ message:'Invalid credentials' })
    const ok = await bcrypt.compare(password, user.password)
    if(!ok) return res.status(400).json({ message:'Invalid credentials' })
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN })
    res.json({ user: { id: user.id, name: user.name, email: user.email }, token })
  } catch (err) { next(err) }
}
exports.me = async (req,res) => {
  res.json({ user: req.user })
}
