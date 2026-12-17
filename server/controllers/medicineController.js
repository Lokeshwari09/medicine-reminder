const mongoose = require('mongoose');
const Medicine = require('../models/Medicine');
const httpError = require('../utils/httpError');

const FIELDS = ['name', 'dosage', 'date', 'time', 'notes', 'status'];

// Copy only allowed fields. "user" is never taken from the request body.
function pickFields(body = {}) {
  const data = {};
  for (const field of FIELDS) {
    if (body[field] !== undefined) data[field] = body[field];
  }

  // Reject impossible dates such as 2026-02-31
  if (data.date !== undefined && data.date !== '') {
    const value = String(data.date);
    const parsed = new Date(`${value}T00:00:00.000Z`);
    const valid =
      /^\d{4}-\d{2}-\d{2}$/.test(value) &&
      !Number.isNaN(parsed.getTime()) &&
      parsed.toISOString().startsWith(value);

    if (!valid) throw httpError(400, 'Date must be a real date in YYYY-MM-DD format');
    data.date = parsed;
  }

  return data;
}

// Matching on both id and owner means one user can never touch another user's medicine
function ownedBy(req) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    throw httpError(404, 'Medicine not found');
  }
  return { _id: req.params.id, user: req.userId };
}

function sendMedicine(res, medicine) {
  if (!medicine) throw httpError(404, 'Medicine not found');
  res.json(medicine);
}

async function getMedicines(req, res) {
  const medicines = await Medicine.find({ user: req.userId }).sort({ date: 1, time: 1 });
  res.json(medicines);
}

async function getMedicine(req, res) {
  sendMedicine(res, await Medicine.findOne(ownedBy(req)));
}

async function createMedicine(req, res) {
  const medicine = await Medicine.create({ ...pickFields(req.body), user: req.userId });
  res.status(201).json(medicine);
}

async function updateMedicine(req, res) {
  const medicine = await Medicine.findOne(ownedBy(req));
  if (!medicine) throw httpError(404, 'Medicine not found');

  medicine.set(pickFields(req.body));
  await medicine.save(); // runs the schema validation

  res.json(medicine);
}

async function markTaken(req, res) {
  const medicine = await Medicine.findOneAndUpdate(
    ownedBy(req),
    { status: 'Taken' },
    { returnDocument: 'after' }
  );
  sendMedicine(res, medicine);
}

async function deleteMedicine(req, res) {
  const medicine = await Medicine.findOneAndDelete(ownedBy(req));
  if (!medicine) throw httpError(404, 'Medicine not found');
  res.json({ message: 'Medicine deleted' });
}

module.exports = {
  getMedicines,
  getMedicine,
  createMedicine,
  updateMedicine,
  markTaken,
  deleteMedicine,
};
