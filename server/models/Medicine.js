const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Medicine name is required'],
      trim: true,
      maxlength: [100, 'Medicine name is too long'],
    },
    dosage: {
      type: String,
      required: [true, 'Dosage is required'],
      trim: true,
      maxlength: [50, 'Dosage is too long'],
    },
    // Calendar date, saved as midnight UTC (for example 2026-12-16T00:00:00.000Z)
    date: {
      type: Date,
      required: [true, 'Date is required'],
    },
    // 24-hour clock, "HH:mm"
    time: {
      type: String,
      required: [true, 'Time is required'],
      match: [/^([01]\d|2[0-3]):[0-5]\d$/, 'Time must be in HH:mm format'],
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [200, 'Notes cannot be longer than 200 characters'],
      default: '',
    },
    status: {
      type: String,
      enum: { values: ['Pending', 'Taken'], message: 'Status must be Pending or Taken' },
      default: 'Pending',
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Medicine', medicineSchema);
