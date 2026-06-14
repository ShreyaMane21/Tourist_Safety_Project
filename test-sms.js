require('dotenv').config();
const { sendSMS } = require('./utils/twilio');

// Test sending to an emergency contact number
sendSMS('7822073191', 'TEST: Emergency alert system check. Please ignore.').then(r => {
  console.log('Result:', r);
  process.exit(0);
});