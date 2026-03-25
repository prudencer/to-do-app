/** middleware for gmail user only for protected routes */
module.exports = (req, res, next) => {
  if (!req.user?.username || !req.user.username.toLowerCase().endsWith('@gmail.com')) {
    return res.status(403).json({ message: 'Forbidden. Gmail users only.' });
  }

  next();
};