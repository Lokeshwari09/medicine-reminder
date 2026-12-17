// Express 5 sends errors thrown inside async functions here automatically
function errorHandler(error, req, res, next) {
  if (error.name === 'ValidationError') {
    const message = Object.values(error.errors)
      .map((e) => (e.name === 'CastError' ? `Invalid ${e.path}` : e.message))
      .join(', ');
    return res.status(400).json({ message });
  }

  // MongoDB duplicate key (email already used)
  if (error.code === 11000) {
    return res.status(409).json({ message: 'This email is already registered' });
  }

  const status = error.status || 500;
  if (status === 500) console.error(error);

  res.status(status).json({
    message: status === 500 ? 'Something went wrong on the server' : error.message,
  });
}

module.exports = errorHandler;
