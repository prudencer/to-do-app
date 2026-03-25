/** only accept JSON requests for DELETE & GET requests - extra security*/
module.exports = (req, res, next) => {
  if (req.method === 'GET' || req.method === 'DELETE') {
    return next();
  }

  if (!req.is('application/json')) {
    return res
      .status(415)
      .json({ message: 'Only application/json content type is allowed.' });
  }

  next();
};