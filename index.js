// require('dotenv').config();
// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const helmet = require('helmet');
// const morgan = require('morgan');
// const http = require('http');
// const { Server } = require('socket.io');

// const authRoutes = require('./routes/auth');
// const touristRoutes = require('./routes/tourist');
// const alertRoutes = require('./routes/alerts');
// const dashboardRoutes = require('./routes/dashboard');
// const geofenceRoutes = require('./routes/geofence');
// const blockchainRoutes = require('./routes/blockchain');
// const efirRoutes = require('./routes/efir');
// const emergencyCallRoutes = require('./routes/emergencyCalls');
// const overpassRoutes = require('./routes/overpass');

// const app = express();
// const server = http.createServer(app);
// const io = new Server(server, {
//   cors: { origin: '*', methods: ['GET', 'POST'] }
// });

// // Middleware
// app.use(helmet());
// app.use(cors());
// app.use(morgan('dev'));
// app.use(express.json());

// // Socket.io for real-time
// io.on('connection', (socket) => {
//   console.log('Client connected:', socket.id);

//   socket.on('tourist:location', (data) => {
//     io.emit('dashboard:location_update', data);
//   });

//   socket.on('tourist:panic', (data) => {
//     io.emit('dashboard:panic_alert', data);
//     console.log('PANIC ALERT:', data);
//   });

//   socket.on('disconnect', () => {
//     console.log('Client disconnected:', socket.id);
//   });
// });

// app.set('io', io);

// // Routes
// app.use('/api/auth', authRoutes);
// app.use('/api/tourists', touristRoutes);
// app.use('/api/alerts', alertRoutes);
// app.use('/api/dashboard', dashboardRoutes);
// app.use('/api/geofence', geofenceRoutes);
// app.use('/api/blockchain', blockchainRoutes);
// app.use('/api/efir', efirRoutes);
// app.use('/api/emergency-calls', emergencyCallRoutes);
// app.use('/api/overpass', overpassRoutes);

// // Health check
// app.get('/api/health', (req, res) => res.json({ status: 'OK', timestamp: new Date() }));

// // DB Connection
// mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/tourist_safety')
//   .then(() => console.log('MongoDB connected'))
//   .catch(err => console.error('MongoDB error:', err));

// const PORT = process.env.PORT || 5002;
// server.listen(PORT, () => console.log(`Server running on port ${PORT}`));


// server/index.js
// CHANGE: Added 2 lines for overpass proxy route. Everything else is unchanged.

require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const http = require('http');
const { Server } = require('socket.io');

const authRoutes = require('./routes/auth');
const touristRoutes = require('./routes/tourist');
const alertRoutes = require('./routes/alerts');
const dashboardRoutes = require('./routes/dashboard');
const geofenceRoutes = require('./routes/geofence');
const blockchainRoutes = require('./routes/blockchain');
const efirRoutes = require('./routes/efir');
const emergencyCallRoutes = require('./routes/emergencyCalls');
const overpassRoutes = require('./routes/overpass'); // ← NEW LINE ADDED

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*', methods: ['GET', 'POST'] }
});

// Global Error Handlers to prevent silent crashes
process.on('uncaughtException', (err) => {
  console.error('💥 UNCAUGHT EXCEPTION!', err.name, err.message, err.stack);
});

process.on('unhandledRejection', (err) => {
  console.error('💥 UNHANDLED REJECTION!', err.name, err.message, err.stack);
});

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Socket.io for real-time
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  socket.on('tourist:location', (data) => {
    io.emit('dashboard:location_update', data);
  });

  socket.on('tourist:panic', (data) => {
    io.emit('dashboard:panic_alert', data);
    console.log('PANIC ALERT:', data);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

app.set('io', io);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/tourists', touristRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/geofence', geofenceRoutes);
app.use('/api/blockchain', blockchainRoutes);
app.use('/api/efir', efirRoutes);
app.use('/api/emergency-calls', emergencyCallRoutes);
app.use('/api/overpass', overpassRoutes);

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'OK', timestamp: new Date() }));

// DB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/tourist_safety')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB error:', err));

const PORT = process.env.PORT || 5002;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📡 WebSocket ready on ws://localhost:${PORT}`);
});
