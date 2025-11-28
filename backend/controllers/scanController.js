exports.scanCode = async (req,res,next) => {
  try {
    const { code } = req.body
    res.json({ valid: true, code })
  } catch (err) { next(err) }
}
