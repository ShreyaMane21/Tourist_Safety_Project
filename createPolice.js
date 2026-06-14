require('dotenv').config();
const mongoose = require('mongoose');
const Tourist  = require('./models/Tourist');

async function createPolice() {
  const uri = process.env.MONGODB_URI || process.env.MONGO_URI;
  await mongoose.connect(uri);
  console.log('✅ MongoDB connected');

  // Delete old broken police user if exists
  await Tourist.deleteOne({ email: 'police@safetourist.com' });
  console.log('🗑️  Removed old police user (if any)');

  // Let the model's pre('save') hook hash the password — don't hash manually
  const user = new Tourist({
    name:              'Police Officer',
    email:             'police@safetourist.com',
    password:          'Police@1234',   // plain text — model will auto-hash it
    phone:             process.env.TEST_PHONE_NUMBER || '+917058384919',
    nationality:       'Indian',
    role:              'police',
    digitalId:         'POLICE-001',
    isProfileComplete: true,
  });

  await user.save(); // pre('save') will hash the password here

  console.log('✅ Police user created!');
  console.log('   Email   : police@safetourist.com');
  console.log('   Password: Police@1234');
  await mongoose.disconnect();
  process.exit(0);
}

createPolice().catch(err => { console.error('❌ Error:', err.message); process.exit(1); });