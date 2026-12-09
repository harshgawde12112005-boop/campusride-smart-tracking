import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const tempDbPath = path.join(os.tmpdir(), `campusride-test-${Date.now()}.db`);
process.env.CAMPUSRIDE_DB_PATH = tempDbPath;

const { default: app } = await import('../server/server.js');

let server;
let baseUrl;

async function api(pathname, options = {}) {
  const res = await fetch(`${baseUrl}${pathname}`, options);
  const contentType = res.headers.get('content-type') || '';
  const body = contentType.includes('application/json') ? await res.json() : await res.text();
  return { status: res.status, headers: res.headers, body };
}

before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      baseUrl = `http://127.0.0.1:${addr.port}`;
      resolve();
    });
  });
});

after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  for (const suffix of ['', '-wal', '-shm']) {
    try {
      fs.unlinkSync(`${tempDbPath}${suffix}`);
    } catch {
      continue;
    }
  }
});

describe('CampusRide Backend API & Database Suite', () => {
  it('returns seeded SQLite database counts on health check', async () => {
    const res = await api('/api/health');
    assert.equal(res.status, 200);
    assert.equal(res.body.ok, true);
    assert.equal(res.body.database, 'sqlite');
    assert.equal(res.body.counts.routes, 29);
    assert.equal(res.body.counts.stops, 419);
    assert.equal(res.body.counts.buses, 29);
    assert.equal(res.body.counts.drivers, 29);
    assert.equal(res.body.counts.trips, 29);
  });

  it('handles register, login, wrong password, session check, password change, and logout', async () => {
    const reg = await api('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Asha Mehta',
        email: 'asha_test@cdgi.edu.in',
        password: 'mypassword',
        department: 'CSE - 2nd Year',
        busNumber: 'Bus #3'
      })
    });
    assert.equal(reg.status, 201);
    assert.equal(reg.body.ok, true);
    assert.ok(reg.body.token);

    const dup = await api('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Asha Mehta',
        email: 'asha_test@cdgi.edu.in',
        password: 'mypassword'
      })
    });
    assert.equal(dup.status, 409);

    const badLogin = await api('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'asha_test@cdgi.edu.in',
        password: 'wrongpassword',
        role: 'student'
      })
    });
    assert.equal(badLogin.status, 401);

    const goodLogin = await api('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'asha_test@cdgi.edu.in',
        password: 'mypassword',
        role: 'student'
      })
    });
    assert.equal(goodLogin.status, 200);
    assert.equal(goodLogin.body.user.name, 'Asha Mehta');
    const token = goodLogin.body.token;

    const me = await api('/api/auth/me', {
      headers: { Authorization: `Bearer ${token}` }
    });
    assert.equal(me.status, 200);
    assert.equal(me.body.user.email, 'asha_test@cdgi.edu.in');

    const chg = await api('/api/auth/change-password', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ newPassword: 'newpassword123' })
    });
    assert.equal(chg.status, 200);

    const logout = await api('/api/auth/logout', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` }
    });
    assert.equal(logout.status, 200);

    const afterLogout = await api('/api/auth/me', {
      headers: { Authorization: `Bearer ${token}` }
    });
    assert.equal(afterLogout.status, 401);
  });

  it('supports full Bus CRUD and live location updates', async () => {
    const create = await api('/api/buses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        number: 'Bus #77',
        driver: 'MR. DEMO',
        route: 'Route 1',
        location: 'Rajwada',
        status: 'On Time'
      })
    });
    assert.equal(create.status, 201);
    const busId = create.body.bus.id;

    const getOne = await api(`/api/buses/${busId}`);
    assert.equal(getOne.status, 200);
    assert.equal(getOne.body.bus.number, 'Bus #77');

    const patch = await api(`/api/buses/${busId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'Delayed', location: 'Bhawarkua' })
    });
    assert.equal(patch.status, 200);
    assert.equal(patch.body.bus.status, 'Delayed');

    const loc = await api(`/api/buses/${busId}/location`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ location: 'IT Park', latitude: 22.665, longitude: 75.871, speed: 40 })
    });
    assert.equal(loc.status, 200);
    assert.equal(loc.body.bus.location, 'IT Park');

    const del = await api(`/api/buses/${busId}`, { method: 'DELETE' });
    assert.equal(del.status, 200);
  });

  it('supports Routes, Stops, Search, Drivers, Assignments, and Students CRUD', async () => {
    const routeRes = await api('/api/routes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Route Express', start: 'Dewas Naka', destination: 'CDGI' })
    });
    assert.equal(routeRes.status, 201);
    const routeId = routeRes.body.route.id;

    const stopRes = await api('/api/stops', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        stopName: 'TEST LANDMARK',
        routeName: 'Route Express',
        busNumber: 'Bus #1',
        morningPickup: '07:55 AM'
      })
    });
    assert.equal(stopRes.status, 201);
    const stopId = stopRes.body.stop.id;

    const searchRes = await api('/api/stops/search?q=TEST%20LANDMARK');
    assert.equal(searchRes.status, 200);
    assert.ok(searchRes.body.stops.length >= 1);

    const driversRes = await api('/api/drivers');
    assert.equal(driversRes.status, 200);
    assert.ok(driversRes.body.drivers.length >= 29);

    const assignRes = await api('/api/assignments');
    assert.equal(assignRes.status, 200);
    assert.ok(assignRes.body.assignments.length >= 29);

    const stuCreate = await api('/api/students', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Vikram Rao', department: 'IT - 2nd Year', bus: 'Bus #2' })
    });
    assert.equal(stuCreate.status, 201);
    const stuId = stuCreate.body.student.id;

    const stuPatch = await api(`/api/students/${stuId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ boardingStatus: 'Boarded' })
    });
    assert.equal(stuPatch.status, 200);
    assert.equal(stuPatch.body.boardingStatus, 'Boarded');

    await api(`/api/students/${stuId}`, { method: 'DELETE' });
    await api(`/api/stops/${stopId}`, { method: 'DELETE' });
    await api(`/api/routes/${routeId}`, { method: 'DELETE' });
  });

  it('supports Trips lifecycle, Live Tracking, ETA prediction, Inspections, Analytics, CSV export, Notifications, and Settings', async () => {
    const trips = await api('/api/trips/active');
    assert.equal(trips.status, 200);
    assert.ok(trips.body.trips.length >= 29);

    const adv = await api('/api/trips/1/advance', { method: 'PATCH' });
    assert.equal(adv.status, 200);
    assert.equal(adv.body.currentStopOrder, 4);

    const rst = await api('/api/trips/1/reset', { method: 'POST' });
    assert.equal(rst.status, 200);
    assert.equal(rst.body.currentStopOrder, 1);

    const delay = await api('/api/trips/1/delay', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ minutes: '8', reason: 'Traffic', routeName: 'Route 1' })
    });
    assert.equal(delay.status, 201);

    const sos = await api('/api/trips/1/sos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ busNumber: 'Bus #1', routeName: 'Route 1' })
    });
    assert.equal(sos.status, 201);

    const trkPost = await api('/api/tracking', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tripId: 1, latitude: 22.65, longitude: 75.87, speed: 42 })
    });
    assert.equal(trkPost.status, 201);

    const trkLive = await api('/api/tracking/live');
    assert.equal(trkLive.status, 200);
    assert.ok(trkLive.body.buses.length >= 29);

    const etaGet = await api('/api/eta/1');
    assert.equal(etaGet.status, 200);
    assert.ok(etaGet.body.etaMinutes >= 1);

    const etaPredict = await api('/api/eta/predict', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ routeId: 1, currentSpeedKmph: 30, distanceToTargetKm: 10, trafficLevel: 3 })
    });
    assert.equal(etaPredict.status, 200);
    assert.ok(etaPredict.body.predictedEtaMinutes > 0);

    const inspPost = await api('/api/inspections', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ busNumber: 'Bus #1', fuelLevel: 92, tirePressure: 35, firstAidOk: true })
    });
    assert.equal(inspPost.status, 200);

    const inspGet = await api('/api/inspections/Bus%20%231');
    assert.equal(inspGet.status, 200);
    assert.equal(inspGet.body.inspection.fuelLevel, 92);

    const analytics = await api('/api/analytics/overview');
    assert.equal(analytics.status, 200);
    assert.equal(analytics.body.overview.totalRoutes, 29);

    const csv = await api('/api/export/report?format=csv');
    assert.equal(csv.status, 200);
    assert.ok(csv.body.includes('Route,Origin,Destination,Stops,Bus,Status'));

    const notifPost = await api('/api/notifications', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Admin Test Notice', target: 'Broadcast to all Students' })
    });
    assert.equal(notifPost.status, 201);
    const notifId = notifPost.body.notification.id;

    const readOne = await api(`/api/notifications/${notifId}/read`, { method: 'PATCH' });
    assert.equal(readOne.status, 200);

    const readAll = await api('/api/notifications/read-all', { method: 'PATCH' });
    assert.equal(readAll.status, 200);
    assert.equal(readAll.body.notifications.filter((n) => n.unread).length, 0);

    const delNotif = await api(`/api/notifications/${notifId}`, { method: 'DELETE' });
    assert.equal(delNotif.status, 200);

    const setPost = await api('/api/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ selectedRouteId: 5, alertWindow: '15 mins' })
    });
    assert.equal(setPost.status, 200);

    const setGet = await api('/api/settings');
    assert.equal(setGet.status, 200);
    assert.equal(setGet.body.settings.selectedRouteId, 5);

    const notFound = await api('/api/does-not-exist');
    assert.equal(notFound.status, 404);
  });
});
