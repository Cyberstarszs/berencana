const jwt = require('jsonwebtoken')
const { User } = require('../models')
module.exports = async function(req,res,next){
  const auth = req.headers.authorization
  if(!auth || !auth.startsWith('Bearer ')) return res.status(401).json({ message: 'Unauthorized' })
  const token = auth.split(' ')[1]
  try{
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findByPk(decoded.id, { attributes: { exclude: ['password'] } })
    if(!user) return res.status(401).json({ message: 'Unauthorized' })
    req.user = user
    next()
  }catch(err){
    return res.status(401).json({ message: 'Invalid token' })
  }
}
