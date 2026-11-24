import React, { useState, useMemo } from 'react';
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
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { CampusRideLogo } from '../common/BrandLogos';
import LiveLeafletMap from '../common/LiveLeafletMap';
import UnifiedSettings from '../common/UnifiedSettings';
import { CDGI_ROUTES, CDGI_BUSES, CDGI_TRANSIT_STATS } from '../../data/transitDatabase';
import './DriverDashboard.css';

const driverAvatarUrl = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80";

const initialStudentsManifest = [
  { id: 101, name: 'Harsh Gawde', studentId: 'CDGI2023-AI-104', stop: 'GANDHI NAGAR', branch: 'AI & DS (3rd Year)', status: 'Boarded', time: '07:46 AM' },
  { id: 102, name: 'Riya Sharma', studentId: 'CDGI2023-CS-042', stop: 'KALANI NAGAR (MAIN ROAD)', branch: 'CSE (2nd Year)', status: 'Boarded', time: '07:53 AM' },
  { id: 103, name: 'Aarav Patel', studentId: 'CDGI2023-IT-089', stop: 'SHIKSHAK NAGAR', branch: 'IT (3rd Year)', status: 'Boarded', time: '07:55 AM' },
  { id: 104, name: 'Ananya Jain', studentId: 'CDGI2024-EC-015', stop: 'AERODRUM THANA (CITY BUS STOP)', branch: 'ECE (1st Year)', status: 'Waiting', time: '-' },
  { id: 105, name: 'Vikram Singh', studentId: 'CDGI2022-ME-112', stop: 'RAMCHANDRA NAGAR', branch: 'ME (4th Year)', status: 'Waiting', time: '-' },
  { id: 106, name: 'Pooja Verma', studentId: 'CDGI2023-CS-154', stop: 'HOSPITAL', branch: 'CSE (2nd Year)', status: 'Waiting', time: '-' }
];

export function DriverDashboard({ user, onLogout, onSwitchToStudent, onSwitchToAdmin }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedRouteId, setSelectedRouteId] = useState(1);
  const [currentStopIndex, setCurrentStopIndex] = useState(3); // Aerodrum Thana
  const [tripStatus, setTripStatus] = useState('In Progress'); // 'Scheduled' | 'In Progress' | 'Completed'
  const [studentsList, setStudentsList] = useState(initialStudentsManifest);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [profileOpen, setProfileOpen] = useState(false);
  const [delayModalOpen, setDelayModalOpen] = useState(false);
  const [delayMinutes, setDelayMinutes] = useState('5');
  const [delayReason, setDelayReason] = useState('Traffic Congestion');
  const [sosActive, setSosActive] = useState(false);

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

  const handleNextStop = () => {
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

  const toggleStudentBoarding = (studentId) => {
    setStudentsList(prev => prev.map(s => {
      if (s.id === studentId) {
        const nextStatus = s.status === 'Boarded' ? 'Waiting' : 'Boarded';
        return {
          ...s,
          status: nextStatus,
          time: nextStatus === 'Boarded' ? 'Just now' : '-'
        };
      }
      return s;
    }));
  };

  const handleSendDelay = (e) => {
    e.preventDefault();
    setDelayModalOpen(false);
    showToast(`Broadcasted ${delayMinutes} mins delay alert to all passengers.`);
  };

  const handleTriggerSos = () => {
    setSosActive(true);
    showToast('EMERGENCY SOS SENT to CDGI Transport Desk (+91 731 4243600)');
  };

  const boardedCount = studentsList.filter(s => s.status === 'Boarded').length;
  const currentStop = activeRoute.stops[currentStopIndex] || activeRoute.stops[0];
  const nextUpcomingStop = activeRoute.stops[currentStopIndex + 1];

  const filteredStudents = useMemo(() => {
    if (!searchQuery.trim()) return studentsList;
    const q = searchQuery.toLowerCase();
    return studentsList.filter(s => 
      s.name.toLowerCase().includes(q) ||
      s.studentId.toLowerCase().includes(q) ||
      s.stop.toLowerCase().includes(q) ||
      s.branch.toLowerCase().includes(q)
    );
  }, [studentsList, searchQuery]);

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
            { id: 'students', label: 'Passenger Manifest', icon: Users, badge: studentsList.length },
            { id: 'inspection', label: 'Bus Health & Fuel', icon: Gauge },
            { id: 'alerts', label: 'Dispatch Alerts', icon: Bell, badge: 2 },
            { id: 'settings', label: 'Driver Profile', icon: ShieldCheck }
          ].map(({ id, label, icon: Icon, badge }) => (
            <button
              key={id}
              type="button"
              className={`driver-nav-item ${activeTab === id ? 'active' : ''}`}
              onClick={() => setActiveTab(id)}
            >
              <Icon size={18} />
              <span>{label}</span>
              {badge && <span className="nav-badge-pill">{badge}</span>}
            </button>
          ))}
        </nav>

        {/* Sidebar Footer CDGI Sketch Artwork */}
        <div className="driver-sidebar-footer">
          <div className="footer-sketch-container">
            <img 
              src="/assets/cdgi-illustration.png" 
              alt="Chameli Devi Group of Institutions" 
              className="footer-building-sketch"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          </div>
          <strong className="footer-college-title">Chameli Devi Group of Institutions</strong>
          <span className="footer-subtext">Safe Ride • Smart Campus Transit</span>
        </div>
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
              onClick={() => setActiveTab('alerts')}
              title="Notifications"
            >
              <Bell size={20} />
              <span className="bell-badge-count">2</span>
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
                  <button type="button" onClick={() => setActiveTab('settings')}>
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
                        onClick={handleNextStop}
                        disabled={tripStatus === 'Completed'}
                      >
                        <CheckCircle2 size={16} />
                        <span>{tripStatus === 'Completed' ? 'Trip Ended' : 'Mark Next Stop'}</span>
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
                      {activeRoute.stops.map((st, i) => {
                        const isPassed = i < currentStopIndex;
                        const isCurrent = i === currentStopIndex;
                        const isUpcoming = i > currentStopIndex;

                        return (
                          <div 
                            key={st.stopNumber} 
                            className={`driver-stop-entry ${isPassed ? 'passed' : isCurrent ? 'current' : 'upcoming'}`}
                          >
                            <div className="stop-marker-column">
                              <div className="stop-marker-dot">
                                {isPassed ? '✓' : st.stopNumber}
                              </div>
                              {i < activeRoute.stops.length - 1 && <div className="stop-timeline-line" />}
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

              {/* Bottom Section: Passenger Manifest (60%) + Emergency Actions & SOS (40%) */}
              <div className="driver-bottom-grid">
                {/* 1. Passenger Manifest */}
                <div className="panel-white-card passenger-manifest-card">
                  <div className="panel-header-row">
                    <div className="panel-simple-title">
                      <Users size={16} color="#005A50" />
                      <h4>Student Passenger Roster ({filteredStudents.length})</h4>
                    </div>
                    <span className="roster-boarded-count">{boardedCount} Boarded</span>
                  </div>

                  <div className="table-responsive-wrap">
                    <table className="driver-roster-table">
                      <thead>
                        <tr>
                          <th>Student Name</th>
                          <th>College ID</th>
                          <th>Boarding Stop</th>
                          <th>Department</th>
                          <th>Status</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredStudents.map((s) => (
                          <tr key={s.id}>
                            <td><strong>{s.name}</strong></td>
                            <td><code>{s.studentId}</code></td>
                            <td>{s.stop}</td>
                            <td><small>{s.branch}</small></td>
                            <td>
                              <span className={`status-pill ${s.status === 'Boarded' ? 'pill-green' : 'pill-orange'}`}>
                                {s.status}
                              </span>
                            </td>
                            <td>
                              <button 
                                type="button" 
                                className={`btn-toggle-boarding ${s.status === 'Boarded' ? 'btn-unboard' : 'btn-board'}`}
                                onClick={() => toggleStudentBoarding(s.id)}
                              >
                                {s.status === 'Boarded' ? 'Mark Absent' : 'Board Student'}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 2. Driver Quick Actions & SOS */}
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
                      onClick={() => showToast('Traffic alert logged for Khandwa Road corridor.')}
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
                    {activeRoute.stops.map((st, i) => (
                      <tr key={st.stopNumber}>
                        <td><strong>#{st.stopNumber}</strong></td>
                        <td><strong>{st.name}</strong></td>
                        <td style={{ color: '#005A50', fontWeight: 700 }}>{st.morningPickup}</td>
                        <td style={{ color: '#F26A21', fontWeight: 700 }}>{st.eveningDropoff}</td>
                        <td>
                          {i < currentStopIndex ? (
                            <span className="status-pill pill-green">Passed</span>
                          ) : i === currentStopIndex ? (
                            <span className="status-pill pill-orange">Active Stop</span>
                          ) : (
                            <span className="status-pill" style={{ background: '#f1f5f9', color: '#64748b' }}>Scheduled</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Subpage: Students Manifest */}
          {activeTab === 'students' && (
            <div className="driver-subpage-panel">
              <div className="subpage-header">
                <div>
                  <h2>👥 Full Passenger Attendance Roster</h2>
                  <p style={{ color: '#64748b', fontSize: '13px', margin: '4px 0 0' }}>
                    {busNumber} Assigned Transit Pass Holders
                  </p>
                </div>
              </div>

              <div className="panel-white-card">
                <table className="driver-roster-table">
                  <thead>
                    <tr>
                      <th>Student Name</th>
                      <th>Roll Number</th>
                      <th>Branch & Year</th>
                      <th>Boarding Stop</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {studentsList.map((s) => (
                      <tr key={s.id}>
                        <td><strong>{s.name}</strong></td>
                        <td><code>{s.studentId}</code></td>
                        <td>{s.branch}</td>
                        <td>{s.stop}</td>
                        <td>
                          <span className={`status-pill ${s.status === 'Boarded' ? 'pill-green' : 'pill-orange'}`}>
                            {s.status}
                          </span>
                        </td>
                        <td>
                          <button 
                            type="button" 
                            className={`btn-toggle-boarding ${s.status === 'Boarded' ? 'btn-unboard' : 'btn-board'}`}
                            onClick={() => toggleStudentBoarding(s.id)}
                          >
                            {s.status === 'Boarded' ? 'Mark Absent' : 'Board Student'}
                          </button>
                        </td>
                      </tr>
                    ))}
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
                  <p style={{ fontSize: '24px', fontWeight: 800, color: '#005A50', margin: 0 }}>86%</p>
                  <small style={{ color: '#059669' }}>Sufficient for 180 km</small>
                </div>

                <div className="panel-white-card" style={{ padding: '16px' }}>
                  <Gauge size={24} color="#0284c7" />
                  <h4 style={{ margin: '8px 0 4px', fontSize: '14px' }}>Tire Pressure</h4>
                  <p style={{ fontSize: '24px', fontWeight: 800, color: '#0284c7', margin: 0 }}>34 PSI</p>
                  <small style={{ color: '#059669' }}>All 6 tires nominal</small>
                </div>

                <div className="panel-white-card" style={{ padding: '16px' }}>
                  <Wrench size={24} color="#F26A21" />
                  <h4 style={{ margin: '8px 0 4px', fontSize: '14px' }}>Engine & Brakes</h4>
                  <p style={{ fontSize: '24px', fontWeight: 800, color: '#059669', margin: 0 }}>PASSED</p>
                  <small style={{ color: '#64748b' }}>Serviced 3 days ago</small>
                </div>
              </div>

              <div className="panel-white-card">
                <h4 style={{ margin: '0 0 14px' }}>Safety Verification Items</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <input type="checkbox" defaultChecked /> First Aid Kit & Emergency Medical Kit Verified
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <input type="checkbox" defaultChecked /> Fire Extinguisher (CO2 2kg) Inspected & Charged
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <input type="checkbox" defaultChecked /> GPS Tracking Transponder Connected to CDGI Server
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <input type="checkbox" defaultChecked /> Emergency Exit Doors Unlocked & Tested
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
                  <div style={{ padding: '14px', borderLeft: '4px solid #005A50', background: '#f8fafc', borderRadius: '4px' }}>
                    <strong>Route 1 Morning Transit Operational</strong>
                    <p style={{ margin: '4px 0 0', fontSize: '13px', color: '#64748b' }}>All 10 stops active. Follow standard pickup schedule.</p>
                  </div>
                  <div style={{ padding: '14px', borderLeft: '4px solid #F26A21', background: '#fff7ed', borderRadius: '4px' }}>
                    <strong>Advisory: Khandwa Road Construction</strong>
                    <p style={{ margin: '4px 0 0', fontSize: '13px', color: '#64748b' }}>Expect minor 5-minute delays near Tejaji Nagar intersection.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Subpage: Settings / Profile */}
          {activeTab === 'settings' && (
            <UnifiedSettings
              user={user}
              onLogout={onLogout}
              onBack={() => setActiveTab('dashboard')}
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
