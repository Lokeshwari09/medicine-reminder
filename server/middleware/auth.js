const jwt = require('jsonwebtoken');
const httpError = require('../utils/httpError');

// Allows the request only if it has a valid "Authorization: Bearer <token>" header
function protect(req, res, next) {
  const [type, token] = (req.headers.authorization || '').split(' ');

  if (type !== 'Bearer' || !token) {
    throw httpError(401, 'Please log in to continue');
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = payload.id;
  } catch {
    throw httpError(401, 'Your session has expired. Please log in again');
  }

  next();
}

module.exports = protect;
