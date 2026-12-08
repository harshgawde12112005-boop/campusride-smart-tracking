import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, 'campusride.db');
const csvPath = path.resolve(__dirname, '../src/data/cdgi_bus_routes.csv');

const db = new DatabaseSync(dbPath);
db.exec('PRAGMA foreign_keys = ON;');

db.exec(`
CREATE TABLE IF NOT EXISTS admins (
  admin_id INTEGER PRIMARY KEY AUTOINCREMENT,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS students (
  student_id INTEGER PRIMARY KEY AUTOINCREMENT,
  roll_number TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  email TEXT UNIQUE,
  phone TEXT,
  department TEXT,
  year_of_study INTEGER,
  bus_number TEXT DEFAULT 'Bus #4',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS drivers (
  driver_id INTEGER PRIMARY KEY AUTOINCREMENT,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  license_number TEXT NOT NULL UNIQUE,
  status TEXT DEFAULT 'Active',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS buses (
  bus_id INTEGER PRIMARY KEY AUTOINCREMENT,
  bus_number TEXT NOT NULL UNIQUE,
  registration_number TEXT NOT NULL UNIQUE,
  capacity INTEGER NOT NULL DEFAULT 42,
  status TEXT DEFAULT 'On Time',
  current_location TEXT DEFAULT 'CDGI Main Gate',
  last_updated TEXT DEFAULT 'Just now',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS routes (
  route_id INTEGER PRIMARY KEY AUTOINCREMENT,
  route_name TEXT NOT NULL,
  route_code TEXT NOT NULL UNIQUE,
  start_location TEXT,
  end_location TEXT DEFAULT 'CDGI',
  status TEXT DEFAULT 'Active',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS stops (
  stop_id INTEGER PRIMARY KEY AUTOINCREMENT,
  stop_name TEXT NOT NULL,
  address TEXT,
  latitude REAL,
  longitude REAL,
  status TEXT DEFAULT 'Active'
);

CREATE TABLE IF NOT EXISTS route_stops (
  route_id INTEGER NOT NULL,
  stop_id INTEGER NOT NULL,
  stop_order INTEGER NOT NULL,
  estimated_minutes INTEGER DEFAULT 5,
  PRIMARY KEY (route_id, stop_id),
  UNIQUE (route_id, stop_order),
  FOREIGN KEY (route_id) REFERENCES routes(route_id),
  FOREIGN KEY (stop_id) REFERENCES stops(stop_id)
);

CREATE TABLE IF NOT EXISTS route_stop_schedules (
  route_id INTEGER NOT NULL,
  stop_id INTEGER NOT NULL,
  schedule_kind TEXT NOT NULL CHECK (schedule_kind IN ('MorningPickup', 'EveningDropoff')),
  scheduled_time TEXT NOT NULL,
  PRIMARY KEY (route_id, stop_id, schedule_kind),
  FOREIGN KEY (route_id, stop_id) REFERENCES route_stops(route_id, stop_id)
);

CREATE TABLE IF NOT EXISTS bus_assignments (
  assignment_id INTEGER PRIMARY KEY AUTOINCREMENT,
  bus_id INTEGER NOT NULL,
  driver_id INTEGER NOT NULL,
  route_id INTEGER NOT NULL,
  assignment_date TEXT NOT NULL,
  status TEXT DEFAULT 'Active',
  FOREIGN KEY (bus_id) REFERENCES buses(bus_id),
  FOREIGN KEY (driver_id) REFERENCES drivers(driver_id),
  FOREIGN KEY (route_id) REFERENCES routes(route_id)
);

CREATE TABLE IF NOT EXISTS trips (
  trip_id INTEGER PRIMARY KEY AUTOINCREMENT,
  assignment_id INTEGER NOT NULL,
  start_time TEXT,
  end_time TEXT,
  trip_status TEXT DEFAULT 'In Progress',
  current_stop_order INTEGER DEFAULT 1,
  FOREIGN KEY (assignment_id) REFERENCES bus_assignments(assignment_id)
);

CREATE TABLE IF NOT EXISTS live_tracking (
  tracking_id INTEGER PRIMARY KEY AUTOINCREMENT,
  trip_id INTEGER NOT NULL,
  latitude REAL NOT NULL,
  longitude REAL NOT NULL,
  speed REAL DEFAULT 38.0,
  recorded_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (trip_id) REFERENCES trips(trip_id)
);

CREATE TABLE IF NOT EXISTS notifications (
  notification_id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER,
  admin_id INTEGER,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  notification_type TEXT DEFAULT 'alert',
  target TEXT DEFAULT 'Broadcast to all Students',
  unread INTEGER DEFAULT 1,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  read_at TEXT,
  FOREIGN KEY (student_id) REFERENCES students(student_id),
  FOREIGN KEY (admin_id) REFERENCES admins(admin_id)
);

CREATE TABLE IF NOT EXISTS student_transit_preferences (
  student_id INTEGER PRIMARY KEY,
  preferred_route_id INTEGER,
  boarding_stop_id INTEGER,
  preferred_shift TEXT DEFAULT 'Both Shifts',
  alert_window_minutes INTEGER DEFAULT 5,
  push_enabled INTEGER NOT NULL DEFAULT 1,
  sms_enabled INTEGER NOT NULL DEFAULT 1,
  guardian_alerts_enabled INTEGER NOT NULL DEFAULT 1,
  guardian_phone TEXT DEFAULT '+91 98260 98765',
  traffic_alerts_enabled INTEGER NOT NULL DEFAULT 1,
  gps_interval TEXT DEFAULT '3 seconds',
  geofence_radius TEXT DEFAULT '100 meters',
  speed_limit TEXT DEFAULT '40 km/h',
  emergency_hotline TEXT DEFAULT '+91 731 4243600',
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES students(student_id)
);
`);

function parseCsvRows() {
  if (!fs.existsSync(csvPath)) return [];
  const raw = fs.readFileSync(csvPath, 'utf8').trim();
  const lines = raw.split(/\r?\n/).slice(1);
  const rows = [];
  for (const line of lines) {
    if (!line.trim()) continue;
    const parts = line.split(',').map((item) => item.trim());
    if (parts.length < 5) continue;
    rows.push({
      routeNumber: Number(parts[0]),
      driverName: parts[1],
      stopName: parts[2],
      morningPickup: parts[3],
      eveningDropoff: parts[4]
    });
  }
  return rows;
}

function getApproxCoords(stopName, routeNumber, stopOrder) {
  const key = stopName.toUpperCase();
  if (key.includes('CDGI')) return [22.6289, 75.8824];
  if (key.includes('BHAWARKUA') || key.includes('BHANWARKUA')) return [22.6931, 75.8647];
  if (key.includes('PALASIA')) return [22.7244, 75.8839];
  if (key.includes('VIJAY NAGAR')) return [22.7533, 75.8937];
  if (key.includes('RAJWADA')) return [22.7196, 75.8577];
  if (key.includes('GANDHI NAGAR')) return [22.7590, 75.8230];
  if (key.includes('DEWAS')) return [22.9676, 76.0534];
  if (key.includes('MHOW')) return [22.5524, 75.7565];
  const angle = ((routeNumber * 29 + stopOrder * 17) % 360) * (Math.PI / 180);
  const radius = 0.02 + ((stopOrder % 8) * 0.008);
  return [
    Number((22.695 + Math.cos(angle) * radius).toFixed(6)),
    Number((75.868 + Math.sin(angle) * radius).toFixed(6))
  ];
}

function seedDatabase() {
  const routeCount = db.prepare('SELECT COUNT(*) AS cnt FROM routes').get().cnt;
  if (routeCount > 0) return;

  db.exec('BEGIN');
  try {
    const insertAdmin = db.prepare(
      'INSERT INTO admins (full_name, email, password_hash) VALUES (?, ?, ?)'
    );
    insertAdmin.run('CDGI Administrator', 'admin@cdgi.edu.in', 'admin123');

    const insertStudent = db.prepare(
      'INSERT INTO students (roll_number, full_name, email, phone, department, year_of_study, bus_number) VALUES (?, ?, ?, ?, ?, ?, ?)'
    );
    insertStudent.run('CDGI1001', 'Riya Sharma', 'riya_sharma@cdgi.edu.in', '+91 98260 11001', 'CSE - 2nd Year', 2, 'Bus #6');
    insertStudent.run('CDGI1002', 'Aarav Patel', 'aarav_patel@cdgi.edu.in', '+91 98260 11002', 'IT - 3rd Year', 3, 'Bus #1');
    insertStudent.run('CDGI1003', 'Ananya Jain', 'ananya_jain@cdgi.edu.in', '+91 98260 11003', 'ECE - 1st Year', 1, 'Bus #4');
    insertStudent.run('CDGI1004', 'Harsh Gawde', 'harsh_gawde@cdgi.edu.in', '+91 98260 14120', 'AI & DS - 3rd Year', 3, 'Bus #4');

    const rows = parseCsvRows();
    const grouped = new Map();
    for (const row of rows) {
      if (!grouped.has(row.routeNumber)) {
        grouped.set(row.routeNumber, []);
      }
      grouped.get(row.routeNumber).push(row);
    }

    const insertDriver = db.prepare(
      'INSERT INTO drivers (full_name, phone, license_number, status) VALUES (?, ?, ?, ?)'
    );
    const insertBus = db.prepare(
      'INSERT INTO buses (bus_number, registration_number, capacity, status, current_location, last_updated) VALUES (?, ?, ?, ?, ?, ?)'
    );
    const insertRoute = db.prepare(
      'INSERT INTO routes (route_name, route_code, start_location, end_location, status) VALUES (?, ?, ?, ?, ?)'
    );
    const findStop = db.prepare('SELECT stop_id FROM stops WHERE stop_name = ?');
    const insertStop = db.prepare(
      'INSERT INTO stops (stop_name, address, latitude, longitude, status) VALUES (?, ?, ?, ?, ?)'
    );
    const insertRouteStop = db.prepare(
      'INSERT INTO route_stops (route_id, stop_id, stop_order, estimated_minutes) VALUES (?, ?, ?, ?)'
    );
    const insertSchedule = db.prepare(
      'INSERT INTO route_stop_schedules (route_id, stop_id, schedule_kind, scheduled_time) VALUES (?, ?, ?, ?)'
    );
    const insertAssignment = db.prepare(
      'INSERT INTO bus_assignments (bus_id, driver_id, route_id, assignment_date, status) VALUES (?, ?, ?, ?, ?)'
    );
    const insertTrip = db.prepare(
      'INSERT INTO trips (assignment_id, start_time, trip_status, current_stop_order) VALUES (?, ?, ?, ?)'
    );
    const insertTracking = db.prepare(
      'INSERT INTO live_tracking (trip_id, latitude, longitude, speed) VALUES (?, ?, ?, ?)'
    );

    const today = new Date().toISOString().slice(0, 10);
    let firstRouteId = null;
    let firstStopId = null;

    for (const [routeNum, stopList] of grouped.entries()) {
      const firstStop = stopList[0];
      const driverName = firstStop.driverName || `Driver ${routeNum}`;
      const phoneSuffix = String(routeNum).padStart(2, '0');
      const driverPhone = `+91 98260${phoneSuffix}120`;
      const busNumber = `Bus #${routeNum}`;
      const busStatus = routeNum === 2 ? 'Delayed' : routeNum === 7 ? 'Maintenance' : 'On Time';
      const currentStopSample = stopList[Math.min(2, stopList.length - 1)]?.stopName || 'CDGI Main Gate';

      const driverRes = insertDriver.run(driverName, driverPhone, `MP09-CDGI-${100 + routeNum}`, 'Active');
      const busRes = insertBus.run(
        busNumber,
        `MP-09-FA-${1000 + routeNum}`,
        42,
        busStatus,
        currentStopSample,
        firstStop.morningPickup
      );
      const routeRes = insertRoute.run(
        `Route ${routeNum}`,
        `R${routeNum}`,
        firstStop.stopName,
        'CDGI',
        'Active'
      );

      const routeId = Number(routeRes.lastInsertRowid);
      if (firstRouteId === null) firstRouteId = routeId;

      const assignRes = insertAssignment.run(
        Number(busRes.lastInsertRowid),
        Number(driverRes.lastInsertRowid),
        routeId,
        today,
        'Active'
      );
      const tripRes = insertTrip.run(
        Number(assignRes.lastInsertRowid),
        firstStop.morningPickup,
        'In Progress',
        Math.min(3, stopList.length)
      );
      const tripId = Number(tripRes.lastInsertRowid);

      const seenStopsInRoute = new Set();
      let order = 1;
      for (const st of stopList) {
        if (seenStopsInRoute.has(st.stopName)) continue;
        seenStopsInRoute.add(st.stopName);

        let existingStop = findStop.get(st.stopName);
        let stopId;
        const [lat, lng] = getApproxCoords(st.stopName, routeNum, order);
        if (existingStop) {
          stopId = existingStop.stop_id;
        } else {
          const stopRes = insertStop.run(st.stopName, `${st.stopName}, Indore`, lat, lng, 'Active');
          stopId = Number(stopRes.lastInsertRowid);
        }

        if (firstStopId === null && st.stopName === 'GANDHI NAGAR') {
          firstStopId = stopId;
        }

        insertRouteStop.run(routeId, stopId, order, order * 5);
        insertSchedule.run(routeId, stopId, 'MorningPickup', st.morningPickup);
        insertSchedule.run(routeId, stopId, 'EveningDropoff', st.eveningDropoff);

        if (order === Math.min(3, stopList.length)) {
          insertTracking.run(tripId, lat, lng, 38.0);
        }
        order += 1;
      }
    }

    db.prepare(
      'INSERT INTO student_transit_preferences (student_id, preferred_route_id, boarding_stop_id, preferred_shift, alert_window_minutes, push_enabled, sms_enabled, guardian_alerts_enabled, guardian_phone, traffic_alerts_enabled) VALUES (?, ?, ?, ?, ?, 1, 1, 1, ?, 1)'
    ).run(4, firstRouteId, firstStopId, 'Both Shifts', 5, '+91 98260 98765');

    const insertNotif = db.prepare(
      'INSERT INTO notifications (student_id, admin_id, title, message, notification_type, target, unread) VALUES (?, ?, ?, ?, ?, ?, ?)'
    );
    insertNotif.run(4, 1, 'Bus #4 (City → CDGI Main Gate)', 'Route A • 2 mins ago • 11:30 AM', 'bus', 'Broadcast to all Students', 1);
    insertNotif.run(4, 1, 'Route B maintenance', 'Service may be affected • 1 hr ago', 'alert', 'General Campus Alert', 1);
    insertNotif.run(4, 1, 'New route added', 'Route D • 3 hrs ago', 'info', 'General Campus Alert', 0);

    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

seedDatabase();

export default db;
