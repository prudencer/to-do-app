/** verify task text exists and enforce character lenght to max 140 */
module.exports = (req, res, next) => {
  const { text } = req.body;

  if (typeof text !== 'string' || !text.trim()) {
    return res.status(400).json({ message: 'Task text is required.' });
  }

  if (text.trim().length > 140) {
    return res.status(400).json({ message: 'Task cannot exceed 140 characters.' });
  }

  next();
};