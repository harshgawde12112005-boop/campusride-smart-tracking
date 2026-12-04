import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

let savedSettings = {
  selectedRouteId: 1,
  selectedStop: 'GANDHI NAGAR',
  alertWindow: '5 mins',
  pushEnabled: true,
  smsEnabled: true,
  parentAlerts: true
};

const starterBuses = [
  { id: 1, number: 'Bus #1', route: 'Route 1', driver: 'MR. SUMIT', status: 'On Time', etaMins: 4 },
  { id: 2, number: 'Bus #2', route: 'Route 2', driver: 'MR. JAVED', status: 'Delayed', etaMins: 9 },
  { id: 4, number: 'Bus #4', route: 'Route 4', driver: 'NATTHU SINGH', status: 'On Time', etaMins: 2 },
  { id: 6, number: 'Bus #6', route: 'Route 6', driver: 'MR. RAJESH', status: 'On Time', etaMins: 6 }
];

let notifications = [
  {
    id: 1,
    title: 'Bus #4 (City → CDGI Main Gate)',
    desc: 'Route A • 2 mins ago • 11:30 AM',
    unread: true,
    kind: 'bus',
    iconColor: 'teal',
    letter: 'A',
    target: 'Broadcast to all Students'
  },
  {
    id: 2,
    title: 'Route B maintenance',
    desc: 'Service may be affected • 1 hr ago',
    unread: true,
    kind: 'alert',
    iconColor: 'orange',
    letter: 'A',
    target: 'General Campus Alert'
  },
  {
    id: 3,
    title: 'New route added',
    desc: 'Route D • 3 hrs ago',
    unread: false,
    kind: 'info',
    iconColor: 'mint',
    letter: 'i',
    target: 'General Campus Alert'
  }
];

const demoUsers = {
  student: {
    name: 'Harsh Gawde',
    email: 'harsh_gawde@cdgi.edu.in',
    role: 'student',
    branch: 'AI & DS',
    year: '3rd Year',
    preferredStop: 'CDGI Main Gate',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80'
  },
  admin: {
    name: 'CDGI Administrator',
    email: 'admin@cdgi.edu.in',
    role: 'admin',
    department: 'CDGI Fleet Control',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80'
  },
  driver: {
    name: 'MR. SUMIT',
    email: 'driver@cdgi.edu.in',
    role: 'driver',
    busNumber: 'Bus #1',
    route: 'Route 1',
    phone: '+91 9826014120',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
  }
};

app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    service: 'campusride-api',
    uptime: Math.round(process.uptime())
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email = '', password = '', role = 'student' } = req.body || {};
  const normalizedRole = demoUsers[role] ? role : 'student';

  if (!String(email).trim() || !String(password).trim()) {
    return res.status(400).json({ ok: false, message: 'Email and password are required' });
  }

  const baseProfile = demoUsers[normalizedRole];
  const cleanEmail = String(email).trim();
  const derivedName = cleanEmail === baseProfile.email
    ? baseProfile.name
    : cleanEmail.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  res.json({
    ok: true,
    user: {
      ...baseProfile,
      email: cleanEmail,
      name: derivedName || baseProfile.name
    }
  });
});

app.get('/api/settings', (req, res) => {
  res.json({ ok: true, settings: savedSettings });
});

app.post('/api/settings', (req, res) => {
  if (req.body && typeof req.body === 'object') {
    savedSettings = { ...savedSettings, ...req.body };
  }
  res.json({ ok: true, settings: savedSettings });
});

app.get('/api/buses', (req, res) => {
  res.json({ ok: true, buses: starterBuses });
});

app.get('/api/notifications', (req, res) => {
  res.json({ ok: true, notifications });
});

app.post('/api/notifications', (req, res) => {
  const { title = '', detail = '', target = 'Broadcast to all Students', kind = 'alert' } = req.body || {};
  const cleanTitle = String(title).trim();
  if (!cleanTitle) {
    return res.status(400).json({ ok: false, message: 'Notification title is required' });
  }

  const newItem = {
    id: Date.now(),
    title: cleanTitle,
    desc: detail || `${target} • Just now`,
    unread: true,
    kind,
    iconColor: kind === 'info' ? 'mint' : kind === 'bus' ? 'teal' : 'orange',
    letter: kind === 'info' ? 'i' : '!',
    target
  };

  notifications = [newItem, ...notifications];
  res.status(201).json({ ok: true, notification: newItem, notifications });
});

app.patch('/api/notifications/read-all', (req, res) => {
  notifications = notifications.map((item) => ({ ...item, unread: false }));
  res.json({ ok: true, notifications });
});

app.patch('/api/notifications/:id/read', (req, res) => {
  const targetId = Number(req.params.id);
  notifications = notifications.map((item) =>
    item.id === targetId ? { ...item, unread: false } : item
  );
  res.json({ ok: true, notifications });
});

app.listen(PORT, () => {
  console.log(`CampusRide API listening on http://localhost:${PORT}`);
});
