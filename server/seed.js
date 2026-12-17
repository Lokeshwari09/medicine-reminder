// Creates a test login with sample medicines dated today: npm run seed
require('dotenv').config({ quiet: true });
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const connectDB = require('./config/db');
const User = require('./models/User');
const Medicine = require('./models/Medicine');

const DEMO = { name: 'Demo User', email: 'demo@example.com', password: 'Demo@123' };

// A time "minutes" away from now, kept inside today
function timeFromNow(minutes) {
  const now = new Date();
  const total = Math.min(1439, Math.max(0, now.getHours() * 60 + now.getMinutes() + minutes));
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;
}

async function seed() {
  await connectDB();

  let user = await User.findOne({ email: DEMO.email });
  if (!user) {
    user = await User.create({ ...DEMO, password: await bcrypt.hash(DEMO.password, 10) });
  }

  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const today = new Date(`${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T00:00:00.000Z`);

  // Replaces only the demo user's medicines
  await Medicine.deleteMany({ user: user._id });
  await Medicine.insertMany(
    [
      { name: 'Sample Vitamin D', dosage: '1 tablet', time: timeFromNow(-240), status: 'Taken', notes: 'after breakfast' },
      { name: 'Sample Tablet A', dosage: '1 tablet', time: timeFromNow(-120), notes: 'after food' },
      { name: 'Sample Syrup B', dosage: '5 ml', time: timeFromNow(-5), notes: 'shake well' },
      { name: 'Sample Capsule C', dosage: '1 capsule', time: timeFromNow(120), notes: 'with water' },
    ].map((medicine) => ({ ...medicine, date: today, user: user._id }))
  );

  console.log(`Seeded. Login: ${DEMO.email} / ${DEMO.password}`);
}

seed()
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
