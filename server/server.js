import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import db, { hashPassword, verifyPassword } from './db.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const AVATARS = {
  student: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
  admin: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
  driver: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
};

function logActivity(title, detail, type = 'bus', color = 'green') {
  db.prepare(
    'INSERT INTO activity_logs (title, detail, activity_type, color) VALUES (?, ?, ?, ?)'
  ).run(title, detail, type, color);
}

function createSessionToken(user) {
  const token = crypto.randomBytes(24).toString('hex');
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
  db.prepare(
    'INSERT INTO sessions (token, user_id, role, email, name, expires_at) VALUES (?, ?, ?, ?, ?, ?)'
  ).run(token, user.id, user.role, user.email, user.name, expiresAt);
  return token;
}

function getSessionFromRequest(req) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token) return null;
  const row = db.prepare('SELECT * FROM sessions WHERE token = ?').get(token);
  if (!row) return null;
  if (new Date(row.expires_at).getTime() < Date.now()) {
    db.prepare('DELETE FROM sessions WHERE token = ?').run(token);
    return null;
  }
  return row;
}

function formatNotification(row) {
  return {
    id: row.notification_id,
    title: row.title,
    desc: row.message,
    detail: row.message,
    unread: Boolean(row.unread),
    kind: row.notification_type || 'alert',
    iconColor: row.notification_type === 'info' ? 'mint' : row.notification_type === 'bus' ? 'teal' : 'orange',
    color: row.notification_type === 'info' ? 'blue' : row.notification_type === 'bus' ? 'green' : 'orange',
    letter: row.notification_type === 'info' ? 'i' : row.notification_type === 'bus' ? 'A' : '!',
    target: row.target || 'Broadcast to all Students',
    createdAt: row.created_at
  };
}

app.get('/api/health', (req, res) => {
  const stats = {
    routes: db.prepare('SELECT COUNT(*) AS cnt FROM routes').get().cnt,
    stops: db.prepare('SELECT COUNT(*) AS cnt FROM route_stops').get().cnt,
    buses: db.prepare('SELECT COUNT(*) AS cnt FROM buses').get().cnt,
    drivers: db.prepare('SELECT COUNT(*) AS cnt FROM drivers').get().cnt,
    students: db.prepare('SELECT COUNT(*) AS cnt FROM students').get().cnt,
    trips: db.prepare('SELECT COUNT(*) AS cnt FROM trips').get().cnt,
    notifications: db.prepare('SELECT COUNT(*) AS cnt FROM notifications').get().cnt,
    etaObservations: db.prepare('SELECT COUNT(*) AS cnt FROM eta_training_observations').get().cnt
  };
  res.json({
    ok: true,
    service: 'campusride-api',
    database: 'sqlite',
    uptime: Math.round(process.uptime()),
    counts: stats
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email = '', password = '', role = 'student' } = req.body || {};
  const cleanEmail = String(email).trim();
  const cleanPassword = String(password).trim();

  if (!cleanEmail || !cleanPassword) {
    return res.status(400).json({ ok: false, message: 'Email and password are required' });
  }

  if (role === 'admin') {
    const exactAdmin = db.prepare('SELECT * FROM admins WHERE LOWER(email) = LOWER(?)').get(cleanEmail);
    if (exactAdmin && exactAdmin.password_hash && !verifyPassword(cleanPassword, exactAdmin.password_hash)) {
      return res.status(401).json({ ok: false, message: 'Invalid admin password' });
    }
    const adminRow = exactAdmin || db.prepare('SELECT * FROM admins ORDER BY admin_id ASC LIMIT 1').get();
    const displayName = cleanEmail === adminRow?.email
      ? adminRow.full_name
      : cleanEmail.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    const user = {
      id: adminRow?.admin_id || 1,
      name: displayName || 'CDGI Administrator',
      email: cleanEmail,
      role: 'admin',
      department: 'CDGI Fleet Control',
      avatarUrl: AVATARS.admin
    };
    const token = createSessionToken(user);
    return res.json({ ok: true, token, user });
  }

  if (role === 'driver') {
    const exactDriver = db.prepare(`
      SELECT d.*, b.bus_number, r.route_name
      FROM drivers d
      LEFT JOIN bus_assignments ba ON ba.driver_id = d.driver_id
      LEFT JOIN buses b ON b.bus_id = ba.bus_id
      LEFT JOIN routes r ON r.route_id = ba.route_id
      WHERE LOWER(d.email) = LOWER(?)
      LIMIT 1
    `).get(cleanEmail);

    if (exactDriver && exactDriver.password_hash && !verifyPassword(cleanPassword, exactDriver.password_hash)) {
      return res.status(401).json({ ok: false, message: 'Invalid driver password' });
    }

    const driverRow = exactDriver || db.prepare(`
      SELECT d.*, b.bus_number, r.route_name
      FROM drivers d
      LEFT JOIN bus_assignments ba ON ba.driver_id = d.driver_id
      LEFT JOIN buses b ON b.bus_id = ba.bus_id
      LEFT JOIN routes r ON r.route_id = ba.route_id
      ORDER BY d.driver_id ASC
      LIMIT 1
    `).get();

    const displayName = cleanEmail === driverRow?.email
      ? driverRow.full_name
      : cleanEmail.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    const user = {
      id: driverRow?.driver_id || 1,
      name: displayName || 'MR. SUMIT',
      email: cleanEmail,
      role: 'driver',
      busNumber: driverRow?.bus_number || 'Bus #1',
      route: driverRow?.route_name || 'Route 1',
      phone: driverRow?.phone || '+91 9826014120',
      avatarUrl: AVATARS.driver
    };
    const token = createSessionToken(user);
    return res.json({ ok: true, token, user });
  }

  const exactStudent = db.prepare('SELECT * FROM students WHERE LOWER(email) = LOWER(?)').get(cleanEmail);
  if (exactStudent && exactStudent.password_hash && !verifyPassword(cleanPassword, exactStudent.password_hash)) {
    return res.status(401).json({ ok: false, message: 'Invalid student password' });
  }

  const studentRow = exactStudent
    || db.prepare('SELECT * FROM students WHERE roll_number = ?').get('CDGI1004')
    || db.prepare('SELECT * FROM students ORDER BY student_id DESC LIMIT 1').get();

  const displayName = cleanEmail === studentRow?.email
    ? studentRow.full_name
    : cleanEmail.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  const user = {
    id: studentRow?.student_id || 4,
    name: displayName || 'Harsh Gawde',
    email: cleanEmail,
    role: 'student',
    branch: studentRow?.department || 'AI & DS',
    year: studentRow?.year_of_study ? `${studentRow.year_of_study}rd Year` : '3rd Year',
    preferredStop: 'CDGI Main Gate',
    avatarUrl: AVATARS.student
  };
  const token = createSessionToken(user);
  res.json({ ok: true, token, user });
});

app.post('/api/auth/register', (req, res) => {
  const { name = '', email = '', password = '', department = 'CSE - 1st Year', phone = '', busNumber = 'Bus #1' } = req.body || {};
  const cleanName = String(name).trim();
  const cleanEmail = String(email).trim();
  const cleanPassword = String(password).trim();

  if (!cleanName || !cleanEmail || !cleanPassword) {
    return res.status(400).json({ ok: false, message: 'Name, email, and password are required' });
  }

  const existing = db.prepare('SELECT student_id FROM students WHERE LOWER(email) = LOWER(?)').get(cleanEmail);
  if (existing) {
    return res.status(409).json({ ok: false, message: 'Student with this email already exists' });
  }

  const rollNumber = `CDGI${Math.floor(1100 + (Date.now() % 8900))}`;
  const passHash = hashPassword(cleanPassword);
  const insertRes = db.prepare(
    'INSERT INTO students (roll_number, full_name, email, phone, department, year_of_study, bus_number, password_hash) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
  ).run(rollNumber, cleanName, cleanEmail, phone || '+91 98260 00000', department, 1, busNumber, passHash);

  const studentId = Number(insertRes.lastInsertRowid);
  db.prepare(
    'INSERT OR IGNORE INTO student_transit_preferences (student_id, preferred_route_id, preferred_shift, alert_window_minutes) VALUES (?, 1, ?, 5)'
  ).run(studentId, 'Both Shifts');

  const user = {
    id: studentId,
    name: cleanName,
    email: cleanEmail,
    role: 'student',
    branch: department,
    year: '1st Year',
    preferredStop: 'CDGI Main Gate',
    avatarUrl: AVATARS.student
  };
  const token = createSessionToken(user);
  logActivity(`New student registered: ${cleanName}`, `${rollNumber} • ${busNumber}`, 'student', 'blue');
  res.status(201).json({ ok: true, token, user });
});

app.get('/api/auth/me', (req, res) => {
  const session = getSessionFromRequest(req);
  if (!session) {
    return res.status(401).json({ ok: false, message: 'Unauthorized' });
  }
  res.json({
    ok: true,
    user: {
      id: session.user_id,
      role: session.role,
      email: session.email,
      name: session.name,
      avatarUrl: AVATARS[session.role] || AVATARS.student
    }
  });
});

app.post('/api/auth/logout', (req, res) => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (token) {
    db.prepare('DELETE FROM sessions WHERE token = ?').run(token);
  }
  res.json({ ok: true });
});

app.post('/api/auth/change-password', (req, res) => {
  const session = getSessionFromRequest(req);
  if (!session) {
    return res.status(401).json({ ok: false, message: 'Unauthorized' });
  }
  const { newPassword = '' } = req.body || {};
  const cleanPassword = String(newPassword).trim();
  if (cleanPassword.length < 4) {
    return res.status(400).json({ ok: false, message: 'Password must be at least 4 characters' });
  }
  const nextHash = hashPassword(cleanPassword);
  if (session.role === 'admin') {
    db.prepare('UPDATE admins SET password_hash = ? WHERE admin_id = ?').run(nextHash, session.user_id);
  } else if (session.role === 'driver') {
    db.prepare('UPDATE drivers SET password_hash = ? WHERE driver_id = ?').run(nextHash, session.user_id);
  } else {
    db.prepare('UPDATE students SET password_hash = ? WHERE student_id = ?').run(nextHash, session.user_id);
  }
  res.json({ ok: true });
});

app.get('/api/buses', (req, res) => {
  const rows = db.prepare(`
    SELECT
      b.bus_id AS id,
      b.bus_number AS number,
      b.registration_number AS registrationNumber,
      b.capacity,
      b.status,
      b.current_location AS location,
      b.last_updated AS time,
      COALESCE(d.full_name, 'Assigned Driver') AS driver,
      COALESCE(d.phone, '+91 9826014120') AS phone,
      COALESCE(r.route_id, 1) AS routeId,
      COALESCE(r.route_name, 'Route 1') AS route,
      COALESCE(r.start_location, 'Indore') AS origin,
      COALESCE(r.end_location, 'CDGI') AS destination,
      (SELECT COUNT(*) FROM route_stops rs WHERE rs.route_id = r.route_id) AS totalStops
    FROM buses b
    LEFT JOIN bus_assignments ba ON ba.bus_id = b.bus_id
    LEFT JOIN drivers d ON d.driver_id = ba.driver_id
    LEFT JOIN routes r ON r.route_id = ba.route_id
    ORDER BY b.bus_id ASC
  `).all();
  res.json({ ok: true, buses: rows });
});

app.get('/api/buses/:id', (req, res) => {
  const busId = Number(req.params.id);
  const row = db.prepare(`
    SELECT
      b.bus_id AS id,
      b.bus_number AS number,
      b.registration_number AS registrationNumber,
      b.capacity,
      b.status,
      b.current_location AS location,
      b.last_updated AS time,
      COALESCE(d.full_name, 'Assigned Driver') AS driver,
      COALESCE(d.phone, '+91 9826014120') AS phone,
      COALESCE(r.route_id, 1) AS routeId,
      COALESCE(r.route_name, 'Route 1') AS route
    FROM buses b
    LEFT JOIN bus_assignments ba ON ba.bus_id = b.bus_id
    LEFT JOIN drivers d ON d.driver_id = ba.driver_id
    LEFT JOIN routes r ON r.route_id = ba.route_id
    WHERE b.bus_id = ?
    LIMIT 1
  `).get(busId);
  if (!row) {
    return res.status(404).json({ ok: false, message: 'Bus not found' });
  }
  res.json({ ok: true, bus: row });
});

app.post('/api/buses/:id/location', (req, res) => {
  const busId = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM buses WHERE bus_id = ?').get(busId);
  if (!existing) {
    return res.status(404).json({ ok: false, message: 'Bus not found' });
  }
  const { location, status, latitude, longitude, speed = 36 } = req.body || {};
  const nextLocation = location || existing.current_location;
  const nextStatus = status || existing.status;

  db.prepare('UPDATE buses SET current_location = ?, status = ?, last_updated = ? WHERE bus_id = ?').run(
    nextLocation,
    nextStatus,
    'Just now',
    busId
  );

  if (latitude !== undefined && longitude !== undefined) {
    const trip = db.prepare(`
      SELECT t.trip_id FROM trips t
      JOIN bus_assignments ba ON ba.assignment_id = t.assignment_id
      WHERE ba.bus_id = ?
      ORDER BY t.trip_id DESC LIMIT 1
    `).get(busId);
    if (trip) {
      db.prepare('INSERT INTO live_tracking (trip_id, latitude, longitude, speed) VALUES (?, ?, ?, ?)').run(
        trip.trip_id,
        Number(latitude),
        Number(longitude),
        Number(speed)
      );
    }
  }

  res.json({ ok: true, bus: { id: busId, number: existing.bus_number, location: nextLocation, status: nextStatus } });
});

app.post('/api/buses', (req, res) => {
  const { number = '', driver = 'Assigned Driver', route = 'Route 1', location = 'CDGI Main Gate', status = 'On Time', capacity = 42 } = req.body || {};
  const cleanNumber = String(number).trim();
  if (!cleanNumber) {
    return res.status(400).json({ ok: false, message: 'Bus number is required' });
  }

  const regNumber = `MP-09-FA-${Math.floor(1000 + (Date.now() % 9000))}`;
  const busInsert = db.prepare(
    'INSERT INTO buses (bus_number, registration_number, capacity, status, current_location, last_updated) VALUES (?, ?, ?, ?, ?, ?)'
  );
  const driverInsert = db.prepare(
    'INSERT INTO drivers (full_name, email, phone, license_number, status) VALUES (?, ?, ?, ?, ?)'
  );
  const assignInsert = db.prepare(
    'INSERT INTO bus_assignments (bus_id, driver_id, route_id, assignment_date, status) VALUES (?, ?, ?, ?, ?)'
  );

  try {
    const busRes = busInsert.run(cleanNumber, regNumber, Number(capacity) || 42, status, location, 'Just now');
    const busId = Number(busRes.lastInsertRowid);

    let driverRow = db.prepare('SELECT driver_id FROM drivers WHERE LOWER(full_name) = LOWER(?)').get(driver.trim());
    let driverId = driverRow?.driver_id;
    if (!driverId) {
      const drvRes = driverInsert.run(driver.trim() || 'Assigned Driver', `drv${Date.now() % 10000}@cdgi.edu.in`, '+91 9826099999', `MP09-DRV-${Date.now() % 100000}`, 'Active');
      driverId = Number(drvRes.lastInsertRowid);
    }

    const routeRow = db.prepare('SELECT route_id FROM routes WHERE LOWER(route_name) = LOWER(?)').get(route.trim())
      || db.prepare('SELECT route_id FROM routes ORDER BY route_id ASC LIMIT 1').get();

    if (routeRow) {
      const assignRes = assignInsert.run(busId, driverId, routeRow.route_id, new Date().toISOString().slice(0, 10), 'Active');
      db.prepare('INSERT INTO trips (assignment_id, start_time, trip_status, current_stop_order) VALUES (?, ?, ?, 1)').run(
        Number(assignRes.lastInsertRowid),
        '07:30 AM',
        'In Progress'
      );
    }

    db.prepare('INSERT OR IGNORE INTO vehicle_inspections (bus_id, bus_number, driver_name) VALUES (?, ?, ?)').run(
      busId,
      cleanNumber,
      driver.trim() || 'Assigned Driver'
    );

    logActivity(`Added ${cleanNumber} (${driver.trim() || 'Assigned Driver'})`, `${route} • ${location}`, 'bus', 'green');

    const created = {
      id: busId,
      number: cleanNumber,
      driver: driver.trim() || 'Assigned Driver',
      route,
      location,
      status,
      time: 'Just now',
      capacity: Number(capacity) || 42
    };
    res.status(201).json({ ok: true, bus: created });
  } catch (error) {
    res.status(400).json({ ok: false, message: error.message });
  }
});

app.patch('/api/buses/:id', (req, res) => {
  const busId = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM buses WHERE bus_id = ?').get(busId);
  if (!existing) {
    return res.status(404).json({ ok: false, message: 'Bus not found' });
  }

  const { status, location, capacity } = req.body || {};
  const nextStatus = status || existing.status;
  const nextLocation = location || existing.current_location;
  const nextCapacity = capacity !== undefined ? Number(capacity) : existing.capacity;

  db.prepare(
    'UPDATE buses SET status = ?, current_location = ?, capacity = ?, last_updated = ? WHERE bus_id = ?'
  ).run(nextStatus, nextLocation, nextCapacity, 'Just now', busId);

  logActivity(`${existing.bus_number} updated to ${nextStatus}`, `Location: ${nextLocation}`, 'bus', nextStatus === 'On Time' ? 'green' : 'orange');

  res.json({
    ok: true,
    bus: {
      id: busId,
      number: existing.bus_number,
      status: nextStatus,
      location: nextLocation,
      capacity: nextCapacity,
      time: 'Just now'
    }
  });
});

app.delete('/api/buses/:id', (req, res) => {
  const busId = Number(req.params.id);
  const existing = db.prepare('SELECT bus_number FROM buses WHERE bus_id = ?').get(busId);
  db.prepare('DELETE FROM live_tracking WHERE trip_id IN (SELECT trip_id FROM trips WHERE assignment_id IN (SELECT assignment_id FROM bus_assignments WHERE bus_id = ?))').run(busId);
  db.prepare('DELETE FROM trips WHERE assignment_id IN (SELECT assignment_id FROM bus_assignments WHERE bus_id = ?)').run(busId);
  db.prepare('DELETE FROM bus_assignments WHERE bus_id = ?').run(busId);
  db.prepare('DELETE FROM vehicle_inspections WHERE bus_id = ?').run(busId);
  db.prepare('DELETE FROM buses WHERE bus_id = ?').run(busId);
  if (existing) {
    logActivity(`Removed ${existing.bus_number} from fleet`, 'Admin fleet update', 'alert', 'orange');
  }
  res.json({ ok: true });
});

app.get('/api/routes', (req, res) => {
  const routeRows = db.prepare(`
    SELECT
      r.route_id AS id,
      r.route_name AS routeName,
      r.route_code AS routeCode,
      r.start_location AS origin,
      r.end_location AS destination,
      r.status,
      COALESCE(b.bus_number, 'Bus #' || r.route_id) AS busNumber,
      COALESCE(d.full_name, 'Assigned Driver') AS driverName,
      COALESCE(d.phone, '+91 9826014120') AS driverPhone
    FROM routes r
    LEFT JOIN bus_assignments ba ON ba.route_id = r.route_id
    LEFT JOIN buses b ON b.bus_id = ba.bus_id
    LEFT JOIN drivers d ON d.driver_id = ba.driver_id
    GROUP BY r.route_id
    ORDER BY r.route_id ASC
  `).all();

  const stopStmt = db.prepare(`
    SELECT
      rs.stop_order AS stopNumber,
      s.stop_id AS id,
      s.stop_name AS name,
      s.latitude,
      s.longitude,
      MAX(CASE WHEN sch.schedule_kind = 'MorningPickup' THEN sch.scheduled_time END) AS morningPickup,
      MAX(CASE WHEN sch.schedule_kind = 'EveningDropoff' THEN sch.scheduled_time END) AS eveningDropoff
    FROM route_stops rs
    JOIN stops s ON s.stop_id = rs.stop_id
    LEFT JOIN route_stop_schedules sch ON sch.route_id = rs.route_id AND sch.stop_id = rs.stop_id
    WHERE rs.route_id = ?
    GROUP BY rs.route_id, rs.stop_id
    ORDER BY rs.stop_order ASC
  `);

  const routes = routeRows.map((r, index) => {
    const stops = stopStmt.all(r.id);
    return {
      ...r,
      routeNumber: index + 1,
      name: r.routeName,
      start: r.origin,
      totalStops: stops.length,
      stops
    };
  });

  res.json({ ok: true, routes });
});

app.get('/api/routes/:id', (req, res) => {
  const routeId = Number(req.params.id);
  const routeRow = db.prepare(`
    SELECT
      r.route_id AS id,
      r.route_name AS routeName,
      r.route_code AS routeCode,
      r.start_location AS origin,
      r.end_location AS destination,
      r.status,
      COALESCE(b.bus_number, 'Bus #' || r.route_id) AS busNumber,
      COALESCE(d.full_name, 'Assigned Driver') AS driverName,
      COALESCE(d.phone, '+91 9826014120') AS driverPhone
    FROM routes r
    LEFT JOIN bus_assignments ba ON ba.route_id = r.route_id
    LEFT JOIN buses b ON b.bus_id = ba.bus_id
    LEFT JOIN drivers d ON d.driver_id = ba.driver_id
    WHERE r.route_id = ?
    LIMIT 1
  `).get(routeId);

  if (!routeRow) {
    return res.status(404).json({ ok: false, message: 'Route not found' });
  }

  const stops = db.prepare(`
    SELECT
      rs.stop_order AS stopNumber,
      s.stop_id AS id,
      s.stop_name AS name,
      s.latitude,
      s.longitude,
      MAX(CASE WHEN sch.schedule_kind = 'MorningPickup' THEN sch.scheduled_time END) AS morningPickup,
      MAX(CASE WHEN sch.schedule_kind = 'EveningDropoff' THEN sch.scheduled_time END) AS eveningDropoff
    FROM route_stops rs
    JOIN stops s ON s.stop_id = rs.stop_id
    LEFT JOIN route_stop_schedules sch ON sch.route_id = rs.route_id AND sch.stop_id = rs.stop_id
    WHERE rs.route_id = ?
    GROUP BY rs.route_id, rs.stop_id
    ORDER BY rs.stop_order ASC
  `).all(routeId);

  res.json({ ok: true, route: { ...routeRow, totalStops: stops.length, stops } });
});

app.post('/api/routes', (req, res) => {
  const { name = '', start = 'Campus', destination = 'CDGI', stops = 5 } = req.body || {};
  const cleanName = String(name).trim();
  if (!cleanName) {
    return res.status(400).json({ ok: false, message: 'Route name is required' });
  }
  const routeCode = `RC-${Date.now() % 100000}`;
  const result = db.prepare(
    'INSERT INTO routes (route_name, route_code, start_location, end_location, status) VALUES (?, ?, ?, ?, ?)'
  ).run(cleanName, routeCode, start.trim() || 'Campus', destination.trim() || 'CDGI', 'Active');

  const routeId = Number(result.lastInsertRowid);
  logActivity(`New route created: ${cleanName}`, `${start.trim() || 'Campus'} → ${destination.trim() || 'CDGI'}`, 'bus', 'green');

  res.status(201).json({
    ok: true,
    route: {
      id: routeId,
      name: cleanName,
      routeName: cleanName,
      routeCode,
      start: start.trim() || 'Campus',
      origin: start.trim() || 'Campus',
      destination: destination.trim() || 'CDGI',
      stops: [],
      totalStops: Number(stops) || 0,
      performance: 95,
      status: 'Active'
    }
  });
});

app.patch('/api/routes/:id', (req, res) => {
  const routeId = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM routes WHERE route_id = ?').get(routeId);
  if (!existing) {
    return res.status(404).json({ ok: false, message: 'Route not found' });
  }
  const { routeName, startLocation, endLocation, status } = req.body || {};
  db.prepare(
    'UPDATE routes SET route_name = ?, start_location = ?, end_location = ?, status = ? WHERE route_id = ?'
  ).run(
    routeName || existing.route_name,
    startLocation || existing.start_location,
    endLocation || existing.end_location,
    status || existing.status,
    routeId
  );
  res.json({ ok: true });
});

app.delete('/api/routes/:id', (req, res) => {
  const routeId = Number(req.params.id);
  const existing = db.prepare('SELECT route_name FROM routes WHERE route_id = ?').get(routeId);
  if (!existing) {
    return res.status(404).json({ ok: false, message: 'Route not found' });
  }
  db.prepare('DELETE FROM eta_training_observations WHERE route_id = ?').run(routeId);
  db.prepare('DELETE FROM route_stop_schedules WHERE route_id = ?').run(routeId);
  db.prepare('DELETE FROM route_stops WHERE route_id = ?').run(routeId);
  db.prepare('DELETE FROM live_tracking WHERE trip_id IN (SELECT trip_id FROM trips WHERE assignment_id IN (SELECT assignment_id FROM bus_assignments WHERE route_id = ?))').run(routeId);
  db.prepare('DELETE FROM trips WHERE assignment_id IN (SELECT assignment_id FROM bus_assignments WHERE route_id = ?)').run(routeId);
  db.prepare('DELETE FROM bus_assignments WHERE route_id = ?').run(routeId);
  db.prepare('DELETE FROM routes WHERE route_id = ?').run(routeId);
  logActivity(`Route removed: ${existing.route_name}`, 'Admin route update', 'alert', 'orange');
  res.json({ ok: true });
});

app.get('/api/stops/search', (req, res) => {
  const q = String(req.query.q || '').trim().toLowerCase();
  let rows = db.prepare(`
    SELECT
      s.stop_id AS id,
      s.stop_name AS stopName,
      s.latitude,
      s.longitude,
      r.route_id AS routeNumber,
      r.route_name AS routeName,
      COALESCE(b.bus_number, 'Bus #' || r.route_id) AS busNumber,
      COALESCE(d.full_name, 'Assigned Driver') AS driverName,
      rs.stop_order AS stopNumber,
      MAX(CASE WHEN sch.schedule_kind = 'MorningPickup' THEN sch.scheduled_time END) AS morningPickup,
      MAX(CASE WHEN sch.schedule_kind = 'EveningDropoff' THEN sch.scheduled_time END) AS eveningDropoff
    FROM route_stops rs
    JOIN stops s ON s.stop_id = rs.stop_id
    JOIN routes r ON r.route_id = rs.route_id
    LEFT JOIN bus_assignments ba ON ba.route_id = r.route_id
    LEFT JOIN buses b ON b.bus_id = ba.bus_id
    LEFT JOIN drivers d ON d.driver_id = ba.driver_id
    LEFT JOIN route_stop_schedules sch ON sch.route_id = rs.route_id AND sch.stop_id = rs.stop_id
    GROUP BY rs.route_id, rs.stop_id
    ORDER BY r.route_id ASC, rs.stop_order ASC
  `).all();

  if (q) {
    rows = rows.filter((row) =>
      String(row.stopName).toLowerCase().includes(q)
      || String(row.routeName).toLowerCase().includes(q)
      || String(row.busNumber).toLowerCase().includes(q)
      || String(row.driverName).toLowerCase().includes(q)
    );
  }
  res.json({ ok: true, count: rows.length, stops: rows.slice(0, 50) });
});

app.get('/api/stops', (req, res) => {
  const limit = Math.min(Number(req.query.limit) || 100, 500);
  const q = String(req.query.q || '').trim().toLowerCase();

  let rows = db.prepare(`
    SELECT
      s.stop_id AS id,
      s.stop_name AS stopName,
      s.latitude,
      s.longitude,
      r.route_id AS routeNumber,
      r.route_name AS routeName,
      COALESCE(b.bus_number, 'Bus #' || r.route_id) AS busNumber,
      COALESCE(d.full_name, 'Assigned Driver') AS driverName,
      rs.stop_order AS stopNumber,
      MAX(CASE WHEN sch.schedule_kind = 'MorningPickup' THEN sch.scheduled_time END) AS morningPickup,
      MAX(CASE WHEN sch.schedule_kind = 'EveningDropoff' THEN sch.scheduled_time END) AS eveningDropoff
    FROM route_stops rs
    JOIN stops s ON s.stop_id = rs.stop_id
    JOIN routes r ON r.route_id = rs.route_id
    LEFT JOIN bus_assignments ba ON ba.route_id = r.route_id
    LEFT JOIN buses b ON b.bus_id = ba.bus_id
    LEFT JOIN drivers d ON d.driver_id = ba.driver_id
    LEFT JOIN route_stop_schedules sch ON sch.route_id = rs.route_id AND sch.stop_id = rs.stop_id
    GROUP BY rs.route_id, rs.stop_id
    ORDER BY r.route_id ASC, rs.stop_order ASC
  `).all();

  if (q) {
    rows = rows.filter((row) =>
      String(row.stopName).toLowerCase().includes(q)
      || String(row.routeName).toLowerCase().includes(q)
      || String(row.busNumber).toLowerCase().includes(q)
      || String(row.driverName).toLowerCase().includes(q)
    );
  }

  res.json({ ok: true, total: rows.length, stops: rows.slice(0, limit) });
});

app.post('/api/stops', (req, res) => {
  const {
    stopName = '',
    routeName = 'Route 1',
    busNumber = 'Bus #1',
    driverName = 'MR. SUMIT',
    morningPickup = '07:45 AM',
    eveningDropoff = '03:15 PM'
  } = req.body || {};

  const cleanName = String(stopName).trim().toUpperCase();
  if (!cleanName) {
    return res.status(400).json({ ok: false, message: 'Stop name is required' });
  }

  const routeRow = db.prepare('SELECT route_id, route_name FROM routes WHERE LOWER(route_name) = LOWER(?)').get(routeName.trim())
    || db.prepare('SELECT route_id, route_name FROM routes ORDER BY route_id ASC LIMIT 1').get();

  const stopRes = db.prepare(
    'INSERT INTO stops (stop_name, address, latitude, longitude, status) VALUES (?, ?, ?, ?, ?)'
  ).run(cleanName, `${cleanName}, Indore`, 22.685, 75.865, 'Active');
  const stopId = Number(stopRes.lastInsertRowid);

  const maxOrderRow = db.prepare('SELECT COALESCE(MAX(stop_order), 0) AS maxOrder FROM route_stops WHERE route_id = ?').get(routeRow.route_id);
  const nextOrder = (maxOrderRow?.maxOrder || 0) + 1;

  db.prepare('INSERT INTO route_stops (route_id, stop_id, stop_order, estimated_minutes) VALUES (?, ?, ?, ?)').run(
    routeRow.route_id,
    stopId,
    nextOrder,
    nextOrder * 5
  );
  db.prepare('INSERT INTO route_stop_schedules (route_id, stop_id, schedule_kind, scheduled_time) VALUES (?, ?, ?, ?)').run(
    routeRow.route_id,
    stopId,
    'MorningPickup',
    morningPickup
  );
  db.prepare('INSERT INTO route_stop_schedules (route_id, stop_id, schedule_kind, scheduled_time) VALUES (?, ?, ?, ?)').run(
    routeRow.route_id,
    stopId,
    'EveningDropoff',
    eveningDropoff
  );

  logActivity(`Stop added: ${cleanName}`, `${routeRow.route_name} • Pickup ${morningPickup}`, 'bus', 'green');

  res.status(201).json({
    ok: true,
    stop: {
      id: stopId,
      stopName: cleanName,
      routeName: routeRow.route_name,
      routeNumber: routeRow.route_id,
      busNumber,
      driverName,
      morningPickup,
      eveningDropoff
    }
  });
});

app.delete('/api/stops/:id', (req, res) => {
  const stopId = Number(req.params.id);
  db.prepare('DELETE FROM route_stop_schedules WHERE stop_id = ?').run(stopId);
  db.prepare('DELETE FROM route_stops WHERE stop_id = ?').run(stopId);
  db.prepare('DELETE FROM stops WHERE stop_id = ?').run(stopId);
  res.json({ ok: true });
});

app.get('/api/assignments', (req, res) => {
  const rows = db.prepare(`
    SELECT
      ba.assignment_id AS id,
      ba.assignment_date AS assignmentDate,
      ba.status,
      b.bus_id AS busId,
      b.bus_number AS busNumber,
      d.driver_id AS driverId,
      d.full_name AS driverName,
      r.route_id AS routeId,
      r.route_name AS routeName
    FROM bus_assignments ba
    JOIN buses b ON b.bus_id = ba.bus_id
    JOIN drivers d ON d.driver_id = ba.driver_id
    JOIN routes r ON r.route_id = ba.route_id
    ORDER BY ba.assignment_id ASC
  `).all();
  res.json({ ok: true, assignments: rows });
});

app.post('/api/assignments', (req, res) => {
  const { busId, driverId, routeId } = req.body || {};
  if (!busId || !driverId || !routeId) {
    return res.status(400).json({ ok: false, message: 'busId, driverId, and routeId are required' });
  }
  const result = db.prepare(
    'INSERT INTO bus_assignments (bus_id, driver_id, route_id, assignment_date, status) VALUES (?, ?, ?, ?, ?)'
  ).run(Number(busId), Number(driverId), Number(routeId), new Date().toISOString().slice(0, 10), 'Active');
  res.status(201).json({ ok: true, assignmentId: Number(result.lastInsertRowid) });
});

app.get('/api/drivers', (req, res) => {
  const rows = db.prepare(`
    SELECT
      d.driver_id AS id,
      d.full_name AS name,
      d.email,
      d.phone,
      d.license_number AS licenseNumber,
      d.status,
      COALESCE(b.bus_number, 'Unassigned') AS busNumber,
      COALESCE(r.route_name, 'Unassigned') AS routeName
    FROM drivers d
    LEFT JOIN bus_assignments ba ON ba.driver_id = d.driver_id
    LEFT JOIN buses b ON b.bus_id = ba.bus_id
    LEFT JOIN routes r ON r.route_id = ba.route_id
    ORDER BY d.driver_id ASC
  `).all();
  res.json({ ok: true, drivers: rows });
});

app.patch('/api/drivers/:id', (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM drivers WHERE driver_id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ ok: false, message: 'Driver not found' });
  }
  const { phone, status } = req.body || {};
  db.prepare('UPDATE drivers SET phone = ?, status = ? WHERE driver_id = ?').run(
    phone || existing.phone,
    status || existing.status,
    id
  );
  res.json({ ok: true });
});

app.get('/api/students', (req, res) => {
  const rows = db.prepare(`
    SELECT
      student_id AS id,
      roll_number AS studentId,
      full_name AS name,
      email,
      phone,
      department,
      year_of_study AS yearOfStudy,
      bus_number AS bus,
      COALESCE(boarding_status, 'Boarded') AS boardingStatus,
      COALESCE(stop_name, 'CDGI Main Gate') AS stopName
    FROM students
    ORDER BY student_id ASC
  `).all();
  res.json({ ok: true, students: rows });
});

app.post('/api/students', (req, res) => {
  const { name = '', email = '', phone = '', department = 'CSE - 1st Year', bus = 'Bus #1', yearOfStudy = 1, boardingStatus = 'Waiting', stopName = 'CDGI Main Gate' } = req.body || {};
  const cleanName = String(name).trim();
  if (!cleanName) {
    return res.status(400).json({ ok: false, message: 'Student name is required' });
  }

  const rollNumber = `CDGI${Math.floor(1100 + (Date.now() % 8900))}`;
  const cleanEmail = String(email).trim() || `${cleanName.toLowerCase().replace(/\s+/g, '_')}@cdgi.edu.in`;
  const passHash = hashPassword('student123');

  try {
    const result = db.prepare(
      'INSERT INTO students (roll_number, full_name, email, phone, department, year_of_study, bus_number, password_hash, boarding_status, stop_name) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
    ).run(rollNumber, cleanName, cleanEmail, phone || '+91 98260 00000', department, Number(yearOfStudy) || 1, bus, passHash, boardingStatus, stopName);
    const id = Number(result.lastInsertRowid);
    logActivity(`Student pass issued: ${cleanName}`, `${rollNumber} • ${bus}`, 'student', 'blue');
    res.status(201).json({
      ok: true,
      student: {
        id,
        studentId: rollNumber,
        name: cleanName,
        email: cleanEmail,
        phone: phone || '+91 98260 00000',
        department,
        yearOfStudy: Number(yearOfStudy) || 1,
        bus,
        boardingStatus,
        stopName
      }
    });
  } catch (error) {
    res.status(400).json({ ok: false, message: error.message });
  }
});

app.patch('/api/students/:id', (req, res) => {
  const id = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM students WHERE student_id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ ok: false, message: 'Student not found' });
  }
  const { name, department, bus, boardingStatus, stopName } = req.body || {};
  const nextBoarding = boardingStatus || existing.boarding_status || 'Boarded';
  db.prepare(
    'UPDATE students SET full_name = ?, department = ?, bus_number = ?, boarding_status = ?, stop_name = ? WHERE student_id = ?'
  ).run(
    name || existing.full_name,
    department || existing.department,
    bus || existing.bus_number,
    nextBoarding,
    stopName || existing.stop_name || 'CDGI Main Gate',
    id
  );
  res.json({ ok: true, boardingStatus: nextBoarding });
});

app.delete('/api/students/:id', (req, res) => {
  const id = Number(req.params.id);
  db.prepare('DELETE FROM student_transit_preferences WHERE student_id = ?').run(id);
  db.prepare('DELETE FROM notifications WHERE student_id = ?').run(id);
  db.prepare('DELETE FROM students WHERE student_id = ?').run(id);
  res.json({ ok: true });
});

app.get('/api/trips/active', (req, res) => {
  const rows = db.prepare(`
    SELECT
      t.trip_id AS tripId,
      t.trip_status AS tripStatus,
      t.current_stop_order AS currentStopOrder,
      t.start_time AS startTime,
      r.route_id AS routeId,
      r.route_name AS routeName,
      b.bus_id AS busId,
      b.bus_number AS busNumber,
      b.status AS busStatus,
      b.current_location AS currentLocation,
      d.full_name AS driverName,
      d.phone AS driverPhone,
      (SELECT COUNT(*) FROM route_stops rs WHERE rs.route_id = r.route_id) AS totalStops
    FROM trips t
    JOIN bus_assignments ba ON ba.assignment_id = t.assignment_id
    JOIN routes r ON r.route_id = ba.route_id
    JOIN buses b ON b.bus_id = ba.bus_id
    JOIN drivers d ON d.driver_id = ba.driver_id
    ORDER BY t.trip_id ASC
  `).all();
  res.json({ ok: true, trips: rows });
});

app.patch('/api/trips/:id/advance', (req, res) => {
  const tripId = Number(req.params.id);
  const trip = db.prepare(`
    SELECT t.*, ba.route_id, ba.bus_id, b.bus_number, r.route_name, d.full_name AS driver_name
    FROM trips t
    JOIN bus_assignments ba ON ba.assignment_id = t.assignment_id
    JOIN buses b ON b.bus_id = ba.bus_id
    JOIN routes r ON r.route_id = ba.route_id
    JOIN drivers d ON d.driver_id = ba.driver_id
    WHERE t.trip_id = ?
  `).get(tripId);

  if (!trip) {
    return res.status(404).json({ ok: false, message: 'Trip not found' });
  }

  const totalStops = db.prepare('SELECT COUNT(*) AS cnt FROM route_stops WHERE route_id = ?').get(trip.route_id).cnt;
  const nextOrder = Math.min(trip.current_stop_order + 1, totalStops);
  const nextStatus = nextOrder >= totalStops ? 'Completed' : 'In Progress';

  db.prepare('UPDATE trips SET current_stop_order = ?, trip_status = ? WHERE trip_id = ?').run(
    nextOrder,
    nextStatus,
    tripId
  );

  const stopInfo = db.prepare(`
    SELECT s.stop_name, s.latitude, s.longitude
    FROM route_stops rs
    JOIN stops s ON s.stop_id = rs.stop_id
    WHERE rs.route_id = ? AND rs.stop_order = ?
  `).get(trip.route_id, nextOrder);

  if (stopInfo) {
    db.prepare('UPDATE buses SET current_location = ?, last_updated = ? WHERE bus_id = ?').run(
      stopInfo.stop_name,
      'Just now',
      trip.bus_id
    );
    db.prepare('INSERT INTO live_tracking (trip_id, latitude, longitude, speed) VALUES (?, ?, ?, ?)').run(
      tripId,
      stopInfo.latitude || 22.6289,
      stopInfo.longitude || 75.8824,
      36.5
    );
    logActivity(`${trip.bus_number} (${trip.driver_name}) arrived at ${stopInfo.stop_name}`, `${trip.route_name} • Just now`, 'bus', 'green');
  }

  res.json({
    ok: true,
    tripId,
    currentStopOrder: nextOrder,
    tripStatus: nextStatus,
    currentStopName: stopInfo?.stop_name || 'CDGI'
  });
});

app.post('/api/trips/:id/reset', (req, res) => {
  const tripId = Number(req.params.id);
  const trip = db.prepare(`
    SELECT t.trip_id, ba.route_id, ba.bus_id
    FROM trips t
    JOIN bus_assignments ba ON ba.assignment_id = t.assignment_id
    WHERE t.trip_id = ?
  `).get(tripId);
  if (!trip) {
    return res.status(404).json({ ok: false, message: 'Trip not found' });
  }

  db.prepare('UPDATE trips SET current_stop_order = 1, trip_status = ? WHERE trip_id = ?').run('In Progress', tripId);
  const firstStop = db.prepare(`
    SELECT s.stop_name FROM route_stops rs JOIN stops s ON s.stop_id = rs.stop_id
    WHERE rs.route_id = ? ORDER BY rs.stop_order ASC LIMIT 1
  `).get(trip.route_id);
  if (firstStop) {
    db.prepare('UPDATE buses SET current_location = ?, status = ?, last_updated = ? WHERE bus_id = ?').run(
      firstStop.stop_name,
      'On Time',
      'Just now',
      trip.bus_id
    );
  }
  res.json({ ok: true, tripId, currentStopOrder: 1, tripStatus: 'In Progress' });
});

app.post('/api/trips/:id/delay', (req, res) => {
  const tripId = Number(req.params.id);
  const { minutes = '5', reason = 'Traffic Congestion', routeName = 'Route 1' } = req.body || {};

  const trip = db.prepare(`
    SELECT t.trip_id, ba.bus_id, b.bus_number
    FROM trips t
    JOIN bus_assignments ba ON ba.assignment_id = t.assignment_id
    JOIN buses b ON b.bus_id = ba.bus_id
    WHERE t.trip_id = ?
  `).get(tripId);

  if (trip) {
    db.prepare('UPDATE buses SET status = ?, last_updated = ? WHERE bus_id = ?').run(
      'Delayed',
      `${minutes}m delay`,
      trip.bus_id
    );
  }

  const title = `${routeName}: ${minutes} mins Delay Alert`;
  const message = `Reason: ${reason} • Broadcasted by Driver`;
  const result = db.prepare(
    'INSERT INTO notifications (student_id, admin_id, title, message, notification_type, target, unread) VALUES (?, ?, ?, ?, ?, ?, ?)'
  ).run(4, 1, title, message, 'alert', 'Broadcast to all Students', 1);

  logActivity(`${trip?.bus_number || routeName} delayed by ${minutes} mins`, `${routeName} • ${reason}`, 'alert', 'orange');

  const created = db.prepare('SELECT * FROM notifications WHERE notification_id = ?').get(Number(result.lastInsertRowid));
  res.status(201).json({ ok: true, notification: formatNotification(created) });
});

app.post('/api/trips/:id/sos', (req, res) => {
  const tripId = Number(req.params.id);
  const { busNumber = 'Bus #1', routeName = 'Route 1' } = req.body || {};

  const title = `EMERGENCY SOS: ${busNumber} (${routeName})`;
  const message = 'Campus Security & Transport Desk (+91 731 4243600) alerted with live GPS.';
  const result = db.prepare(
    'INSERT INTO notifications (student_id, admin_id, title, message, notification_type, target, unread) VALUES (?, ?, ?, ?, ?, ?, ?)'
  ).run(4, 1, title, message, 'alert', 'General Campus Alert', 1);

  logActivity(`EMERGENCY SOS from ${busNumber}`, `${routeName} • Security Desk alerted`, 'alert', 'orange');

  const created = db.prepare('SELECT * FROM notifications WHERE notification_id = ?').get(Number(result.lastInsertRowid));
  res.status(201).json({ ok: true, tripId, notification: formatNotification(created) });
});

app.get('/api/tracking/live', (req, res) => {
  const rows = db.prepare(`
    SELECT
      t.trip_id AS tripId,
      r.route_id AS routeId,
      r.route_name AS routeName,
      b.bus_number AS busNumber,
      b.status,
      b.current_location AS currentLocation,
      lt.latitude,
      lt.longitude,
      lt.speed,
      lt.recorded_at AS recordedAt
    FROM trips t
    JOIN bus_assignments ba ON ba.assignment_id = t.assignment_id
    JOIN routes r ON r.route_id = ba.route_id
    JOIN buses b ON b.bus_id = ba.bus_id
    LEFT JOIN live_tracking lt ON lt.tracking_id = (
      SELECT MAX(lt2.tracking_id) FROM live_tracking lt2 WHERE lt2.trip_id = t.trip_id
    )
    ORDER BY r.route_id ASC
  `).all();
  res.json({ ok: true, buses: rows });
});

app.get('/api/buses/:id', (req, res) => {
  const busId = Number(req.params.id);
  const row = db.prepare(`
    SELECT
      b.bus_id AS id,
      b.bus_number AS number,
      b.registration_number AS registrationNumber,
      b.capacity,
      b.status,
      b.current_location AS location,
      b.last_updated AS time,
      COALESCE(d.full_name, 'Assigned Driver') AS driver,
      COALESCE(d.phone, '+91 9826014120') AS phone,
      COALESCE(r.route_id, 1) AS routeId,
      COALESCE(r.route_name, 'Route 1') AS route
    FROM buses b
    LEFT JOIN bus_assignments ba ON ba.bus_id = b.bus_id
    LEFT JOIN drivers d ON d.driver_id = ba.driver_id
    LEFT JOIN routes r ON r.route_id = ba.route_id
    WHERE b.bus_id = ?
    LIMIT 1
  `).get(busId);
  if (!row) {
    return res.status(404).json({ ok: false, message: 'Bus not found' });
  }
  res.json({ ok: true, bus: row });
});

app.post('/api/buses/:id/location', (req, res) => {
  const busId = Number(req.params.id);
  const existing = db.prepare('SELECT * FROM buses WHERE bus_id = ?').get(busId);
  if (!existing) {
    return res.status(404).json({ ok: false, message: 'Bus not found' });
  }
  const { location, status, latitude, longitude, speed = 36 } = req.body || {};
  const nextLocation = location || existing.current_location;
  const nextStatus = status || existing.status;

  db.prepare('UPDATE buses SET current_location = ?, status = ?, last_updated = ? WHERE bus_id = ?').run(
    nextLocation,
    nextStatus,
    'Just now',
    busId
  );

  if (latitude !== undefined && longitude !== undefined) {
    const trip = db.prepare(`
      SELECT t.trip_id FROM trips t
      JOIN bus_assignments ba ON ba.assignment_id = t.assignment_id
      WHERE ba.bus_id = ?
      ORDER BY t.trip_id DESC LIMIT 1
    `).get(busId);
    if (trip) {
      db.prepare('INSERT INTO live_tracking (trip_id, latitude, longitude, speed) VALUES (?, ?, ?, ?)').run(
        trip.trip_id,
        Number(latitude),
        Number(longitude),
        Number(speed)
      );
    }
  }

  res.json({ ok: true, bus: { id: busId, number: existing.bus_number, location: nextLocation, status: nextStatus } });
});

app.get('/api/tracking/:tripId', (req, res) => {
  const tripId = Number(req.params.tripId);
  const points = db.prepare(
    'SELECT tracking_id AS id, trip_id AS tripId, latitude, longitude, speed, recorded_at AS recordedAt FROM live_tracking WHERE trip_id = ? ORDER BY tracking_id DESC LIMIT 20'
  ).all(tripId);
  res.json({ ok: true, points });
});

app.post('/api/tracking', (req, res) => {
  const { tripId = 1, latitude, longitude, speed = 38 } = req.body || {};
  if (latitude === undefined || longitude === undefined) {
    return res.status(400).json({ ok: false, message: 'latitude and longitude are required' });
  }
  const result = db.prepare(
    'INSERT INTO live_tracking (trip_id, latitude, longitude, speed) VALUES (?, ?, ?, ?)'
  ).run(Number(tripId), Number(latitude), Number(longitude), Number(speed));
  res.status(201).json({ ok: true, trackingId: Number(result.lastInsertRowid) });
});

app.get('/api/eta/:routeId', (req, res) => {
  const routeId = Number(req.params.routeId) || 1;
  const trip = db.prepare(`
    SELECT t.current_stop_order, t.trip_status, b.status AS bus_status, b.bus_number, b.current_location, r.route_name
    FROM trips t
    JOIN bus_assignments ba ON ba.assignment_id = t.assignment_id
    JOIN buses b ON b.bus_id = ba.bus_id
    JOIN routes r ON r.route_id = ba.route_id
    WHERE r.route_id = ?
    LIMIT 1
  `).get(routeId);

  const obs = db.prepare(
    'SELECT actual_eta_minutes, delay_minutes, current_speed_kmph FROM eta_training_observations WHERE route_id = ? ORDER BY observation_id DESC LIMIT 1'
  ).get(routeId);

  const totalStops = db.prepare('SELECT COUNT(*) AS cnt FROM route_stops WHERE route_id = ?').get(routeId).cnt;
  const remainingStops = Math.max(1, totalStops - (trip?.current_stop_order || 1));
  const baseEta = obs ? Math.round(obs.actual_eta_minutes) : remainingStops * 2;
  const etaMinutes = Math.max(1, trip?.bus_status === 'Delayed' ? baseEta + 4 : baseEta);

  res.json({
    ok: true,
    routeId,
    routeName: trip?.route_name || `Route ${routeId}`,
    busNumber: trip?.bus_number || `Bus #${routeId}`,
    status: trip?.bus_status || 'On Time',
    currentLocation: trip?.current_location || 'CDGI Main Gate',
    etaMinutes,
    delayMinutes: obs?.delay_minutes || 0,
    speedKmph: obs?.current_speed_kmph || 38
  });
});

app.post('/api/eta/predict', (req, res) => {
  const body = req.body || {};
  const routeId = Number(body.routeId || body.route_id || 1);
  const speed = Math.max(10, Number(body.currentSpeedKmph || body.current_speed_kmph || 36));
  const distance = Math.max(0.5, Number(body.distanceToTargetKm || body.distance_to_target_km || 8.5));
  const trafficLevel = Number(body.trafficLevel || body.traffic_level || 2);
  const obs = db.prepare(
    'SELECT historical_avg_time_mins, delay_minutes FROM eta_training_observations WHERE route_id = ? ORDER BY observation_id DESC LIMIT 1'
  ).get(routeId);

  const historical = obs?.historical_avg_time_mins || (distance / speed) * 60;
  const trafficPenalty = trafficLevel >= 3 ? 3.5 : trafficLevel === 2 ? 1.5 : 0;
  const travelEstimate = (distance / speed) * 60;
  const predictedEtaMinutes = Math.max(1, Number((travelEstimate * 0.55 + historical * 0.45 + trafficPenalty).toFixed(1)));
  const predictedDelayMinutes = Number(Math.max(0, predictedEtaMinutes - historical).toFixed(1));
  const status = predictedDelayMinutes <= 3 ? 'On Time' : predictedDelayMinutes <= 8 ? 'Slightly Delayed' : 'Delayed';

  res.json({
    ok: true,
    routeId,
    predictedEtaMinutes,
    predictedDelayMinutes,
    status,
    source: obs ? 'sqlite-eta-history' : 'heuristic'
  });
});

app.get('/api/inspections/:busNumber', (req, res) => {
  const busNumber = decodeURIComponent(req.params.busNumber);
  const row = db.prepare('SELECT * FROM vehicle_inspections WHERE LOWER(bus_number) = LOWER(?)').get(busNumber);
  if (!row) {
    return res.json({
      ok: true,
      inspection: {
        busNumber,
        fuelLevel: 86,
        tirePressure: 34,
        engineStatus: 'PASSED',
        firstAidOk: true,
        fireExtinguisherOk: true,
        gpsOk: true,
        emergencyExitOk: true
      }
    });
  }
  res.json({
    ok: true,
    inspection: {
      id: row.inspection_id,
      busNumber: row.bus_number,
      driverName: row.driver_name,
      fuelLevel: row.fuel_level,
      tirePressure: row.tire_pressure,
      engineStatus: row.engine_status,
      firstAidOk: Boolean(row.first_aid_ok),
      fireExtinguisherOk: Boolean(row.fire_extinguisher_ok),
      gpsOk: Boolean(row.gps_ok),
      emergencyExitOk: Boolean(row.emergency_exit_ok),
      updatedAt: row.updated_at
    }
  });
});

app.post('/api/inspections', (req, res) => {
  const {
    busNumber = 'Bus #1',
    driverName = 'MR. SUMIT',
    fuelLevel = 86,
    tirePressure = 34,
    engineStatus = 'PASSED',
    firstAidOk = true,
    fireExtinguisherOk = true,
    gpsOk = true,
    emergencyExitOk = true
  } = req.body || {};

  const busRow = db.prepare('SELECT bus_id FROM buses WHERE LOWER(bus_number) = LOWER(?)').get(busNumber);
  db.prepare(`
    INSERT INTO vehicle_inspections (
      bus_id, bus_number, driver_name, fuel_level, tire_pressure, engine_status,
      first_aid_ok, fire_extinguisher_ok, gps_ok, emergency_exit_ok, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
    ON CONFLICT(bus_number) DO UPDATE SET
      driver_name = excluded.driver_name,
      fuel_level = excluded.fuel_level,
      tire_pressure = excluded.tire_pressure,
      engine_status = excluded.engine_status,
      first_aid_ok = excluded.first_aid_ok,
      fire_extinguisher_ok = excluded.fire_extinguisher_ok,
      gps_ok = excluded.gps_ok,
      emergency_exit_ok = excluded.emergency_exit_ok,
      updated_at = CURRENT_TIMESTAMP
  `).run(
    busRow?.bus_id || null,
    busNumber,
    driverName,
    Number(fuelLevel) || 86,
    Number(tirePressure) || 34,
    engineStatus,
    firstAidOk ? 1 : 0,
    fireExtinguisherOk ? 1 : 0,
    gpsOk ? 1 : 0,
    emergencyExitOk ? 1 : 0
  );

  logActivity(`Safety inspection saved for ${busNumber}`, `Driver: ${driverName} • Fuel ${fuelLevel}%`, 'bus', 'green');
  res.json({ ok: true });
});

app.get('/api/activities', (req, res) => {
  const limit = Math.min(Number(req.query.limit) || 10, 50);
  const rows = db.prepare(`
    SELECT activity_id AS id, title, detail, activity_type AS type, color, created_at AS createdAt
    FROM activity_logs
    ORDER BY activity_id DESC
    LIMIT ?
  `).all(limit);
  res.json({ ok: true, activities: rows });
});

app.get('/api/analytics/overview', (req, res) => {
  const totalRoutes = db.prepare('SELECT COUNT(*) AS cnt FROM routes').get().cnt;
  const totalStops = db.prepare('SELECT COUNT(*) AS cnt FROM route_stops').get().cnt;
  const totalBuses = db.prepare('SELECT COUNT(*) AS cnt FROM buses').get().cnt;
  const onTimeBuses = db.prepare("SELECT COUNT(*) AS cnt FROM buses WHERE status = 'On Time'").get().cnt;
  const totalCapacity = db.prepare('SELECT COALESCE(SUM(capacity), 0) AS cap FROM buses').get().cap;
  const totalStudents = db.prepare('SELECT COUNT(*) AS cnt FROM students').get().cnt;

  const avgOnTimeRate = totalBuses > 0 ? Number(((onTimeBuses / totalBuses) * 100).toFixed(1)) : 96.4;

  const reliability = db.prepare(`
    SELECT
      r.route_id AS id,
      r.route_name AS routeName,
      r.start_location AS origin,
      COUNT(rs.stop_id) AS totalStops,
      COALESCE(MAX(e.delay_minutes), 0) AS delayMinutes
    FROM routes r
    LEFT JOIN route_stops rs ON rs.route_id = r.route_id
    LEFT JOIN eta_training_observations e ON e.route_id = r.route_id
    GROUP BY r.route_id
    ORDER BY r.route_id ASC
    LIMIT 10
  `).all().map((row, idx) => ({
    ...row,
    punctualityRate: Math.max(85, Math.round(98 - row.delayMinutes * 2 - (idx % 4))),
    avgRidership: 36 + (idx % 6)
  }));

  res.json({
    ok: true,
    overview: {
      totalRoutes,
      totalStops,
      totalBuses,
      onTimeBuses,
      totalCapacity,
      totalStudents,
      avgOnTimeRate,
      reliability
    }
  });
});

app.get('/api/export/report', (req, res) => {
  const routes = db.prepare(`
    SELECT
      r.route_name AS routeName,
      r.start_location AS origin,
      r.end_location AS destination,
      COUNT(rs.stop_id) AS totalStops,
      COALESCE(b.bus_number, 'Unassigned') AS busNumber,
      COALESCE(b.status, 'On Time') AS busStatus
    FROM routes r
    LEFT JOIN route_stops rs ON rs.route_id = r.route_id
    LEFT JOIN bus_assignments ba ON ba.route_id = r.route_id
    LEFT JOIN buses b ON b.bus_id = ba.bus_id
    GROUP BY r.route_id
    ORDER BY r.route_id ASC
  `).all();

  if (req.query.format === 'csv') {
    const header = 'Route,Origin,Destination,Stops,Bus,Status';
    const lines = routes.map((r) => `"${r.routeName}","${r.origin}","${r.destination}",${r.totalStops},"${r.busNumber}","${r.busStatus}"`);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="campusride-fleet-report.csv"');
    return res.send([header, ...lines].join('\n'));
  }

  res.json({ ok: true, generatedAt: new Date().toISOString(), routes });
});

app.get('/api/notifications', (req, res) => {
  const rows = db.prepare('SELECT * FROM notifications ORDER BY notification_id DESC').all();
  res.json({ ok: true, notifications: rows.map(formatNotification) });
});

app.post('/api/notifications', (req, res) => {
  const { title = '', detail = '', target = 'Broadcast to all Students', kind = 'alert' } = req.body || {};
  const cleanTitle = String(title).trim();
  if (!cleanTitle) {
    return res.status(400).json({ ok: false, message: 'Notification title is required' });
  }

  const message = detail || `${target} • Just now`;
  const insertRes = db.prepare(
    'INSERT INTO notifications (student_id, admin_id, title, message, notification_type, target, unread) VALUES (?, ?, ?, ?, ?, ?, ?)'
  ).run(4, 1, cleanTitle, message, kind, target, 1);

  logActivity(`Broadcast: ${cleanTitle}`, target, 'alert', 'orange');

  const created = db.prepare('SELECT * FROM notifications WHERE notification_id = ?').get(Number(insertRes.lastInsertRowid));
  const allRows = db.prepare('SELECT * FROM notifications ORDER BY notification_id DESC').all();
  res.status(201).json({
    ok: true,
    notification: formatNotification(created),
    notifications: allRows.map(formatNotification)
  });
});

app.patch('/api/notifications/read-all', (req, res) => {
  db.prepare('UPDATE notifications SET unread = 0, read_at = CURRENT_TIMESTAMP WHERE unread = 1').run();
  const allRows = db.prepare('SELECT * FROM notifications ORDER BY notification_id DESC').all();
  res.json({ ok: true, notifications: allRows.map(formatNotification) });
});

app.patch('/api/notifications/:id/read', (req, res) => {
  const targetId = Number(req.params.id);
  db.prepare('UPDATE notifications SET unread = 0, read_at = CURRENT_TIMESTAMP WHERE notification_id = ?').run(targetId);
  const allRows = db.prepare('SELECT * FROM notifications ORDER BY notification_id DESC').all();
  res.json({ ok: true, notifications: allRows.map(formatNotification) });
});

app.delete('/api/notifications/:id', (req, res) => {
  const targetId = Number(req.params.id);
  db.prepare('DELETE FROM notifications WHERE notification_id = ?').run(targetId);
  const allRows = db.prepare('SELECT * FROM notifications ORDER BY notification_id DESC').all();
  res.json({ ok: true, notifications: allRows.map(formatNotification) });
});

app.get('/api/settings', (req, res) => {
  const session = getSessionFromRequest(req);
  const studentId = session?.role === 'student' ? session.user_id : (Number(req.query.studentId) || 4);
  const pref = db.prepare('SELECT * FROM student_transit_preferences WHERE student_id = ?').get(studentId)
    || db.prepare('SELECT * FROM student_transit_preferences WHERE student_id = 4').get();
  const student = db.prepare('SELECT full_name, email, phone FROM students WHERE student_id = ?').get(studentId)
    || db.prepare('SELECT full_name, email, phone FROM students WHERE student_id = 4').get();

  res.json({
    ok: true,
    settings: {
      name: session?.name || student?.full_name || 'Harsh Gawde',
      email: session?.email || student?.email || 'harsh_gawde@cdgi.edu.in',
      phone: student?.phone || '+91 98260 14120',
      selectedRouteId: pref?.preferred_route_id || 1,
      selectedStop: 'GANDHI NAGAR',
      alertWindow: `${pref?.alert_window_minutes || 5} mins`,
      preferredShift: pref?.preferred_shift || 'Both Shifts',
      pushEnabled: Boolean(pref?.push_enabled ?? 1),
      smsEnabled: Boolean(pref?.sms_enabled ?? 1),
      parentAlerts: Boolean(pref?.guardian_alerts_enabled ?? 1),
      parentPhone: pref?.guardian_phone || '+91 98260 98765',
      trafficAlerts: Boolean(pref?.traffic_alerts_enabled ?? 1),
      gpsInterval: pref?.gps_interval || '3 seconds',
      geofenceRadius: pref?.geofence_radius || '100 meters',
      speedLimit: pref?.speed_limit || '40 km/h',
      emergencyHotline: pref?.emergency_hotline || '+91 731 4243600'
    }
  });
});

app.post('/api/settings', (req, res) => {
  const session = getSessionFromRequest(req);
  const body = req.body || {};
  const studentId = session?.role === 'student' ? session.user_id : (Number(body.studentId) || 4);
  const alertMins = parseInt(String(body.alertWindow || '5'), 10) || 5;

  if (body.name || body.email || body.phone) {
    if (session?.role === 'admin') {
      db.prepare('UPDATE admins SET full_name = COALESCE(?, full_name), email = COALESCE(?, email) WHERE admin_id = ?').run(
        body.name || null,
        body.email || null,
        session.user_id
      );
    } else if (session?.role === 'driver') {
      db.prepare('UPDATE drivers SET full_name = COALESCE(?, full_name), phone = COALESCE(?, phone) WHERE driver_id = ?').run(
        body.name || null,
        body.phone || null,
        session.user_id
      );
    } else {
      db.prepare('UPDATE students SET full_name = COALESCE(?, full_name), email = COALESCE(?, email), phone = COALESCE(?, phone) WHERE student_id = ?').run(
        body.name || null,
        body.email || null,
        body.phone || null,
        studentId
      );
    }
    if (session?.token && body.name) {
      db.prepare('UPDATE sessions SET name = ? WHERE token = ?').run(body.name, session.token);
    }
  }

  db.prepare(`
    INSERT INTO student_transit_preferences (
      student_id, preferred_route_id, preferred_shift, alert_window_minutes,
      push_enabled, sms_enabled, guardian_alerts_enabled, guardian_phone,
      traffic_alerts_enabled, gps_interval, geofence_radius, speed_limit, emergency_hotline
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(student_id) DO UPDATE SET
      preferred_route_id = excluded.preferred_route_id,
      preferred_shift = excluded.preferred_shift,
      alert_window_minutes = excluded.alert_window_minutes,
      push_enabled = excluded.push_enabled,
      sms_enabled = excluded.sms_enabled,
      guardian_alerts_enabled = excluded.guardian_alerts_enabled,
      guardian_phone = excluded.guardian_phone,
      traffic_alerts_enabled = excluded.traffic_alerts_enabled,
      gps_interval = excluded.gps_interval,
      geofence_radius = excluded.geofence_radius,
      speed_limit = excluded.speed_limit,
      emergency_hotline = excluded.emergency_hotline,
      updated_at = CURRENT_TIMESTAMP
  `).run(
    studentId,
    Number(body.selectedRouteId) || 1,
    body.preferredShift || 'Both Shifts',
    alertMins,
    body.pushEnabled ? 1 : 0,
    body.smsEnabled ? 1 : 0,
    body.parentAlerts ? 1 : 0,
    body.parentPhone || '+91 98260 98765',
    body.trafficAlerts !== false ? 1 : 0,
    body.gpsInterval || '3 seconds',
    body.geofenceRadius || '100 meters',
    body.speedLimit || '40 km/h',
    body.emergencyHotline || '+91 731 4243600'
  );

  res.json({ ok: true, settings: body });
});

app.use('/api', (req, res) => {
  res.status(404).json({ ok: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
});

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  res.status(500).json({ ok: false, message: err?.message || 'Internal server error' });
});

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirectRun) {
  app.listen(PORT, () => {
    console.log(`CampusRide API listening on http://localhost:${PORT}`);
  });
}

export default app;
