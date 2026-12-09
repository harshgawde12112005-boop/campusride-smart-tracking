import React, { useEffect, useState } from 'react';
import {
  User,
  ShieldCheck,
  Bell,
  Route as RouteIcon,
  MapPin,
  Clock,
  Phone,
  CheckCircle2,
  Save,
  LogOut,
  QrCode,
  FileDown,
  Sparkles,
  Smartphone,
  Gauge,
  Sliders,
  AlertTriangle,
  GraduationCap,
  Bus,
  Check
} from 'lucide-react';
import { CampusRideLogo, CdgiEmblem } from './BrandLogos';
import { CDGI_ROUTES, CDGI_ALL_STOPS } from '../../data/transitDatabase';
import { apiFetch } from '../../utils/apiClient';
import './UnifiedSettings.css';

export function UnifiedSettings({ user, onLogout, onUpdateUser = null, onBack = null }) {
  const role = user?.role || 'student';

  const [activeSubtab, setActiveSubtab] = useState(
    role === 'student' ? 'profile' : role === 'admin' ? 'fleet' : 'profile'
  );

  // Profile State
  const [name, setName] = useState(user?.name || (role === 'admin' ? 'CDGI Administrator' : role === 'driver' ? 'MR. SUMIT' : 'Harsh Gawde'));
  const [email, setEmail] = useState(user?.email || (role === 'admin' ? 'admin@cdgi.edu.in' : role === 'driver' ? 'driver@cdgi.edu.in' : 'student@cdgi.edu.in'));
  const [phone, setPhone] = useState(user?.phone || '+91 98260 14120');
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80');

  // Transit Preferences State
  const [selectedRouteId, setSelectedRouteId] = useState(1);
  const [selectedStop, setSelectedStop] = useState('GANDHI NAGAR');
  const [alertWindow, setAlertWindow] = useState('5 mins');
  const [preferredShift, setPreferredShift] = useState('Both Shifts');

  // Notifications & Safety State
  const [pushEnabled, setPushEnabled] = useState(true);
  const [smsEnabled, setSmsEnabled] = useState(true);
  const [parentAlerts, setParentAlerts] = useState(true);
  const [parentPhone, setParentPhone] = useState('+91 98260 98765');
  const [trafficAlerts, setTrafficAlerts] = useState(true);

  // Fleet & Admin State
  const [gpsInterval, setGpsInterval] = useState('3 seconds');
  const [geofenceRadius, setGeofenceRadius] = useState('100 meters');
  const [speedLimit, setSpeedLimit] = useState('40 km/h');
  const [emergencyHotline, setEmergencyHotline] = useState('+91 731 4243600');

  const [toastMessage, setToastMessage] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let active = true;
    apiFetch('/api/settings')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.settings) return;
        const s = data.settings;
        if (s.selectedRouteId) setSelectedRouteId(s.selectedRouteId);
        if (s.selectedStop) setSelectedStop(s.selectedStop);
        if (s.alertWindow) setAlertWindow(s.alertWindow);
        if (s.preferredShift) setPreferredShift(s.preferredShift);
        if (typeof s.pushEnabled === 'boolean') setPushEnabled(s.pushEnabled);
        if (typeof s.smsEnabled === 'boolean') setSmsEnabled(s.smsEnabled);
        if (typeof s.parentAlerts === 'boolean') setParentAlerts(s.parentAlerts);
        if (s.parentPhone) setParentPhone(s.parentPhone);
        if (typeof s.trafficAlerts === 'boolean') setTrafficAlerts(s.trafficAlerts);
        if (s.gpsInterval) setGpsInterval(s.gpsInterval);
        if (s.geofenceRadius) setGeofenceRadius(s.geofenceRadius);
        if (s.speedLimit) setSpeedLimit(s.speedLimit);
        if (s.emergencyHotline) setEmergencyHotline(s.emergencyHotline);
      })
      .catch(() => null);
    return () => {
      active = false;
    };
  }, []);

  const selectedRouteObj = CDGI_ROUTES.find(r => r.id === Number(selectedRouteId)) || CDGI_ROUTES[0];

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleSaveSettings = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setIsSaving(true);

    const payload = {
      name,
      email,
      phone,
      avatarUrl,
      selectedRouteId,
      selectedStop,
      alertWindow,
      pushEnabled,
      smsEnabled,
      parentAlerts,
      parentPhone,
      gpsInterval,
      geofenceRadius,
      speedLimit
    };

    try {
      // 1. Save to session storage
      sessionStorage.setItem('cdgi_user_settings', JSON.stringify(payload));

      // 2. Persist to Node.js backend
      await apiFetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).catch(() => null);

      if (onUpdateUser) {
        onUpdateUser({ ...user, name, email, phone, avatarUrl });
      }

      showToast('✅ Preferences & Settings saved successfully!');
    } catch {
      showToast('Settings saved locally.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDownloadPass = () => {
    const passHtml = `<!doctype html><html><body style="font-family:sans-serif;padding:24px;">
      <div style="max-width:420px;border:2px solid #005A50;border-radius:12px;padding:20px;">
        <h2 style="color:#005A50;margin:0 0 8px;">CDGI CampusRide Digital Pass</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Role:</strong> ${role.toUpperCase()}</p>
        <p><strong>Route:</strong> ${selectedRouteObj.routeName} (${selectedRouteObj.origin} - CDGI)</p>
        <p><strong>Boarding Stop:</strong> ${selectedStop}</p>
        <p><strong>Shift:</strong> ${preferredShift}</p>
      </div>
    </body></html>`;
    try {
      const blob = new Blob([passHtml], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'campusride-transit-pass.html';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch {
      return;
    }
    showToast('Digital Transit Pass downloaded!');
  };

  return (
    <div className="unified-settings-root">
      {/* Settings Header */}
      <div className="settings-page-header">
        <div>
          <h2>⚙️ Preferences & Account Settings</h2>
          <p>Configure personal profiles, transit routes, SMS notifications, and security options.</p>
        </div>
        {onBack && (
          <button type="button" className="settings-back-btn" onClick={onBack}>
            ← Back to Dashboard
          </button>
        )}
      </div>

      {toastMessage && (
        <div className="settings-toast-banner">
          <CheckCircle2 size={16} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Container */}
      <div className="settings-split-layout">
        {/* Left: Tab Navigation */}
        <aside className="settings-nav-sidebar">
          <button
            type="button"
            className={`settings-tab-btn ${activeSubtab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveSubtab('profile')}
          >
            <User size={16} />
            <span>Profile & Account</span>
          </button>

          <button
            type="button"
            className={`settings-tab-btn ${activeSubtab === 'transit' ? 'active' : ''}`}
            onClick={() => setActiveSubtab('transit')}
          >
            <RouteIcon size={16} />
            <span>Transit & Bus Route</span>
          </button>

          <button
            type="button"
            className={`settings-tab-btn ${activeSubtab === 'notifications' ? 'active' : ''}`}
            onClick={() => setActiveSubtab('notifications')}
          >
            <Bell size={16} />
            <span>Alerts & Notifications</span>
          </button>

          {role === 'student' && (
            <button
              type="button"
              className={`settings-tab-btn ${activeSubtab === 'pass' ? 'active' : ''}`}
              onClick={() => setActiveSubtab('pass')}
            >
              <QrCode size={16} />
              <span>Digital Transit Pass</span>
            </button>
          )}

          {(role === 'admin' || role === 'driver') && (
            <button
              type="button"
              className={`settings-tab-btn ${activeSubtab === 'fleet' ? 'active' : ''}`}
              onClick={() => setActiveSubtab('fleet')}
            >
              <Gauge size={16} />
              <span>Fleet & GPS System</span>
            </button>
          )}

          <hr className="settings-sidebar-hr" />

          <button type="button" className="settings-tab-btn logout-danger-btn" onClick={onLogout}>
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </aside>

        {/* Right: Tab Panel Body */}
        <div className="settings-tab-content-card">
          {/* TAB 1: Profile & Account */}
          {activeSubtab === 'profile' && (
            <form onSubmit={handleSaveSettings} className="settings-form-section">
              <h3 className="section-title">Personal Profile Details</h3>
              <p className="section-subtitle">Update your official college contact details and transit identity.</p>

              <div className="profile-photo-row">
                <img src={avatarUrl} alt={name} className="profile-large-avatar" />
                <div className="photo-actions">
                  <strong>{name}</strong>
                  <span>{role === 'admin' ? 'CDGI Central Administrator' : role === 'driver' ? 'CDGI Fleet Pilot' : 'B.Tech AI & DS • 3rd Year'}</span>
                  <div className="avatar-presets-row">
                    <button 
                      type="button" 
                      className="preset-btn"
                      onClick={() => setAvatarUrl('https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80')}
                    >
                      Avatar 1
                    </button>
                    <button 
                      type="button" 
                      className="preset-btn"
                      onClick={() => setAvatarUrl('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80')}
                    >
                      Avatar 2
                    </button>
                    <button 
                      type="button" 
                      className="preset-btn"
                      onClick={() => setAvatarUrl('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80')}
                    >
                      Avatar 3
                    </button>
                  </div>
                </div>
              </div>

              <div className="settings-form-grid">
                <div className="form-group">
                  <label>Full Name</label>
                  <input 
                    type="text" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                    required 
                  />
                </div>

                <div className="form-group">
                  <label>College Email Address</label>
                  <input 
                    type="email" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    required 
                  />
                </div>

                <div className="form-group">
                  <label>Mobile Number (For SMS Tracking)</label>
                  <input 
                    type="tel" 
                    value={phone} 
                    onChange={(e) => setPhone(e.target.value)} 
                  />
                </div>

                <div className="form-group">
                  <label>Institutional Role</label>
                  <input 
                    type="text" 
                    value={role === 'admin' ? 'System Administrator' : role === 'driver' ? 'Commercial Transit Driver' : 'Undergraduate Student'} 
                    disabled 
                    style={{ background: '#f1f5f9' }}
                  />
                </div>
              </div>

              <button type="submit" className="btn-save-settings" disabled={isSaving}>
                <Save size={16} />
                <span>{isSaving ? 'Saving...' : 'Save Profile Changes'}</span>
              </button>
            </form>
          )}

          {/* TAB 2: Transit & Bus Route Preferences */}
          {activeSubtab === 'transit' && (
            <form onSubmit={handleSaveSettings} className="settings-form-section">
              <h3 className="section-title">Bus Route & Timetable Preferences</h3>
              <p className="section-subtitle">Select your primary daily bus route and boarding stop across Indore metro.</p>

              <div className="settings-form-grid">
                <div className="form-group full-width">
                  <label>Assigned Transit Route (from 29 Official CDGI Routes)</label>
                  <select 
                    value={selectedRouteId} 
                    onChange={(e) => setSelectedRouteId(Number(e.target.value))}
                  >
                    {CDGI_ROUTES.map(r => (
                      <option key={r.id} value={r.id}>
                        {r.routeName}: {r.origin} ➔ CDGI Main Gate ({r.busNumber} • Driver: {r.driverName})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Primary Boarding Stop (Morning Pickup)</label>
                  <select 
                    value={selectedStop} 
                    onChange={(e) => setSelectedStop(e.target.value)}
                  >
                    {selectedRouteObj.stops.map(st => (
                      <option key={st.stopNumber} value={st.name}>
                        Stop #{st.stopNumber}: {st.name} ({st.morningPickup})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Arrival Alert Notification Window</label>
                  <select 
                    value={alertWindow} 
                    onChange={(e) => setAlertWindow(e.target.value)}
                  >
                    <option value="2 mins">2 Minutes Before Stop</option>
                    <option value="5 mins">5 Minutes Before Stop</option>
                    <option value="10 mins">10 Minutes Before Stop</option>
                    <option value="15 mins">15 Minutes Before Stop</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Daily Commute Shift</label>
                  <select 
                    value={preferredShift} 
                    onChange={(e) => setPreferredShift(e.target.value)}
                  >
                    <option value="Morning Pickup">Morning Pickup Only (07:25 AM)</option>
                    <option value="Evening Return">Evening Return Only (03:00 PM)</option>
                    <option value="Both Shifts">Both Shifts (Daily Roundtrip)</option>
                  </select>
                </div>
              </div>

              <div className="route-preview-badge-card">
                <Bus size={20} color="#005A50" />
                <div>
                  <strong>Selected Route: {selectedRouteObj.routeName} ({selectedRouteObj.busNumber})</strong>
                  <p>{selectedRouteObj.origin} ➔ CDGI Campus • Total {selectedRouteObj.stops.length} Stops • Driver: {selectedRouteObj.driverName} ({selectedRouteObj.driverPhone})</p>
                </div>
              </div>

              <button type="submit" className="btn-save-settings">
                <Save size={16} />
                <span>Save Route Preferences</span>
              </button>
            </form>
          )}

          {/* TAB 3: Alerts & Safety Notifications */}
          {activeSubtab === 'notifications' && (
            <form onSubmit={handleSaveSettings} className="settings-form-section">
              <h3 className="section-title">Safety & Broadcast Alert Notifications</h3>
              <p className="section-subtitle">Customize how and when you receive real-time bus tracking alerts.</p>

              <div className="toggle-settings-list">
                <label className="toggle-item-row">
                  <div className="toggle-info">
                    <strong>Real-time Push Notifications</strong>
                    <span>Receive instant alerts in your browser when your bus is approaching.</span>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={pushEnabled} 
                    onChange={(e) => setPushEnabled(e.target.checked)}
                    className="ios-switch"
                  />
                </label>

                <label className="toggle-item-row">
                  <div className="toggle-info">
                    <strong>SMS Arrival Notifications</strong>
                    <span>Send SMS message to mobile when the bus departs the previous stop.</span>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={smsEnabled} 
                    onChange={(e) => setSmsEnabled(e.target.checked)}
                    className="ios-switch"
                  />
                </label>

                <label className="toggle-item-row">
                  <div className="toggle-info">
                    <strong>Parent / Guardian Automated Arrival Ping</strong>
                    <span>Automatically notifies parent mobile when student safely boards or reaches campus.</span>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={parentAlerts} 
                    onChange={(e) => setParentAlerts(e.target.checked)}
                    className="ios-switch"
                  />
                </label>

                {parentAlerts && (
                  <div className="form-group" style={{ marginLeft: '12px', marginTop: '4px' }}>
                    <label>Guardian Mobile Number</label>
                    <input 
                      type="tel" 
                      value={parentPhone} 
                      onChange={(e) => setParentPhone(e.target.value)} 
                      placeholder="+91 98260 00000"
                    />
                  </div>
                )}

                <label className="toggle-item-row">
                  <div className="toggle-info">
                    <strong>Traffic Congestion & Delay Advisories</strong>
                    <span>Receive alerts if heavy traffic is reported on Khandwa Road / AB Road.</span>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={trafficAlerts} 
                    onChange={(e) => setTrafficAlerts(e.target.checked)}
                    className="ios-switch"
                  />
                </label>
              </div>

              <button type="submit" className="btn-save-settings">
                <Save size={16} />
                <span>Save Notification Settings</span>
              </button>
            </form>
          )}

          {/* TAB 4: Digital Transit Pass (Student) */}
          {activeSubtab === 'pass' && (
            <div className="settings-form-section">
              <h3 className="section-title">Official CDGI Digital Transit Pass</h3>
              <p className="section-subtitle">Show this pass to the bus pilot or campus gate security for entry.</p>

              {/* Digital Pass Card */}
              <div className="digital-transit-pass-card">
                <div className="pass-card-top-ribbon">
                  <CdgiEmblem size={32} />
                  <div>
                    <strong>CHAMELI DEVI GROUP OF INSTITUTIONS</strong>
                    <small>Official Campus Transit Pass • 2026-2027</small>
                  </div>
                  <span className="pass-status-pill">● ACTIVE VERIFIED</span>
                </div>

                <div className="pass-card-body">
                  <div className="pass-photo-col">
                    <img src={avatarUrl} alt={name} className="pass-student-photo" />
                    <span className="pass-role-badge">STUDENT</span>
                  </div>

                  <div className="pass-meta-col">
                    <h4 className="pass-student-name">{name}</h4>
                    <p className="pass-id-line">ID: <strong>CDGI2023-AI-104</strong></p>
                    <p className="pass-branch-line">B.Tech Artificial Intelligence & Data Science</p>
                    
                    <div className="pass-grid-chips">
                      <div className="pass-chip">
                        <span>Assigned Route:</span>
                        <strong>{selectedRouteObj.routeName} ({selectedRouteObj.busNumber})</strong>
                      </div>
                      <div className="pass-chip">
                        <span>Boarding Stop:</span>
                        <strong>{selectedStop}</strong>
                      </div>
                      <div className="pass-chip">
                        <span>Shift Timing:</span>
                        <strong>07:25 AM Pickup | 03:00 PM Drop</strong>
                      </div>
                    </div>
                  </div>

                  <div className="pass-qr-col">
                    <div className="qr-box-mock">
                      <QrCode size={70} color="#005A50" />
                      <small>Scan for Gate Access</small>
                    </div>
                  </div>
                </div>

                <div className="pass-card-footer">
                  <span>Issued by: CDGI Transport Control Office • Khandwa Road, Indore</span>
                  <span>Emergency SOS: +91 731 4243600</span>
                </div>
              </div>

              <div className="pass-download-actions">
                <button type="button" className="btn-download-pass" onClick={handleDownloadPass}>
                  <FileDown size={16} />
                  <span>Download Digital Bus Pass (PDF)</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 5: Fleet & GPS System (Admin/Driver) */}
          {activeSubtab === 'fleet' && (
            <form onSubmit={handleSaveSettings} className="settings-form-section">
              <h3 className="section-title">Fleet GPS & Telemetry Configuration</h3>
              <p className="section-subtitle">Real-time transponder refresh rates and safety geofence thresholds.</p>

              <div className="settings-form-grid">
                <div className="form-group">
                  <label>GPS Update Interval</label>
                  <select value={gpsInterval} onChange={(e) => setGpsInterval(e.target.value)}>
                    <option value="1 second">1 Second (High Precision)</option>
                    <option value="3 seconds">3 Seconds (Standard Recommended)</option>
                    <option value="10 seconds">10 Seconds (Battery Saver)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Geofence Alert Boundary</label>
                  <select value={geofenceRadius} onChange={(e) => setGeofenceRadius(e.target.value)}>
                    <option value="50 meters">50 Meters from CDGI Main Gate</option>
                    <option value="100 meters">100 Meters from Toll Naka</option>
                    <option value="250 meters">250 Meters Campus Buffer</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Campus Speed Governor Alert</label>
                  <select value={speedLimit} onChange={(e) => setSpeedLimit(e.target.value)}>
                    <option value="30 km/h">30 km/h (Strict Inside Academic Area)</option>
                    <option value="40 km/h">40 km/h (Campus Ring Road Standard)</option>
                    <option value="50 km/h">50 km/h (Highway Transit Corridor)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Emergency Dispatch Hotline</label>
                  <input 
                    type="tel" 
                    value={emergencyHotline} 
                    onChange={(e) => setEmergencyHotline(e.target.value)} 
                  />
                </div>
              </div>

              <button type="submit" className="btn-save-settings">
                <Save size={16} />
                <span>Save Fleet Configurations</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default UnifiedSettings;
