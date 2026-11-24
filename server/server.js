import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { CDGI_ROUTES, CDGI_BUSES, CDGI_ALL_STOPS, CDGI_TRANSIT_STATS, searchTransitStops } from '../src/data/transitDatabase.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-memory state for live demo interactivity
let busesState = [...CDGI_BUSES];
let routesState = [...CDGI_ROUTES];
let alertsState = [
  { id: 1, title: 'Bus #4 (MR. NATTHU SINGH) reached CDGI Main Gate', type: 'info', time: '2 mins ago', color: 'green' },
  { id: 2, title: 'Advisory: Khandwa Road Construction - 5 min delay expected', type: 'warning', time: '12 mins ago', color: 'orange' },
  { id: 3, title: 'Route 1 (MR. SUMIT) Morning Transit on schedule', type: 'success', time: '25 mins ago', color: 'green' }
];

let studentsState = [
  { id: 1, studentId: 'CDGI1001', name: 'Riya Sharma', department: 'CSE - 2nd Year', route: 'Route 6', bus: 'Bus #6', stop: 'Palasia', status: 'Boarded' },
  { id: 2, studentId: 'CDGI1002', name: 'Aarav Patel', department: 'IT - 3rd Year', route: 'Route 1', bus: 'Bus #1', stop: 'Shikshak Nagar', status: 'Boarded' },
  { id: 3, studentId: 'CDGI1003', name: 'Ananya Jain', department: 'ECE - 1st Year', route: 'Route 4', bus: 'Bus #4', stop: 'Aerodrum Thana', status: 'Waiting' },
  { id: 4, studentId: 'CDGI1004', name: 'Harsh Gawde', department: 'AI & DS - 3rd Year', route: 'Route 1', bus: 'Bus #1', stop: 'Gandhi Nagar', status: 'Boarded' },
  { id: 5, studentId: 'CDGI1005', name: 'Vikram Singh', department: 'ME - 4th Year', route: 'Route 2', bus: 'Bus #2', stop: 'Banganga Thana', status: 'Waiting' },
  { id: 6, studentId: 'CDGI1006', name: 'Pooja Verma', department: 'CSE - 2nd Year', route: 'Route 1', bus: 'Bus #1', stop: 'Hospital', status: 'Waiting' }
];

// 1. Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    system: 'CampusRide CDGI Transit Core API',
    version: '2.0.0',
    totalRoutes: routesState.length,
    totalStops: CDGI_ALL_STOPS.length,
    timestamp: new Date().toISOString()
  });
});

// 2. Routes Endpoints
app.get('/api/routes', (req, res) => {
  res.json({
    success: true,
    count: routesState.length,
    data: routesState
  });
});

app.get('/api/routes/:id', (req, res) => {
  const routeId = parseInt(req.params.id, 10);
  const route = routesState.find(r => r.id === routeId || r.routeNumber === routeId);
  if (!route) {
    return res.status(404).json({ success: false, message: `Route ${req.params.id} not found` });
  }
  res.json({ success: true, data: route });
});

// 3. Buses & Live Fleet Endpoints
app.get('/api/buses', (req, res) => {
  res.json({
    success: true,
    count: busesState.length,
    data: busesState
  });
});

app.get('/api/buses/:id', (req, res) => {
  const busId = parseInt(req.params.id, 10);
  const bus = busesState.find(b => b.id === busId);
  if (!bus) {
    return res.status(404).json({ success: false, message: `Bus with id ${req.params.id} not found` });
  }
  res.json({ success: true, data: bus });
});

app.post('/api/buses/:id/location', (req, res) => {
  const busId = parseInt(req.params.id, 10);
  const { location, status, lat, lng } = req.body;
  const bus = busesState.find(b => b.id === busId);
  if (!bus) {
    return res.status(404).json({ success: false, message: 'Bus not found' });
  }
  if (location) bus.location = location;
  if (status) bus.status = status;
  if (lat) bus.lat = lat;
  if (lng) bus.lng = lng;
  bus.lastUpdated = new Date().toLocaleTimeString();

  res.json({ success: true, message: 'Bus location updated', data: bus });
});

// 4. Stops & Search Endpoints (386+ Stops)
app.get('/api/stops', (req, res) => {
  const limit = parseInt(req.query.limit, 10) || 100;
  res.json({
    success: true,
    total: CDGI_ALL_STOPS.length,
    data: CDGI_ALL_STOPS.slice(0, limit)
  });
});

app.get('/api/stops/search', (req, res) => {
  const query = req.query.q || '';
  const results = searchTransitStops(query);
  res.json({
    success: true,
    query,
    count: results.length,
    data: results
  });
});

// 5. Students & Passenger Manifest
app.get('/api/students', (req, res) => {
  res.json({
    success: true,
    count: studentsState.length,
    data: studentsState
  });
});

app.post('/api/students/:id/board', (req, res) => {
  const studentId = parseInt(req.params.id, 10);
  const student = studentsState.find(s => s.id === studentId);
  if (!student) {
    return res.status(404).json({ success: false, message: 'Student not found' });
  }
  student.status = student.status === 'Boarded' ? 'Waiting' : 'Boarded';
  res.json({ success: true, message: `Student status updated to ${student.status}`, data: student });
});

// 6. Fleet Stats
app.get('/api/stats', (req, res) => {
  res.json({
    success: true,
    data: {
      ...CDGI_TRANSIT_STATS,
      activeBuses: busesState.filter(b => b.status === 'On Time').length,
      delayedBuses: busesState.filter(b => b.status === 'Delayed').length,
      totalCapacity: routesState.reduce((acc, r) => acc + (r.capacity || 42), 0)
    }
  });
});

// 7. Alerts & Dispatch
app.get('/api/alerts', (req, res) => {
  res.json({ success: true, data: alertsState });
});

app.post('/api/alerts', (req, res) => {
  const { title, type, minutes, reason } = req.body;
  if (!title) {
    return res.status(400).json({ success: false, message: 'Title is required' });
  }
  const newAlert = {
    id: Date.now(),
    title,
    type: type || 'info',
    detail: reason ? `${reason} • Delay: ${minutes || 5} mins` : 'Broadcast to campus',
    time: 'Just now',
    color: type === 'emergency' ? 'red' : type === 'warning' ? 'orange' : 'green'
  };
  alertsState.unshift(newAlert);
  res.status(201).json({ success: true, message: 'Alert broadcasted successfully', data: newAlert });
});

// 8. Simple Authentication
app.post('/api/auth/login', (req, res) => {
  const { email, password, role } = req.body;
  const cleanEmail = (email || '').toLowerCase().trim();

  // Smart role mapping
  if (role === 'admin' || cleanEmail.includes('admin')) {
    return res.json({
      success: true,
      user: {
        id: 1,
        name: 'CDGI Administrator',
        email: cleanEmail || 'admin@cdgi.edu.in',
        role: 'admin',
        department: 'Operations & Fleet Control',
        avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80'
      }
    });
  }

  if (role === 'driver' || cleanEmail.includes('driver')) {
    return res.json({
      success: true,
      user: {
        id: 2,
        name: 'MR. SUMIT',
        email: cleanEmail || 'driver@cdgi.edu.in',
        role: 'driver',
        busNumber: 'Bus #1',
        route: 'Route 1',
        phone: '+91 9826014120',
        avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
      }
    });
  }

  // Default Student
  res.json({
    success: true,
    user: {
      id: 3,
      name: 'Harsh Gawde',
      email: cleanEmail || 'student@cdgi.edu.in',
      role: 'student',
      branch: 'AI & DS',
      year: '3rd Year',
      preferredStop: 'CDGI Main Gate',
      assignedRoute: 'Route 1',
      avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80'
    }
  });
});

// 9. User & System Settings
let userSettingsState = {
  theme: 'light',
  arrivalAlertWindow: '5 mins',
  notifyParent: true,
  parentPhone: '+91 98260 99999',
  smsEnabled: true,
  pushEnabled: true,
  soundEnabled: true,
  geofenceRadius: '100m',
  gpsInterval: '3s',
  speedLimit: 40
};

app.get('/api/settings', (req, res) => {
  res.json({ success: true, data: userSettingsState });
});

app.post('/api/settings', (req, res) => {
  userSettingsState = { ...userSettingsState, ...req.body };
  res.json({ success: true, message: 'Settings saved successfully', data: userSettingsState });
});

// 10. Serve Full React Frontend from Node.js Express Server
const distPath = path.join(__dirname, '../dist');
app.use(express.static(distPath));

// Fallback to React index for SPA client routes
app.use((req, res) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ success: false, error: 'Endpoint not found' });
  }
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 CDGI CampusRide API Server running on port ${PORT}`);
  console.log(`📍 Serving official dataset: ${CDGI_ROUTES.length} routes, ${CDGI_ALL_STOPS.length} stops`);
});
