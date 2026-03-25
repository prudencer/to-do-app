/** middleware to verify username ends with @gmail.com on login & register */
module.exports = (req, res, next) => {
  const { username } = req.body;

  if (!username || !username.toLowerCase().endsWith('@gmail.com')) {
    return res.status(403).json({ 
        message: 'Only usernames ending with @gmail.com are allowed.' 
    });
  }

  next();
};