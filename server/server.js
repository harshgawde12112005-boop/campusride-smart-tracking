import express from 'express';
import cors from 'cors';
import db from './db.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const AVATARS = {
  student: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
  admin: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
  driver: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
};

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
    students: db.prepare('SELECT COUNT(*) AS cnt FROM students').get().cnt,
    notifications: db.prepare('SELECT COUNT(*) AS cnt FROM notifications').get().cnt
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
    const adminRow = db.prepare('SELECT * FROM admins WHERE LOWER(email) = LOWER(?)').get(cleanEmail)
      || db.prepare('SELECT * FROM admins ORDER BY admin_id ASC LIMIT 1').get();
    const displayName = cleanEmail === adminRow?.email
      ? adminRow.full_name
      : cleanEmail.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    return res.json({
      ok: true,
      user: {
        id: adminRow?.admin_id || 1,
        name: displayName || 'CDGI Administrator',
        email: cleanEmail,
        role: 'admin',
        department: 'CDGI Fleet Control',
        avatarUrl: AVATARS.admin
      }
    });
  }

  if (role === 'driver') {
    const driverRow = db.prepare(`
      SELECT d.*, b.bus_number, r.route_name
      FROM drivers d
      LEFT JOIN bus_assignments ba ON ba.driver_id = d.driver_id
      LEFT JOIN buses b ON b.bus_id = ba.bus_id
      LEFT JOIN routes r ON r.route_id = ba.route_id
      ORDER BY d.driver_id ASC
      LIMIT 1
    `).get();
    const displayName = cleanEmail === 'driver@cdgi.edu.in'
      ? (driverRow?.full_name || 'MR. SUMIT')
      : cleanEmail.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    return res.json({
      ok: true,
      user: {
        id: driverRow?.driver_id || 1,
        name: displayName,
        email: cleanEmail,
        role: 'driver',
        busNumber: driverRow?.bus_number || 'Bus #1',
        route: driverRow?.route_name || 'Route 1',
        phone: driverRow?.phone || '+91 9826014120',
        avatarUrl: AVATARS.driver
      }
    });
  }

  let studentRow = db.prepare('SELECT * FROM students WHERE LOWER(email) = LOWER(?)').get(cleanEmail);
  if (!studentRow) {
    studentRow = db.prepare('SELECT * FROM students WHERE roll_number = ?').get('CDGI1004')
      || db.prepare('SELECT * FROM students ORDER BY student_id DESC LIMIT 1').get();
  }
  const displayName = cleanEmail === studentRow?.email
    ? studentRow.full_name
    : cleanEmail.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  res.json({
    ok: true,
    user: {
      id: studentRow?.student_id || 4,
      name: displayName || 'Harsh Gawde',
      email: cleanEmail,
      role: 'student',
      branch: studentRow?.department || 'AI & DS',
      year: studentRow?.year_of_study ? `${studentRow.year_of_study}rd Year` : '3rd Year',
      preferredStop: 'CDGI Main Gate',
      avatarUrl: AVATARS.student
    }
  });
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
    'INSERT INTO drivers (full_name, phone, license_number, status) VALUES (?, ?, ?, ?)'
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
      const drvRes = driverInsert.run(driver.trim() || 'Assigned Driver', '+91 9826099999', `MP09-DRV-${Date.now() % 100000}`, 'Active');
      driverId = Number(drvRes.lastInsertRowid);
    }

    const routeRow = db.prepare('SELECT route_id FROM routes WHERE LOWER(route_name) = LOWER(?)').get(route.trim())
      || db.prepare('SELECT route_id FROM routes ORDER BY route_id ASC LIMIT 1').get();

    if (routeRow) {
      assignInsert.run(busId, driverId, routeRow.route_id, new Date().toISOString().slice(0, 10), 'Active');
    }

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

app.delete('/api/buses/:id', (req, res) => {
  const busId = Number(req.params.id);
  db.prepare('DELETE FROM live_tracking WHERE trip_id IN (SELECT trip_id FROM trips WHERE assignment_id IN (SELECT assignment_id FROM bus_assignments WHERE bus_id = ?))').run(busId);
  db.prepare('DELETE FROM trips WHERE assignment_id IN (SELECT assignment_id FROM bus_assignments WHERE bus_id = ?)').run(busId);
  db.prepare('DELETE FROM bus_assignments WHERE bus_id = ?').run(busId);
  db.prepare('DELETE FROM buses WHERE bus_id = ?').run(busId);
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
      stops: Number(stops) || 0,
      totalStops: Number(stops) || 0,
      performance: 95,
      status: 'Active'
    }
  });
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
      bus_number AS bus
    FROM students
    ORDER BY student_id ASC
  `).all();
  res.json({ ok: true, students: rows });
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
      b.bus_number AS busNumber,
      d.full_name AS driverName,
      d.phone AS driverPhone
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
    SELECT t.*, ba.route_id, ba.bus_id
    FROM trips t
    JOIN bus_assignments ba ON ba.assignment_id = t.assignment_id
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
  }

  res.json({
    ok: true,
    tripId,
    currentStopOrder: nextOrder,
    tripStatus: nextStatus,
    currentStopName: stopInfo?.stop_name || 'CDGI'
  });
});

app.post('/api/trips/:id/delay', (req, res) => {
  const tripId = Number(req.params.id);
  const { minutes = '5', reason = 'Traffic Congestion', routeName = 'Route 1' } = req.body || {};

  const trip = db.prepare(`
    SELECT t.trip_id, ba.bus_id
    FROM trips t
    JOIN bus_assignments ba ON ba.assignment_id = t.assignment_id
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

  const created = db.prepare('SELECT * FROM notifications WHERE notification_id = ?').get(Number(result.lastInsertRowid));
  res.status(201).json({ ok: true, tripId, notification: formatNotification(created) });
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

app.get('/api/settings', (req, res) => {
  const pref = db.prepare('SELECT * FROM student_transit_preferences WHERE student_id = 4').get();
  const student = db.prepare('SELECT full_name, email, phone FROM students WHERE student_id = 4').get();
  res.json({
    ok: true,
    settings: {
      name: student?.full_name || 'Harsh Gawde',
      email: student?.email || 'harsh_gawde@cdgi.edu.in',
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
  const body = req.body || {};
  const alertMins = parseInt(String(body.alertWindow || '5'), 10) || 5;

  if (body.name || body.email || body.phone) {
    db.prepare('UPDATE students SET full_name = COALESCE(?, full_name), email = COALESCE(?, email), phone = COALESCE(?, phone) WHERE student_id = 4').run(
      body.name || null,
      body.email || null,
      body.phone || null
    );
  }

  db.prepare(`
    INSERT INTO student_transit_preferences (
      student_id, preferred_route_id, preferred_shift, alert_window_minutes,
      push_enabled, sms_enabled, guardian_alerts_enabled, guardian_phone,
      traffic_alerts_enabled, gps_interval, geofence_radius, speed_limit, emergency_hotline
    ) VALUES (4, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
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

app.listen(PORT, () => {
  console.log(`CampusRide API listening on http://localhost:${PORT}`);
});
