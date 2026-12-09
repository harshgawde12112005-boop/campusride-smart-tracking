import React, { useState, useMemo, useEffect } from 'react';
import {
  LayoutDashboard,
  MapPin,
  Route as RouteIcon,
  Bus,
  Users,
  Bell,
  Clock,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  ChevronDown,
  Navigation,
  Search,
  Fuel,
  Wrench,
  Gauge,
  Phone,
  Radio,
  Send,
  LogOut,
  GraduationCap,
  ArrowRight
} from 'lucide-react';
import { CampusRideLogo } from '../common/BrandLogos';
import LiveLeafletMap from '../common/LiveLeafletMap';
import UnifiedSettings from '../common/UnifiedSettings';
import { CDGI_ROUTES, CDGI_BUSES, CDGI_TRANSIT_STATS } from '../../data/transitDatabase';
import './DriverDashboard.css';

const driverAvatarUrl = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80";

export function DriverDashboard({ user, currentTab = null, onTabChange = null, onLogout, onUpdateUser, onSwitchToStudent, onSwitchToAdmin }) {
  const [internalTab, setInternalTab] = useState('dashboard');
  const activeTab = currentTab || internalTab;
  const selectTab = (tab) => {
    if (onTabChange) {
      onTabChange(tab);
    } else {
      setInternalTab(tab);
    }
    setProfileOpen(false);
  };
  const [selectedRouteId, setSelectedRouteId] = useState(1);
  const [currentStopIndex, setCurrentStopIndex] = useState(3); // Aerodrum Thana
  const [tripStatus, setTripStatus] = useState('In Progress'); // 'Scheduled' | 'In Progress' | 'Completed'
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [profileOpen, setProfileOpen] = useState(false);
  const [delayModalOpen, setDelayModalOpen] = useState(false);
  const [delayMinutes, setDelayMinutes] = useState('5');
  const [delayReason, setDelayReason] = useState('Traffic Congestion');
  const [sosActive, setSosActive] = useState(false);
  const [activeTripId, setActiveTripId] = useState(1);
  const [inspection, setInspection] = useState({
    fuelLevel: 86,
    tirePressure: 34,
    engineStatus: 'PASSED',
    firstAidOk: true,
    fireExtinguisherOk: true,
    gpsOk: true,
    emergencyExitOk: true
  });
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      title: 'Route 1 Morning Transit Operational',
      detail: 'All 10 stops active. Follow standard pickup schedule.',
      borderColor: '#005A50',
      bgColor: '#f8fafc'
    },
    {
      id: 2,
      title: 'Advisory: Khandwa Road Construction',
      detail: 'Expect minor 5-minute delays near Tejaji Nagar intersection.',
      borderColor: '#F26A21',
      bgColor: '#fff7ed'
    }
  ]);

  useEffect(() => {
    let active = true;
    const syncTripAndAlerts = async () => {
      try {
        const [tripsRes, notifRes, inspRes] = await Promise.all([
          fetch('/api/trips/active'),
          fetch('/api/notifications'),
          fetch(`/api/inspections/${encodeURIComponent(busNumber)}`)
        ]);
        if (!active) return;

        if (tripsRes.ok) {
          const tripsJson = await tripsRes.json();
          const matched = (tripsJson?.trips || []).find(
            (t) => Number(t.routeId) === Number(selectedRouteId)
          );
          if (matched) {
            setActiveTripId(matched.tripId);
            setCurrentStopIndex(Math.max(0, (matched.currentStopOrder || 1) - 1));
            setTripStatus(matched.tripStatus || 'In Progress');
          }
        }

        if (inspRes.ok) {
          const inspJson = await inspRes.json();
          if (inspJson?.inspection) {
            setInspection((prev) => ({ ...prev, ...inspJson.inspection }));
          }
        }

        if (notifRes.ok) {
          const notifJson = await notifRes.json();
          const driverAlerts = (notifJson?.notifications || [])
            .filter((n) => n.target !== 'Broadcast to all Students')
            .map((n) => ({
              id: n.id,
              title: n.title,
              detail: n.desc || n.detail,
              borderColor: n.kind === 'alert' ? '#F26A21' : '#005A50',
              bgColor: n.kind === 'alert' ? '#fff7ed' : '#f8fafc'
            }));
          if (driverAlerts.length > 0) {
            setAlerts(driverAlerts);
          }
        }
      } catch {
        return;
      }
    };

    syncTripAndAlerts();
    return () => {
      active = false;
    };
  }, [selectedRouteId]);

  // Active route from official database
  const activeRoute = useMemo(() => {
    return CDGI_ROUTES.find(r => r.id === Number(selectedRouteId)) || CDGI_ROUTES[0];
  }, [selectedRouteId]);

  const driverName = user?.name || activeRoute.driverName || "MR. SUMIT";
  const busNumber = user?.busNumber || activeRoute.busNumber || "Bus #1";
  const driverPhone = user?.phone || activeRoute.driverPhone || "+91 9826014120";

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3200);
  };

  const handleNextStop = async () => {
    fetch(`/api/trips/${activeTripId}/advance`, { method: 'PATCH' }).catch(() => null);
    if (currentStopIndex < activeRoute.stops.length - 1) {
      const nextIdx = currentStopIndex + 1;
      setCurrentStopIndex(nextIdx);
      const nextStop = activeRoute.stops[nextIdx];
      showToast(`Arrived at ${nextStop.name} (Stop #${nextStop.stopNumber})`);
    } else {
      setTripStatus('Completed');
      showToast('Trip Completed! Reached CDGI Central Campus.');
    }
  };

  const filteredStops = useMemo(() => {
    const stops = activeRoute.stops || [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return stops;
    return stops.filter(
      (st) =>
        String(st.name || '').toLowerCase().includes(q) ||
        String(st.morningPickup || '').toLowerCase().includes(q) ||
        String(st.eveningDropoff || '').toLowerCase().includes(q) ||
        String(st.stopNumber || '').includes(q)
    );
  }, [activeRoute, searchQuery]);

  const handleSendDelay = (e) => {
    e.preventDefault();
    setDelayModalOpen(false);
    fetch(`/api/trips/${activeTripId}/delay`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        minutes: delayMinutes,
        reason: delayReason,
        routeName: activeRoute.routeName
      })
    }).catch(() => null);
    setAlerts((prev) => [
      {
        id: Date.now(),
        title: `${activeRoute.routeName}: ${delayMinutes} mins Delay Broadcasted`,
        detail: `Reason: ${delayReason} • Sent to all route passengers`,
        borderColor: '#F26A21',
        bgColor: '#fff7ed'
      },
      ...prev
    ]);
    showToast(`Broadcasted ${delayMinutes} mins delay alert to all passengers.`);
  };

  const handleRestartTrip = () => {
    fetch(`/api/trips/${activeTripId}/reset`, { method: 'POST' }).catch(() => null);
    setCurrentStopIndex(0);
    setTripStatus('In Progress');
    showToast(`Trip restarted for ${activeRoute.routeName}`);
  };

  const handleReportCongestion = () => {
    fetch('/api/notifications', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: `${activeRoute.routeName}: Road Congestion Reported`,
        detail: `${busNumber} reported heavy corridor traffic • Just now`,
        target: 'General Campus Alert',
        kind: 'alert'
      })
    }).catch(() => null);
    showToast('Traffic alert logged and sent to CDGI dispatch.');
  };

  const handleSaveInspection = () => {
    fetch('/api/inspections', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        busNumber,
        driverName,
        ...inspection
      })
    }).catch(() => null);
    showToast(`Vehicle inspection saved for ${busNumber}`);
  };

  const handleTriggerSos = () => {
    setSosActive(true);
    fetch(`/api/trips/${activeTripId}/sos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        busNumber,
        routeName: activeRoute.routeName
      })
    }).catch(() => null);
    setAlerts((prev) => [
      {
        id: Date.now(),
        title: `EMERGENCY SOS SENT (${busNumber})`,
        detail: 'Campus Security & Transport Desk (+91 731 4243600) alerted with live GPS.',
        borderColor: '#dc2626',
        bgColor: '#fef2f2'
      },
      ...prev
    ]);
    showToast('EMERGENCY SOS SENT to CDGI Transport Desk (+91 731 4243600)');
  };

  const boardedCount = 3;
  const currentStop = activeRoute.stops[currentStopIndex] || activeRoute.stops[0];
  const nextUpcomingStop = activeRoute.stops[currentStopIndex + 1];

  return (
    <div className="driver-portal-app">
      {/* 1. LEFT SIDEBAR (Matching Student & Admin Style) */}
      <aside className="driver-sidebar">
        <div className="driver-brand-wrapper">
          <CampusRideLogo size="normal" showSubtitle={true} />
        </div>

        <nav className="driver-nav-list">
          {[
            { id: 'dashboard', label: 'Trip Dashboard', icon: LayoutDashboard },
            { id: 'stops', label: 'Route & Stops', icon: RouteIcon },
            { id: 'inspection', label: 'Bus Health & Fuel', icon: Gauge },
            { id: 'alerts', label: 'Dispatch Alerts', icon: Bell, badge: alerts.length },
            { id: 'settings', label: 'Driver Profile', icon: ShieldCheck }
          ].map(({ id, label, icon: Icon, badge }) => (
            <button
              key={id}
              type="button"
              className={`driver-nav-item ${activeTab === id ? 'active' : ''}`}
              onClick={() => selectTab(id)}
            >
              <Icon size={18} />
              <span>{label}</span>
              {badge && <span className="nav-badge-pill">{badge}</span>}
            </button>
          ))}
        </nav>

      </aside>

      {/* 2. MAIN WORKSPACE */}
      <div className="driver-main-area">
        {/* Topbar */}
        <header className="driver-topbar">
          <div className="driver-search-box">
            <Search size={17} className="search-icon" />
            <input
              type="text"
              placeholder="Search assigned stops, students, timings..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="topbar-right-actions">
            {/* Quick Route Selector */}
            <div className="route-select-wrapper">
              <span className="route-select-label">Active Route:</span>
              <select 
                value={selectedRouteId} 
                onChange={(e) => {
                  setSelectedRouteId(Number(e.target.value));
                  setCurrentStopIndex(0);
                  showToast(`Switched to Route ${e.target.value}`);
                }}
                className="route-dropdown-select"
              >
                {CDGI_ROUTES.slice(0, 15).map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.routeName} ({r.origin} ➔ CDGI) • {r.busNumber}
                  </option>
                ))}
              </select>
            </div>

            {/* Role Switchers */}
            {onSwitchToStudent && (
              <button 
                type="button" 
                className="role-pill-btn" 
                onClick={onSwitchToStudent}
                title="Switch to Student Dashboard View"
              >
                <GraduationCap size={15} />
                <span>Student View</span>
              </button>
            )}

            {onSwitchToAdmin && (
              <button 
                type="button" 
                className="role-pill-btn" 
                onClick={onSwitchToAdmin}
                title="Switch to Admin Dashboard View"
              >
                <ShieldCheck size={15} />
                <span>Admin View</span>
              </button>
            )}

            {/* Notification Bell */}
            <button 
              type="button" 
              className="topbar-bell-btn"
              onClick={() => selectTab('alerts')}
              title="Notifications"
            >
              <Bell size={20} />
              <span className="bell-badge-count">{alerts.length}</span>
            </button>

            {/* Driver Profile Dropdown */}
            <div className="driver-profile-widget" onClick={() => setProfileOpen(!profileOpen)}>
              <img src={driverAvatarUrl} alt={driverName} className="driver-avatar-img" />
              <div className="driver-profile-details">
                <span className="driver-profile-name">{driverName}</span>
                <span className="driver-profile-role">{busNumber} Pilot</span>
              </div>
              <ChevronDown size={14} className="profile-chevron" />

              {profileOpen && (
                <div className="profile-dropdown-menu" onClick={(e) => e.stopPropagation()}>
                  <div className="profile-dropdown-info">
                    <strong>{driverName}</strong>
                    <span>{busNumber} • {activeRoute.routeName}</span>
                    <small>CDGI Commercial Pilot • ID: DRV-042</small>
                  </div>
                  <hr />
                  <button type="button" onClick={() => selectTab('settings')}>
                    <ShieldCheck size={15} /> Driver Credentials
                  </button>
                  <button type="button" className="menu-logout-btn" onClick={onLogout}>
                    <LogOut size={15} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Driver Body */}
        <main className="driver-dashboard-body">
          {toastMessage && (
            <div className="driver-toast-banner">
              <CheckCircle2 size={16} />
              <span>{toastMessage}</span>
            </div>
          )}

          {sosActive && (
            <div className="driver-sos-banner">
              <AlertTriangle size={18} />
              <div>
                <strong>SOS EMERGENCY MODE ACTIVATED</strong>
                <p>Campus Security & Transport Head alerted with live GPS coordinates.</p>
              </div>
              <button type="button" onClick={() => setSosActive(false)} className="sos-dismiss-btn">
                Clear SOS
              </button>
            </div>
          )}

          {activeTab === 'dashboard' && (
            <>
              {/* Trip Greeting Banner (Matching Student & Admin Style) */}
              <section className="driver-greeting-banner">
                <div className="greeting-left">
                  <div className="driver-avatar-ring">
                    <img src={driverAvatarUrl} alt={driverName} />
                  </div>
                  <div className="greeting-text">
                    <h2>Good Morning, {driverName.split(' ')[1] || driverName} 👋</h2>
                    <p>Current Assignment: <strong>{activeRoute.routeName} ({activeRoute.origin} ➔ CDGI Main Gate)</strong></p>
                    <div className="greeting-tags">
                      <span>{busNumber}</span>
                      <span className="tag-separator">|</span>
                      <span>Morning Pickup Shift</span>
                      <span className="tag-separator">|</span>
                      <span className="status-live-tag">● Live Tracking ON</span>
                    </div>
                  </div>
                </div>

                <div className="greeting-right-controls">
                  <div className="trip-hud-box">
                    <span className="hud-label">Trip Status</span>
                    <strong className={`hud-status-badge ${tripStatus === 'In Progress' ? 'status-green' : 'status-blue'}`}>
                      {tripStatus}
                    </strong>
                    <div className="hud-actions-row">
                      <button 
                        type="button" 
                        className="btn-next-stop"
                        onClick={tripStatus === 'Completed' ? handleRestartTrip : handleNextStop}
                      >
                        <CheckCircle2 size={16} />
                        <span>{tripStatus === 'Completed' ? 'Restart Trip' : 'Mark Next Stop'}</span>
                      </button>
                      <button 
                        type="button" 
                        className="btn-report-delay"
                        onClick={() => setDelayModalOpen(true)}
                      >
                        <Clock size={15} />
                        <span>Report Delay</span>
                      </button>
                    </div>
                  </div>
                </div>
              </section>

              {/* 4 Driver KPI Cards */}
              <section className="driver-kpi-row">
                <div className="driver-kpi-card card-mint">
                  <div className="kpi-card-top">
                    <div className="kpi-icon-wrapper mint-bg">
                      <Bus size={22} color="#005A50" />
                    </div>
                    <span className="kpi-label">Assigned Vehicle</span>
                  </div>
                  <h3 className="kpi-main-title">{busNumber}</h3>
                  <p className="kpi-subtext">Tata Starbus • 42 Seater</p>
                  <div className="kpi-footer-row">
                    <span className="tag-green">Fuel: 86%</span>
                    <span className="sep">•</span>
                    <span>Tire: 34 PSI</span>
                  </div>
                </div>

                <div className="driver-kpi-card card-sky">
                  <div className="kpi-card-top">
                    <div className="kpi-icon-wrapper sky-bg">
                      <RouteIcon size={22} color="#0284c7" />
                    </div>
                    <span className="kpi-label">Active Route</span>
                  </div>
                  <h3 className="kpi-main-title">{activeRoute.routeName}</h3>
                  <p className="kpi-subtext">{activeRoute.totalStops} Total Stops</p>
                  <div className="kpi-footer-row">
                    <span>{currentStopIndex + 1} of {activeRoute.stops.length} stops passed</span>
                  </div>
                </div>

                <div className="driver-kpi-card card-purple">
                  <div className="kpi-card-top">
                    <div className="kpi-icon-wrapper purple-bg">
                      <Users size={22} color="#7c3aed" />
                    </div>
                    <span className="kpi-label">Passenger Count</span>
                  </div>
                  <h3 className="kpi-main-title">{boardedCount} / 42</h3>
                  <p className="kpi-subtext">Students boarded on this route</p>
                  <div className="kpi-footer-row">
                    <span className="tag-purple">{42 - boardedCount} Seats Available</span>
                  </div>
                </div>

                <div className="driver-kpi-card card-peach">
                  <div className="kpi-card-top">
                    <div className="kpi-icon-wrapper peach-bg">
                      <Gauge size={22} color="#ea580c" />
                    </div>
                    <span className="kpi-label">Punctuality Score</span>
                  </div>
                  <h3 className="kpi-main-title">98.4%</h3>
                  <p className="kpi-subtext">On-time transit performance</p>
                  <div className="kpi-footer-row">
                    <span className="tag-green">On Schedule (ETA 8:45 AM)</span>
                  </div>
                </div>
              </section>

              {/* Middle Section: Route Progress Map (65%) + Stop Checklist (35%) */}
              <div className="driver-middle-grid">
                {/* Left (65%): Live Route Navigation Map & Active Stop HUD */}
                <div className="middle-left-panel">
                  <div className="panel-white-card">
                    <div className="panel-header-row">
                      <div className="panel-header-title">
                        <div className="panel-title-icon-box">
                          <Navigation size={18} color="#ffffff" />
                        </div>
                        <div>
                          <h4>Live Route Navigation</h4>
                          <p>{activeRoute.origin} ➔ CDGI Main Gate ({activeRoute.routeName})</p>
                        </div>
                      </div>
                      <div className="speed-pill">
                        <Gauge size={15} color="#005A50" />
                        <strong>38 km/h</strong>
                        <small>(Speed Limit: 50)</small>
                      </div>
                    </div>

                    {/* Live Interactive Leaflet OpenStreetMap */}
                    <LiveLeafletMap routeId={selectedRouteId} height="360px" />

                    {/* HUD Current & Next Stop Bar */}
                    <div className="driver-hud-banner">
                      <div className="hud-stop-col">
                        <span className="hud-col-label">Current Stop (# {currentStop.stopNumber})</span>
                        <strong className="hud-col-title">{currentStop.name}</strong>
                        <span className="hud-col-time">Scheduled Pickup: {currentStop.morningPickup}</span>
                      </div>

                      <div className="hud-arrow-sep">
                        <ArrowRight size={20} color="#005A50" />
                      </div>

                      <div className="hud-stop-col">
                        <span className="hud-col-label">Next Stop</span>
                        <strong className="hud-col-title">{nextUpcomingStop ? nextUpcomingStop.name : 'CDGI Central Gate'}</strong>
                        <span className="hud-col-time">Est. Arrival: {nextUpcomingStop ? nextUpcomingStop.morningPickup : '08:45 AM'}</span>
                      </div>

                      <button type="button" className="btn-confirm-stop" onClick={handleNextStop}>
                        <CheckCircle2 size={16} />
                        <span>Arrived & Advance</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right (35%): Stop-by-Stop Progress Timeline */}
                <div className="middle-right-panel">
                  <div className="panel-white-card stops-checklist-card">
                    <div className="panel-header-row">
                      <div className="panel-simple-title">
                        <Clock size={16} color="#005A50" />
                        <h4>Route Stop Timetable</h4>
                      </div>
                      <span className="stop-count-pill">{activeRoute.stops.length} Stops</span>
                    </div>

                    <div className="driver-stops-scroll-list">
                      {filteredStops.map((st, i) => {
                        const actualIndex = (activeRoute.stops || []).findIndex((x) => x.stopNumber === st.stopNumber);
                        const idx = actualIndex >= 0 ? actualIndex : i;
                        const isPassed = idx < currentStopIndex;
                        const isCurrent = idx === currentStopIndex;

                        return (
                          <div 
                            key={st.stopNumber} 
                            className={`driver-stop-entry ${isPassed ? 'passed' : isCurrent ? 'current' : 'upcoming'}`}
                          >
                            <div className="stop-marker-column">
                              <div className="stop-marker-dot">
                                {isPassed ? '✓' : st.stopNumber}
                              </div>
                              {i < filteredStops.length - 1 && <div className="stop-timeline-line" />}
                            </div>

                            <div className="stop-info-body">
                              <div className="stop-info-top">
                                <strong>{st.name}</strong>
                                <span className="stop-pickup-badge">{st.morningPickup}</span>
                              </div>
                              <div className="stop-info-sub">
                                <small>Evening Drop: {st.eveningDropoff}</small>
                                {isCurrent && <span className="badge-current-now">Active Stop</span>}
                                {isPassed && <span className="badge-passed">Completed</span>}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Driver Quick Actions & SOS */}
              <div className="driver-bottom-grid">
                <div className="panel-white-card driver-actions-card">
                  <div className="panel-header-row">
                    <div className="panel-simple-title">
                      <ShieldCheck size={16} color="#005A50" />
                      <h4>Pilot Quick Actions & Safety</h4>
                    </div>
                  </div>

                  <div className="driver-action-buttons-list">
                    <button 
                      type="button" 
                      className="driver-action-tile tile-amber"
                      onClick={() => setDelayModalOpen(true)}
                    >
                      <Clock size={20} />
                      <div>
                        <strong>Broadcast Delay to Students</strong>
                        <small>Send SMS & In-App alert (e.g. 5-10 min delay)</small>
                      </div>
                    </button>

                    <button 
                      type="button" 
                      className="driver-action-tile tile-blue"
                      onClick={handleReportCongestion}
                    >
                      <Radio size={20} />
                      <div>
                        <strong>Report Road Congestion</strong>
                        <small>Notifies dispatch & suggests bypass routes</small>
                      </div>
                    </button>

                    <button 
                      type="button" 
                      className="driver-action-tile tile-red"
                      onClick={handleTriggerSos}
                    >
                      <AlertTriangle size={20} />
                      <div>
                        <strong>Emergency SOS Breakdown</strong>
                        <small>Direct priority call to CDGI Security (+91 731 4243600)</small>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Subpage: Stops & Timetable */}
          {activeTab === 'stops' && (
            <div className="driver-subpage-panel">
              <div className="subpage-header">
                <div>
                  <h2>🔀 Route Timetable: {activeRoute.routeName}</h2>
                  <p style={{ color: '#64748b', fontSize: '13px', margin: '4px 0 0' }}>
                    Origin: {activeRoute.origin} ➔ Destination: CDGI Main Gate ({activeRoute.totalStops} Stops)
                  </p>
                </div>
              </div>

              <div className="panel-white-card">
                <table className="driver-roster-table">
                  <thead>
                    <tr>
                      <th>Stop #</th>
                      <th>Landmark / Stop Name</th>
                      <th>Morning Pickup Time</th>
                      <th>Evening Dropoff Time</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStops.map((st, i) => {
                      const actualIndex = (activeRoute.stops || []).findIndex((x) => x.stopNumber === st.stopNumber);
                      const idx = actualIndex >= 0 ? actualIndex : i;
                      return (
                      <tr key={st.stopNumber}>
                        <td><strong>#{st.stopNumber}</strong></td>
                        <td><strong>{st.name}</strong></td>
                        <td style={{ color: '#005A50', fontWeight: 700 }}>{st.morningPickup}</td>
                        <td style={{ color: '#F26A21', fontWeight: 700 }}>{st.eveningDropoff}</td>
                        <td>
                          {idx < currentStopIndex ? (
                            <span className="status-pill pill-green">Passed</span>
                          ) : idx === currentStopIndex ? (
                            <span className="status-pill pill-orange">Active Stop</span>
                          ) : (
                            <span className="status-pill" style={{ background: '#f1f5f9', color: '#64748b' }}>Scheduled</span>
                          )}
                        </td>
                      </tr>
                    );})}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Subpage: Bus Inspection */}
          {activeTab === 'inspection' && (
            <div className="driver-subpage-panel">
              <div className="subpage-header">
                <div>
                  <h2>🔧 Pre-Trip Vehicle Inspection Checklist</h2>
                  <p style={{ color: '#64748b', fontSize: '13px', margin: '4px 0 0' }}>
                    Daily Safety Audit for {busNumber} (Tata Starbus 42-Seater)
                  </p>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginBottom: '20px' }}>
                <div className="panel-white-card" style={{ padding: '16px' }}>
                  <Fuel size={24} color="#005A50" />
                  <h4 style={{ margin: '8px 0 4px', fontSize: '14px' }}>Diesel Fuel Tank</h4>
                  <p style={{ fontSize: '24px', fontWeight: 800, color: '#005A50', margin: '0 0 8px' }}>{inspection.fuelLevel}%</p>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={inspection.fuelLevel}
                    onChange={(e) => setInspection((prev) => ({ ...prev, fuelLevel: Number(e.target.value) }))}
                    style={{ width: '100%' }}
                  />
                </div>

                <div className="panel-white-card" style={{ padding: '16px' }}>
                  <Gauge size={24} color="#0284c7" />
                  <h4 style={{ margin: '8px 0 4px', fontSize: '14px' }}>Tire Pressure</h4>
                  <p style={{ fontSize: '24px', fontWeight: 800, color: '#0284c7', margin: '0 0 8px' }}>{inspection.tirePressure} PSI</p>
                  <input
                    type="range"
                    min="26"
                    max="42"
                    value={inspection.tirePressure}
                    onChange={(e) => setInspection((prev) => ({ ...prev, tirePressure: Number(e.target.value) }))}
                    style={{ width: '100%' }}
                  />
                </div>

                <div className="panel-white-card" style={{ padding: '16px' }}>
                  <Wrench size={24} color="#F26A21" />
                  <h4 style={{ margin: '8px 0 4px', fontSize: '14px' }}>Engine & Brakes</h4>
                  <p style={{ fontSize: '24px', fontWeight: 800, color: inspection.engineStatus === 'PASSED' ? '#059669' : '#ea580c', margin: '0 0 8px' }}>{inspection.engineStatus}</p>
                  <select
                    value={inspection.engineStatus}
                    onChange={(e) => setInspection((prev) => ({ ...prev, engineStatus: e.target.value }))}
                    style={{ padding: '6px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '12.5px' }}
                  >
                    <option value="PASSED">PASSED</option>
                    <option value="SERVICE">SERVICE REQUIRED</option>
                  </select>
                </div>
              </div>

              <div className="panel-white-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                  <h4 style={{ margin: 0 }}>Safety Verification Items</h4>
                  <button type="button" className="btn-next-stop" onClick={handleSaveInspection}>
                    <CheckCircle2 size={15} />
                    <span>Save Inspection</span>
                  </button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <input
                      type="checkbox"
                      checked={Boolean(inspection.firstAidOk)}
                      onChange={(e) => setInspection((prev) => ({ ...prev, firstAidOk: e.target.checked }))}
                    />
                    First Aid Kit & Emergency Medical Kit Verified
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <input
                      type="checkbox"
                      checked={Boolean(inspection.fireExtinguisherOk)}
                      onChange={(e) => setInspection((prev) => ({ ...prev, fireExtinguisherOk: e.target.checked }))}
                    />
                    Fire Extinguisher (CO2 2kg) Inspected & Charged
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <input
                      type="checkbox"
                      checked={Boolean(inspection.gpsOk)}
                      onChange={(e) => setInspection((prev) => ({ ...prev, gpsOk: e.target.checked }))}
                    />
                    GPS Tracking Transponder Connected to CDGI Server
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <input
                      type="checkbox"
                      checked={Boolean(inspection.emergencyExitOk)}
                      onChange={(e) => setInspection((prev) => ({ ...prev, emergencyExitOk: e.target.checked }))}
                    />
                    Emergency Exit Doors Unlocked & Tested
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Subpage: Dispatch Alerts */}
          {activeTab === 'alerts' && (
            <div className="driver-subpage-panel">
              <div className="subpage-header">
                <h2>🔔 Dispatch & Traffic Announcements</h2>
              </div>
              <div className="panel-white-card">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {alerts.map((alert) => (
                    <div
                      key={alert.id}
                      style={{
                        padding: '14px',
                        borderLeft: `4px solid ${alert.borderColor}`,
                        background: alert.bgColor,
                        borderRadius: '4px'
                      }}
                    >
                      <strong>{alert.title}</strong>
                      <p style={{ margin: '4px 0 0', fontSize: '13px', color: '#64748b' }}>{alert.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Subpage: Settings / Profile */}
          {activeTab === 'settings' && (
            <UnifiedSettings
              user={user}
              onLogout={onLogout}
              onUpdateUser={onUpdateUser}
              onBack={() => selectTab('dashboard')}
            />
          )}
        </main>
      </div>

      {/* Delay Broadcast Modal */}
      {delayModalOpen && (
        <div className="driver-modal-backdrop" onClick={() => setDelayModalOpen(false)}>
          <div className="driver-modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>Broadcast Delay Alert</h3>
            <p style={{ color: '#64748b', fontSize: '13px', margin: '4px 0 16px' }}>
              Send instant notification to all waiting students on {activeRoute.routeName}
            </p>
            <form onSubmit={handleSendDelay}>
              <div className="modal-input-field">
                <label>Estimated Delay (Minutes)</label>
                <select value={delayMinutes} onChange={(e) => setDelayMinutes(e.target.value)}>
                  <option value="5">5 Minutes</option>
                  <option value="10">10 Minutes</option>
                  <option value="15">15 Minutes</option>
                  <option value="20">20+ Minutes</option>
                </select>
              </div>
              <div className="modal-input-field">
                <label>Reason for Delay</label>
                <select value={delayReason} onChange={(e) => setDelayReason(e.target.value)}>
                  <option value="Traffic Congestion">Heavy Traffic on Khandwa Road</option>
                  <option value="Weather / Rain">Rain / Low Visibility</option>
                  <option value="Minor Maintenance">Tire Check / Fuel Stop</option>
                  <option value="Road Diverted">Police Route Diversion</option>
                </select>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={() => setDelayModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn-submit">Broadcast Delay</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export const Dashboard = DriverDashboard;
export default DriverDashboard;
