require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Tourist = require('./models/Tourist');
const Geofence = require('./models/Geofence');
const { generateDigitalId, logTouristRegistration } = require('./utils/blockchain');
const { v4: uuidv4 } = require('uuid');

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/tourist_safety';

const seed = async () => {
  await mongoose.connect(MONGO_URI);
  console.log('✓ Connected:', MONGO_URI);

  await Tourist.deleteMany({});
  await Geofence.deleteMany({});
  console.log('✓ Cleared existing data');

  const pw = await bcrypt.hash('password123', 12);

  const users = [
    { name:'Demo Tourist', email:'tourist@demo.com', password:pw, phone:'+919876543210', nationality:'Indian', passportNumber:'J1234567', role:'tourist', status:'active', safetyScore:92, isProfileComplete:true, visitValidFrom:new Date('2026-01-01'), visitValidUntil:new Date('2026-12-31'), entryPoint:'Airport', emergencyContacts:[{name:'Jane Doe',phone:'+919876543211',relation:'Spouse',email:'jane@demo.com'}], tripItinerary:[{location:'Guwahati',arrivalDate:new Date('2026-04-01'),departureDate:new Date('2026-04-05'),accommodation:'Hotel Brahmaputra'},{location:'Shillong',arrivalDate:new Date('2026-04-05'),departureDate:new Date('2026-04-10'),accommodation:'Pine View Resort'}], currentLocation:{lat:26.1445,lng:91.7362,timestamp:new Date(),address:'Guwahati, Assam'} },
    { name:'Admin Officer',   email:'admin@demo.com',   password:pw, phone:'+911234567890', nationality:'Indian', role:'admin',       status:'active', isProfileComplete:true },
    { name:'Inspector Sharma',email:'police@demo.com',  password:pw, phone:'+911234567891', nationality:'Indian', role:'police',      status:'active', isProfileComplete:true },
    { name:'Tourism Officer', email:'tourism@demo.com', password:pw, phone:'+911234567892', nationality:'Indian', role:'tourism_dept',status:'active', isProfileComplete:true },
    { name:'John Smith',  email:'john@demo.com', password:pw, phone:'+12025551234', nationality:'American', passportNumber:'US987654', role:'tourist', status:'active', safetyScore:78, isProfileComplete:true, visitValidFrom:new Date('2026-03-15'), visitValidUntil:new Date('2026-05-15'), entryPoint:'Airport', emergencyContacts:[{name:'Mary Smith',phone:'+12025551235',relation:'Wife',email:'mary@demo.com'}], currentLocation:{lat:25.5788,lng:91.8933,timestamp:new Date(),address:'Shillong, Meghalaya'} },
    { name:'Yuki Tanaka', email:'yuki@demo.com',  password:pw, phone:'+819012345678', nationality:'Japanese', passportNumber:'JP456123', role:'tourist', status:'distress', safetyScore:45, isProfileComplete:true, visitValidFrom:new Date('2026-04-10'), visitValidUntil:new Date('2026-04-30'), entryPoint:'Land Checkpost', emergencyContacts:[{name:'Kenji Tanaka',phone:'+819012345679',relation:'Father',email:'kenji@demo.com'}], currentLocation:{lat:26.5775,lng:93.1745,timestamp:new Date(),address:'Kaziranga, Assam'} },
  ];

  for (const u of users) {
    const t = new Tourist(u);
    t.digitalId = t.role === 'tourist' ? generateDigitalId(t) : 'AUTH-' + uuidv4().slice(0,6).toUpperCase();
    await t.save();
    if (t.role === 'tourist') {
      try { const b = logTouristRegistration(t); t.blockchainHash = b.hash; await t.save(); } catch {}
    }
    console.log('  ✓', u.name, '|', t.role, '|', u.email, '|', t.digitalId);
  }

  const geofences = [
    { name:'Kaziranga Restricted Zone', type:'restricted', description:'Wildlife sanctuary', center:{lat:26.5775,lng:93.1745}, radius:3000, alertMessage:'You are entering a restricted wildlife zone.', createdBy:'Admin' },
    { name:'Indo-China Border Zone',    type:'restricted', description:'Sensitive border area', center:{lat:27.4728,lng:94.9120}, radius:10000, alertMessage:'WARNING: Approaching restricted border zone.', createdBy:'Admin' },
    { name:'Cherrapunji Caves',         type:'high_risk',  description:'Cave area — high risk', center:{lat:25.2681,lng:91.7293}, radius:2000, alertMessage:'High-risk zone. Ensure you have a guide.', createdBy:'Admin' },
    { name:'Guwahati Tourist Zone',     type:'tourist_zone', description:'Safe tourist area', center:{lat:26.1445,lng:91.7362}, radius:5000, alertMessage:'Welcome to Guwahati Tourist Zone.', createdBy:'Admin' },
    { name:'Shillong Safe Zone',        type:'safe',       description:'Monitored tourist area', center:{lat:25.5788,lng:91.8933}, radius:4000, alertMessage:'You are in a safe monitored zone.', createdBy:'Admin' },
  ];
  for (const z of geofences) { await Geofence.create(z); console.log('  ✓ Zone:', z.name); }

  console.log('\n✅ Seed complete!');
  console.log('  tourist@demo.com / password123');
  console.log('  admin@demo.com   / password123');
  console.log('  police@demo.com  / password123');
  await mongoose.disconnect();
};

seed().catch(err => { console.error('Seed failed:', err); process.exit(1); });
