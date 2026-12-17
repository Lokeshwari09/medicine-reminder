const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const httpError = require('../utils/httpError');

// Token + public user details (the password hash is never returned)
function authResponse(user) {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
  return { token, user: { id: user._id, name: user.name, email: user.email } };
}

// Accept only strings, so objects like {"$ne": null} cannot reach a database query
const text = (value) => (typeof value === 'string' ? value : '');

async function register(req, res) {
  const body = req.body || {};
  const name = text(body.name).trim();
  const email = text(body.email).trim().toLowerCase();
  const password = text(body.password);

  if (!name || !email || !password) {
    throw httpError(400, 'Name, email and password are required');
  }
  if (password.length < 6) {
    throw httpError(400, 'Password must be at least 6 characters');
  }
  if (await User.findOne({ email })) {
    throw httpError(409, 'This email is already registered');
  }

  const hash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hash });

  res.status(201).json(authResponse(user));
}

async function login(req, res) {
  const body = req.body || {};
  const email = text(body.email).trim().toLowerCase();
  const password = text(body.password);

  if (!email || !password) {
    throw httpError(400, 'Email and password are required');
  }

  const user = await User.findOne({ email });
  const matches = user && (await bcrypt.compare(password, user.password));

  // Same message for both cases, so nobody can find out which emails exist
  if (!matches) {
    throw httpError(401, 'Invalid email or password');
  }

  res.json(authResponse(user));
}

module.exports = { register, login };
