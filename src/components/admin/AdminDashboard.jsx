import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  LayoutDashboard,
  MapPin,
  Route as RouteIcon,
  Bus as BusIcon,
  GraduationCap,
  Bell,
  BarChart3,
  Settings as SettingsIcon,
  LogOut,
  Search,
  Plus,
  Trash2,
  Edit2,
  Clock,
  ShieldCheck,
  Radio,
  FileDown,
  Navigation,
  ChevronRight,
  ChevronDown,
  User,
  Users,
  AlertTriangle,
  CheckCircle2,
  Wrench,
  Fuel,
  MessageSquare,
  ArrowUpRight,
  Minus,
  Zap,
  X
} from 'lucide-react';
import { CampusRideLogo } from '../common/BrandLogos';
import LiveLeafletMap from '../common/LiveLeafletMap';
import UnifiedSettings from '../common/UnifiedSettings';
import { CDGI_BUSES, CDGI_ROUTES, CDGI_TRANSIT_STATS, CDGI_ALL_STOPS } from '../../data/transitDatabase';
import './AdminDashboard.css';

const adminAvatarUrl = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80";

const initialSeed = {
  buses: CDGI_BUSES,
  routes: CDGI_ROUTES,
  stops: CDGI_ALL_STOPS.slice(0, 50),
  students: [
    { id: 1, studentId: 'CDGI1001', name: 'Riya Sharma', department: 'CSE - 2nd Year', bus: 'Bus #6' },
    { id: 2, studentId: 'CDGI1002', name: 'Aarav Patel', department: 'IT - 3rd Year', bus: 'Bus #1' },
    { id: 3, studentId: 'CDGI1003', name: 'Ananya Jain', department: 'ECE - 1st Year', bus: 'Bus #4' },
    { id: 4, studentId: 'CDGI1004', name: 'Harsh Gawde', department: 'AI & DS - 3rd Year', bus: 'Bus #4' }
  ],
  activities: [
    { id: 1, title: 'Bus #4 (NATTHU SINGH) reached Main Gate', detail: 'Route 4 • 2 min ago', type: 'bus', color: 'green' },
    { id: 2, title: 'Bus #2 (MR. JAVED) delayed by 5 mins at Regal Sqr', detail: 'Route 2 • 12 min ago', type: 'alert', color: 'orange' },
    { id: 3, title: 'Student Riya Sharma boarded Bus #6 at Palasia', detail: 'Route 6 • 18 min ago', type: 'student', color: 'blue' },
    { id: 4, title: 'Bus #7 (MR. MADAN) entered Kampel', detail: 'Route 7 • 25 min ago', type: 'bus', color: 'green' }
  ],
  recentNotifications: [
    { id: 1, title: 'Maintenance required for Bus #7 (MR. MADAN)', detail: 'Engine check scheduled • 1 hr ago', icon: Wrench, color: 'red' },
    { id: 2, title: 'Route 3 (MR. ASHU) Morning Schedule Active', detail: 'Vijay Nagar to CDGI Main Gate • 3 hrs ago', icon: Plus, color: 'green' },
    { id: 3, title: 'Route 12 (MR. AZHAR KHAN) Traffic Advisory', detail: 'Bada Ganpati route normal • 5 hrs ago', icon: MessageSquare, color: 'blue' },
    { id: 4, title: 'Reminder: Fuel refill for Bus #5 (MR. MUNNALAL)', detail: 'Due in 2 days • 6 hrs ago', icon: Fuel, color: 'orange' }
  ]
};

export default function AdminDashboard({ user, currentTab = null, onTabChange = null, onLogout, onUpdateUser, onSwitchToStudent, onSwitchToDriver }) {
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
  const [data, setData] = useState(initialSeed);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedStopId, setSelectedStopId] = useState(null);
  const [selectedBusId, setSelectedBusId] = useState(4);
  const [mapZoom, setMapZoom] = useState(1);
  const [profileOpen, setProfileOpen] = useState(false);
  const [modalType, setModalType] = useState(null); // 'bus' | 'route' | 'stop' | 'notification'
  const [toastMessage, setToastMessage] = useState('');

  const [newBus, setNewBus] = useState({ number: '', driver: '', route: 'Route A', location: 'CDGI Main Gate', status: 'On Time' });
  const [newRoute, setNewRoute] = useState({ name: '', start: '', destination: '', stops: 5 });
  const [newStop, setNewStop] = useState({ stopName: '', routeName: 'Route 1', busNumber: 'Bus #1', driverName: 'MR. SUMIT', morningPickup: '07:45 AM', eveningDropoff: '03:15 PM' });
  const [customStops, setCustomStops] = useState([]);
  const [dbStops, setDbStops] = useState(CDGI_ALL_STOPS.slice(0, 50));
  const [totalStopsCount, setTotalStopsCount] = useState(CDGI_TRANSIT_STATS.totalStops);
  const [overview, setOverview] = useState(null);
  const [newStudent, setNewStudent] = useState({ name: '', email: '', department: 'CSE - 1st Year', bus: 'Bus #1' });
  const [newNotif, setNewNotif] = useState({ title: '', detail: 'Broadcast to all Students' });
  const searchAreaRef = useRef(null);

  const adminName = user?.name || "Admin";

  useEffect(() => {
    let active = true;
    const loadAdminData = async () => {
      try {
        const [busesRes, routesRes, stopsRes, studentsRes, notifRes, actRes, analyticsRes] = await Promise.all([
          fetch('/api/buses'),
          fetch('/api/routes'),
          fetch('/api/stops?limit=100'),
          fetch('/api/students'),
          fetch('/api/notifications'),
          fetch('/api/activities?limit=6'),
          fetch('/api/analytics/overview')
        ]);
        if (!active) return;

        const [busesJson, routesJson, stopsJson, studentsJson, notifJson, actJson, analyticsJson] = await Promise.all([
          busesRes.ok ? busesRes.json() : null,
          routesRes.ok ? routesRes.json() : null,
          stopsRes.ok ? stopsRes.json() : null,
          studentsRes.ok ? studentsRes.json() : null,
          notifRes.ok ? notifRes.json() : null,
          actRes.ok ? actRes.json() : null,
          analyticsRes.ok ? analyticsRes.json() : null
        ]);
        if (!active) return;

        setData(prev => ({
          ...prev,
          buses: Array.isArray(busesJson?.buses) && busesJson.buses.length > 0 ? busesJson.buses : prev.buses,
          routes: Array.isArray(routesJson?.routes) && routesJson.routes.length > 0 ? routesJson.routes : prev.routes,
          students: Array.isArray(studentsJson?.students) && studentsJson.students.length > 0 ? studentsJson.students : prev.students,
          activities: Array.isArray(actJson?.activities) && actJson.activities.length > 0 ? actJson.activities : prev.activities,
          recentNotifications: Array.isArray(notifJson?.notifications) && notifJson.notifications.length > 0
            ? notifJson.notifications.map(n => ({
                id: n.id,
                title: n.title,
                detail: n.desc || n.detail,
                icon: Bell,
                color: n.color || 'green'
              }))
            : prev.recentNotifications
        }));

        if (Array.isArray(stopsJson?.stops) && stopsJson.stops.length > 0) {
          setDbStops(stopsJson.stops);
        }
        if (typeof stopsJson?.total === 'number') {
          setTotalStopsCount(stopsJson.total);
        }
        if (analyticsJson?.overview) {
          setOverview(analyticsJson.overview);
        }
      } catch {
        return;
      }
    };
    loadAdminData();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (!searchAreaRef.current?.contains(event.target)) setSearchOpen(false);
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') setSearchOpen(false);
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const selectedBus = useMemo(() => {
    return data.buses.find(b => b.id === selectedBusId) || data.buses[3] || data.buses[0];
  }, [data.buses, selectedBusId]);

  const filteredBuses = useMemo(() => {
    if (!searchQuery.trim()) return data.buses.slice(0, 6);
    const q = searchQuery.toLowerCase().trim();
    return data.buses.filter(b => {
      const num = String(b.number || '').toLowerCase();
      const drv = String(b.driver || '').toLowerCase();
      const rt = String(b.route || '').toLowerCase();
      const loc = String(b.location || '').toLowerCase();
      return num.includes(q) || drv.includes(q) || rt.includes(q) || loc.includes(q);
    });
  }, [data.buses, searchQuery]);

  const globalSearchGroups = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return [];

    const matches = (...values) => values.some(value => String(value ?? '').toLowerCase().includes(query));
    const groups = [
      {
        type: 'buses',
        label: 'Buses',
        Icon: BusIcon,
        results: data.buses.filter(bus => matches(bus.number, bus.id, bus.location)).map(bus => ({
          id: `bus-${bus.id}`,
          title: bus.number,
          details: `ID ${bus.id} • ${bus.location}`,
          status: bus.status,
          tab: 'buses'
        }))
      },
      {
        type: 'routes',
        label: 'Routes',
        Icon: RouteIcon,
        results: data.routes.filter(route => matches(
          route.routeNumber,
          route.id,
          route.routeName || route.name,
          route.origin || route.start,
          route.destination
        )).map((route, index) => {
          const routeNumber = route.routeNumber || route.id || index + 1;
          return {
            id: `route-${route.id || index}`,
            title: route.routeName || route.name || `Route ${routeNumber}`,
            details: `${route.origin || route.start || 'Start'} → ${route.destination || 'CDGI'}`,
            tab: 'routes'
          };
        })
      },
      {
        type: 'stops',
        label: 'Stops',
        Icon: MapPin,
        results: CDGI_ALL_STOPS.filter(stop => matches(stop.stopName)).map(stop => ({
          id: `stop-${stop.id}`,
          title: stop.stopName,
          details: `${stop.routeName} • ${stop.busNumber} • Pickup ${stop.morningPickup}`,
          recordId: stop.id,
          tab: 'stops'
        }))
      },
      {
        type: 'students',
        label: 'Students',
        Icon: Users,
        results: data.students.filter(student => matches(
          student.name,
          student.studentId,
          student.enrollmentNumber,
          student.enrollmentNo
        )).map(student => ({
          id: `student-${student.id}`,
          title: student.name,
          details: `${student.studentId || student.enrollmentNumber || student.enrollmentNo || 'Student'} • ${student.department}`,
          tab: 'students'
        }))
      }
    ];

    return groups.filter(group => group.results.length > 0).map(group => ({
      ...group,
      total: group.results.length,
      results: group.results.slice(0, 5)
    }));
  }, [data.buses, data.routes, data.students, searchQuery]);

  const visibleStops = useMemo(() => {
    const combined = [...customStops, ...dbStops];
    return selectedStopId === null
      ? combined.slice(0, 50)
      : combined.filter(stop => stop.id === selectedStopId);
  }, [customStops, dbStops, selectedStopId]);

  const openSearchResult = (result) => {
    selectTab(result.tab);
    setSelectedStopId(result.recordId ?? null);
    setSearchQuery('');
    setSearchOpen(false);
  };

  const handleAddBus = async (e) => {
    e.preventDefault();
    if (!newBus.number) return;
    let item = {
      id: Date.now(),
      number: newBus.number,
      driver: newBus.driver || 'Assigned Driver',
      route: newBus.route,
      location: newBus.location,
      status: newBus.status,
      time: 'Just now',
      x: 350,
      y: 200
    };
    try {
      const response = await fetch('/api/buses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newBus)
      });
      if (response.ok) {
        const json = await response.json();
        if (json?.bus) item = { ...item, ...json.bus };
      }
    } catch {
      return;
    }
    setData(prev => ({ ...prev, buses: [item, ...prev.buses] }));
    setModalType(null);
    showToast(`Added ${newBus.number} successfully!`);
    setNewBus({ number: '', driver: '', route: 'Route A', location: 'CDGI Main Gate', status: 'On Time' });
  };

  const handleAddRoute = async (e) => {
    e.preventDefault();
    if (!newRoute.name) return;
    let item = {
      id: Date.now(),
      name: newRoute.name,
      routeName: newRoute.name,
      start: newRoute.start || 'Campus',
      origin: newRoute.start || 'Campus',
      destination: newRoute.destination || 'City',
      stops: Number(newRoute.stops) || 5,
      totalStops: Number(newRoute.stops) || 5,
      performance: 90,
      status: 'Active'
    };
    try {
      const response = await fetch('/api/routes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newRoute)
      });
      if (response.ok) {
        const json = await response.json();
        if (json?.route) item = { ...item, ...json.route };
      }
    } catch {
      return;
    }
    setData(prev => ({ ...prev, routes: [...prev.routes, item] }));
    setModalType(null);
    showToast(`Added ${newRoute.name} successfully!`);
    setNewRoute({ name: '', start: '', destination: '', stops: 5 });
  };

  const handleSendNotification = async (e) => {
    e.preventDefault();
    if (!newNotif.title.trim()) return;
    const cleanTitle = newNotif.title.trim();
    const targetAudience = newNotif.detail || 'Broadcast to all Students';
    const detailText = `${targetAudience} • Just now`;
    const item = {
      id: Date.now(),
      title: cleanTitle,
      detail: detailText,
      icon: Bell,
      color: 'green'
    };

    try {
      const response = await fetch('/api/notifications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: cleanTitle,
          detail: detailText,
          target: targetAudience,
          kind: 'alert'
        })
      });
      if (response.ok) {
        const payload = await response.json();
        if (payload?.notification?.id) {
          item.id = payload.notification.id;
        }
      }
    } catch {
      const fallbackItem = {
        id: item.id,
        title: cleanTitle,
        desc: detailText,
        unread: true,
        kind: 'alert',
        iconColor: 'orange',
        letter: '!',
        target: targetAudience
      };
      try {
        const existing = JSON.parse(localStorage.getItem('cdgi_shared_notifications') || '[]');
        localStorage.setItem('cdgi_shared_notifications', JSON.stringify([fallbackItem, ...existing]));
      } catch {
        return;
      }
    }

    setData(prev => ({ ...prev, recentNotifications: [item, ...prev.recentNotifications] }));
    setNewNotif({ title: '', detail: 'Broadcast to all Students' });
    setModalType(null);
    showToast('Campus Notification Broadcasted!');
  };

  const handleAddStop = async (e) => {
    e.preventDefault();
    if (!newStop.stopName.trim()) return;
    let item = {
      id: Date.now(),
      stopName: newStop.stopName.trim().toUpperCase(),
      routeName: newStop.routeName,
      busNumber: newStop.busNumber,
      driverName: newStop.driverName,
      morningPickup: newStop.morningPickup,
      eveningDropoff: newStop.eveningDropoff
    };
    try {
      const response = await fetch('/api/stops', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newStop)
      });
      if (response.ok) {
        const json = await response.json();
        if (json?.stop) item = json.stop;
      }
    } catch {
      return;
    }
    setCustomStops(prev => [item, ...prev]);
    setTotalStopsCount(prev => prev + 1);
    setModalType(null);
    selectTab('stops');
    setSelectedStopId(null);
    showToast(`Added stop ${item.stopName} successfully!`);
    setNewStop({ stopName: '', routeName: 'Route 1', busNumber: 'Bus #1', driverName: 'MR. SUMIT', morningPickup: '07:45 AM', eveningDropoff: '03:15 PM' });
  };

  const handleCycleBusStatus = async (bus) => {
    const order = ['On Time', 'Delayed', 'Maintenance'];
    const nextStatus = order[(order.indexOf(bus.status) + 1) % order.length];
    setData(prev => ({
      ...prev,
      buses: prev.buses.map(x => (x.id === bus.id ? { ...x, status: nextStatus, time: 'Just now' } : x))
    }));
    fetch(`/api/buses/${bus.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: nextStatus })
    }).catch(() => null);
    showToast(`${bus.number} status changed to ${nextStatus}`);
  };

  const handleToggleStudentBoarding = async (student) => {
    const nextStatus = student.boardingStatus === 'Boarded' ? 'Waiting' : 'Boarded';
    setData(prev => ({
      ...prev,
      students: prev.students.map(x => (x.id === student.id ? { ...x, boardingStatus: nextStatus } : x))
    }));
    fetch(`/api/students/${student.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ boardingStatus: nextStatus })
    }).catch(() => null);
    showToast(`${student.name} marked ${nextStatus}`);
  };

  const handleDeleteRoute = (route) => {
    fetch(`/api/routes/${route.id}`, { method: 'DELETE' }).catch(() => null);
    setData(prev => ({ ...prev, routes: prev.routes.filter(x => x.id !== route.id) }));
    showToast(`Removed ${route.routeName || route.name}`);
  };

  const handleDeleteNotification = (notifId) => {
    fetch(`/api/notifications/${notifId}`, { method: 'DELETE' }).catch(() => null);
    setData(prev => ({
      ...prev,
      recentNotifications: prev.recentNotifications.filter(n => n.id !== notifId)
    }));
    showToast('Notification removed');
  };

  const handleDownloadCsvReport = () => {
    window.open('/api/export/report?format=csv', '_blank');
  };

  const handleAddStudent = async (e) => {
    e.preventDefault();
    if (!newStudent.name.trim()) return;
    let item = {
      id: Date.now(),
      studentId: `CDGI${Math.floor(1100 + (Date.now() % 8900))}`,
      name: newStudent.name.trim(),
      email: newStudent.email.trim(),
      department: newStudent.department,
      bus: newStudent.bus
    };
    try {
      const response = await fetch('/api/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newStudent)
      });
      if (response.ok) {
        const json = await response.json();
        if (json?.student) item = json.student;
      }
    } catch {
      return;
    }
    setData(prev => ({ ...prev, students: [...prev.students, item] }));
    setModalType(null);
    setNewStudent({ name: '', email: '', department: 'CSE - 1st Year', bus: 'Bus #1' });
    showToast(`Added student ${item.name}`);
  };

  return (
    <div className="admin-portal-app">
      {/* 1. LEFT SIDEBAR */}
      <aside className="admin-sidebar">
        <div className="sidebar-brand-wrapper">
          <CampusRideLogo size="normal" showSubtitle={true} />
        </div>

        <nav className="admin-nav-list">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { id: 'tracking', label: 'Live Tracking', icon: MapPin },
            { id: 'routes', label: 'Routes', icon: RouteIcon },
            { id: 'buses', label: 'Buses', icon: BusIcon },
            { id: 'stops', label: 'Stops', icon: MapPin },
            { id: 'students', label: 'Students', icon: Users },
            { id: 'notifications', label: 'Notifications', icon: Bell, badge: data.recentNotifications.length },
            { id: 'reports', label: 'Reports', icon: BarChart3 },
            { id: 'settings', label: 'Settings', icon: SettingsIcon },
          ].map(({ id, label, icon: Icon, badge }) => (
            <button
              key={id}
              type="button"
              className={`admin-nav-item ${activeTab === id ? 'active' : ''}`}
              onClick={() => selectTab(id)}
            >
              <Icon size={18} />
              <span>{label}</span>
              {badge && <span className="nav-red-badge">{badge}</span>}
            </button>
          ))}
        </nav>

        {/* Sidebar Bottom Art */}
        <div className="admin-sidebar-footer">
          <div className="footer-sketch-container">
            <img 
              src="/assets/cdgi-illustration.png" 
              alt="Chameli Devi Group of Institutions" 
              className="footer-building-sketch"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>
          <strong className="footer-college-title">Chameli Devi Group of Institutions</strong>
          <span className="footer-subtext">Better Connectivity for a Smarter Campus</span>
        </div>
      </aside>

      {/* 2. MAIN ADMIN WORKSPACE */}
      <div className="admin-main-area">
        {/* Header Bar */}
        <header className="admin-topbar">
          <div className="admin-search-container" ref={searchAreaRef}>
            <div className="admin-search-box">
              <Search size={18} className="search-icon" />
              <input
                type="text"
                placeholder="Search buses, routes, stops, or students..."
                value={searchQuery}
                aria-label="Search buses, routes, stops, or students"
                aria-autocomplete="list"
                aria-expanded={searchOpen && Boolean(searchQuery.trim())}
                onFocus={() => setSearchOpen(Boolean(searchQuery.trim()))}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchOpen(Boolean(e.target.value.trim()));
                }}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="admin-search-clear"
                  aria-label="Clear search"
                  onClick={() => {
                    setSearchQuery('');
                    setSearchOpen(false);
                  }}
                >
                  <X size={17} />
                </button>
              )}
            </div>
            {searchOpen && searchQuery.trim() && (
              <div className="admin-search-results" role="listbox" aria-label="Search results">
                {globalSearchGroups.length ? globalSearchGroups.map(({ type, label, Icon, results, total }) => (
                  <section className="admin-search-group" key={type} aria-label={label}>
                    <h3>{label}</h3>
                    {results.map(result => (
                      <button
                        type="button"
                        className="admin-search-result"
                        key={result.id}
                        role="option"
                        aria-selected="false"
                        onClick={() => openSearchResult(result)}
                      >
                        <span className={`admin-search-result-icon ${type}`}>
                          <Icon size={17} />
                        </span>
                        <span className="admin-search-result-copy">
                          <strong>{result.title}</strong>
                          <small>{result.details}</small>
                        </span>
                        {result.status && (
                          <span className={`admin-search-status ${result.status.toLowerCase().replace(/\s+/g, '-')}`}>
                            {result.status}
                          </span>
                        )}
                      </button>
                    ))}
                    {total > results.length && (
                      <p className="admin-search-more">Showing {results.length} of {total} matches</p>
                    )}
                  </section>
                )) : (
                  <p className="admin-search-empty">No matching buses, routes, stops, or students found.</p>
                )}
              </div>
            )}
          </div>

          <div className="topbar-user-section">
            {onSwitchToStudent && (
              <button
                type="button"
                className="role-switcher-pill-btn"
                onClick={onSwitchToStudent}
                title="Switch to Student Dashboard View"
              >
                <GraduationCap size={15} />
                <span>Student View</span>
              </button>
            )}
            {onSwitchToDriver && (
              <button
                type="button"
                className="role-switcher-pill-btn"
                onClick={onSwitchToDriver}
                title="Switch to Driver Dashboard View"
              >
                <BusIcon size={15} />
                <span>Driver View</span>
              </button>
            )}

            {onSwitchToDriver && (
              <button
                type="button"
                className="role-switcher-pill-btn"
                onClick={onSwitchToDriver}
                title="Switch to Driver Dashboard View"
              >
                <BusIcon size={15} />
                <span>Driver View</span>
              </button>
            )}

            <button
              type="button"
              className="topbar-bell-btn"
              onClick={() => selectTab('notifications')}
              title="Notifications"
            >
              <Bell size={20} />
              <span className="bell-badge-count">{data.recentNotifications.length}</span>
            </button>

            {/* Profile Dropdown */}
            <div className="user-profile-widget" onClick={() => setProfileOpen(!profileOpen)}>
              <img
                src={adminAvatarUrl}
                alt="Admin"
                className="user-profile-avatar"
              />
              <div className="user-profile-details">
                <span className="user-profile-name">{adminName}</span>
                <span className="user-profile-role">CDGI Admin</span>
              </div>
              <ChevronDown size={14} className="profile-chevron" />

              {profileOpen && (
                <div className="profile-dropdown-menu" onClick={(e) => e.stopPropagation()}>
                  <div className="profile-dropdown-info">
                    <strong>{adminName}</strong>
                    <span>{user?.email || 'admin@cdgi.edu.in'}</span>
                    <small>Fleet & Operations Control</small>
                  </div>
                  <hr />
                  <button type="button" onClick={() => selectTab('settings')}>
                    <SettingsIcon size={15} /> System Settings
                  </button>
                  {onSwitchToStudent && (
                    <button type="button" onClick={onSwitchToStudent}>
                      <GraduationCap size={15} /> Switch to Student View
                    </button>
                  )}
                  {onSwitchToDriver && (
                    <button type="button" onClick={onSwitchToDriver}>
                      <BusIcon size={15} /> Switch to Driver View
                    </button>
                  )}
                  <button type="button" className="menu-logout-btn" onClick={onLogout}>
                    <LogOut size={15} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="admin-dashboard-body">
          {toastMessage && (
            <div className="admin-toast-banner">
              <CheckCircle2 size={16} />
              <span>{toastMessage}</span>
            </div>
          )}

          {activeTab === 'dashboard' && (
            <>
              {/* Welcome Header */}
              <div className="admin-welcome-row">
                <div className="welcome-left">
                  <h2>👋 Welcome Back, {adminName}!</h2>
                  <p>Here's what's happening with CampusRide today.</p>
                </div>
                <div className="admin-date-badge">
                  <Clock size={14} />
                  <span>{new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', weekday: 'short' })}</span>
                </div>
              </div>

              {/* 4 KPI Cards */}
              <div className="admin-kpi-row">
                {/* 1. Total Buses */}
                <div className="admin-kpi-card kpi-mint">
                  <div className="kpi-top">
                    <div className="kpi-icon-box mint-box">
                      <BusIcon size={22} color="#005A50" />
                    </div>
                    <span className="kpi-label">Total Buses</span>
                  </div>
                  <h3 className="kpi-number">{data.buses.length}</h3>
                  <div className="kpi-subtext">
                    <span className="active-dot green" /> {data.buses.filter(b => b.status === 'On Time').length} Active <span className="sep">|</span> {data.buses.filter(b => b.status !== 'On Time').length} In Maintenance
                  </div>
                </div>

                {/* 2. Total Routes */}
                <div className="admin-kpi-card kpi-sky">
                  <div className="kpi-top">
                    <div className="kpi-icon-box sky-box">
                      <RouteIcon size={22} color="#0284c7" />
                    </div>
                    <span className="kpi-label">Total Routes</span>
                  </div>
                  <h3 className="kpi-number">{data.routes.length}</h3>
                  <div className="kpi-subtext">
                    <span className="active-dot blue" /> {data.routes.length - 1} Active <span className="sep">|</span> 1 Planned
                  </div>
                </div>

                {/* 3. Total Stops */}
                <div className="admin-kpi-card kpi-peach">
                  <div className="kpi-top">
                    <div className="kpi-icon-box peach-box">
                      <MapPin size={22} color="#ea580c" />
                    </div>
                    <span className="kpi-label">Total Stops</span>
                  </div>
                  <h3 className="kpi-number">{totalStopsCount}</h3>
                  <div className="kpi-subtext">
                    <span className="active-dot orange" /> {Math.max(0, totalStopsCount - 12)} Active <span className="sep">|</span> 12 Inactive
                  </div>
                </div>

                {/* 4. Registered Students */}
                <div className="admin-kpi-card kpi-purple">
                  <div className="kpi-top">
                    <div className="kpi-icon-box purple-box">
                      <Users size={22} color="#7c3aed" />
                    </div>
                    <span className="kpi-label">Registered Students</span>
                  </div>
                  <h3 className="kpi-number">2,480</h3>
                  <div className="kpi-subtext growth">
                    <span>+12% from last month ↗</span>
                  </div>
                </div>
              </div>

              {/* Middle Section: Live Bus Tracking Map (Left 65%) + Live Activity & Route Performance (Right 35%) */}
              <div className="admin-middle-grid">
                {/* Left: Map */}
                <div className="admin-map-card panel-white-card">
                  <div className="panel-header-row">
                    <div className="panel-simple-title">
                      <MapPin size={17} color="#005A50" />
                      <h4>Live Bus Tracking</h4>
                    </div>
                    <div className="map-status-legend-pills">
                      <span className="status-pill-entry"><i className="dot green" /> On Time</span>
                      <span className="status-pill-entry"><i className="dot yellow" /> Delayed</span>
                      <span className="status-pill-entry"><i className="dot red" /> Offline</span>
                    </div>
                  </div>

                  {/* Live Interactive Leaflet Map */}
                  <LiveLeafletMap height="410px" />
                </div>

                {/* Right: Live Activity + Route Performance */}
                <div className="admin-middle-right">
                  {/* Card 1: Live Activity */}
                  <div className="panel-white-card activity-card">
                    <div className="panel-header-row">
                      <div className="panel-simple-title">
                        <Bell size={16} color="#005A50" />
                        <h4>Live Activity</h4>
                      </div>
                      <button 
                        type="button" 
                        className="panel-view-all-link"
                        onClick={() => selectTab('tracking')}
                      >
                        View All
                      </button>
                    </div>

                    <div className="admin-activity-list">
                      {data.activities.map((act) => (
                        <div key={act.id} className="admin-activity-item">
                          <div className={`act-icon-box ${act.color}`}>
                            {act.type === 'bus' && <BusIcon size={14} />}
                            {act.type === 'alert' && <AlertTriangle size={14} />}
                            {act.type === 'student' && <User size={14} />}
                          </div>
                          <div className="act-details">
                            <strong>{act.title}</strong>
                            <p>{act.detail}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card 2: Route Performance */}
                  <div className="panel-white-card performance-card">
                    <div className="panel-header-row">
                      <div className="panel-simple-title">
                        <BarChart3 size={16} color="#005A50" />
                        <h4>Route Performance</h4>
                      </div>
                      <span className="perf-dropdown-tag">Last 7 Days ▾</span>
                    </div>

                    <div className="route-perf-bars">
                      {data.routes.slice(0, 4).map((route, i) => {
                        const rName = route.routeName || route.name || `Route ${i + 1}`;
                        const rStart = route.origin || route.start || 'Indore';
                        const rDest = route.destination || 'CDGI';
                        const rPerf = route.performance || (95 - (i * 4));
                        return (
                          <div key={route.id || i} className="perf-bar-entry">
                            <div className="perf-bar-label-row">
                              <span className="route-label-name">
                                {rName} <small>({rStart} → {rDest})</small>
                              </span>
                              <strong className="route-label-percent">{rPerf}%</strong>
                            </div>
                            <div className="perf-bar-track">
                              <div 
                                className={`perf-bar-fill bar-${i}`}
                                style={{ width: `${rPerf}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Section: Recent Buses Table (55%) + Quick Actions (25%) + Recent Notifications (20%) */}
              <div className="admin-bottom-grid">
                {/* 1. Recent Buses Table */}
                <div className="panel-white-card bottom-buses-table-card">
                  <div className="panel-header-row">
                    <div className="panel-simple-title">
                      <BusIcon size={16} color="#005A50" />
                      <h4>Recent Buses</h4>
                    </div>
                    <button 
                      type="button" 
                      className="panel-view-all-link"
                      onClick={() => selectTab('buses')}
                    >
                      View All
                    </button>
                  </div>

                  <div className="table-responsive">
                    <table className="admin-recent-table">
                      <thead>
                        <tr>
                          <th>Bus No.</th>
                          <th>Route</th>
                          <th>Current Location</th>
                          <th>Status</th>
                          <th>Last Updated</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredBuses.map((b) => (
                          <tr key={b.id} style={{ cursor: 'pointer' }} onClick={() => selectTab('tracking')}>
                            <td><strong>{b.number}</strong></td>
                            <td>{b.route}</td>
                            <td>{b.location}</td>
                            <td>
                              <span className={`status-tag ${b.status === 'On Time' ? 'tag-green' : b.status === 'Delayed' ? 'tag-yellow' : 'tag-gray'}`}>
                                {b.status}
                              </span>
                            </td>
                            <td>{b.time}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 2. Quick Actions */}
                <div className="panel-white-card bottom-quick-actions-card">
                  <div className="panel-header-row">
                    <div className="panel-simple-title">
                      <Zap size={16} color="#005A50" />
                      <h4>Quick Actions</h4>
                    </div>
                  </div>

                  <div className="admin-quick-2x2">
                    <button 
                      type="button" 
                      className="admin-qa-btn qa-mint"
                      onClick={() => setModalType('bus')}
                    >
                      <BusIcon size={20} />
                      <span>Add New Bus</span>
                    </button>

                    <button 
                      type="button" 
                      className="admin-qa-btn qa-sky"
                      onClick={() => setModalType('route')}
                    >
                      <RouteIcon size={20} />
                      <span>Add Route</span>
                    </button>

                    <button 
                      type="button" 
                      className="admin-qa-btn qa-purple"
                      onClick={() => setModalType('stop')}
                    >
                      <MapPin size={20} />
                      <span>Add Stop</span>
                    </button>

                    <button 
                      type="button" 
                      className="admin-qa-btn qa-peach"
                      onClick={() => setModalType('notification')}
                    >
                      <Bell size={20} />
                      <span>Send Notification</span>
                    </button>
                  </div>

                  {/* Keep Students Connected Promo Card */}
                  <div className="admin-connected-promo">
                    <div className="promo-text-side">
                      <strong>Keep Students Connected</strong>
                      <p>Track • Notify • Ensure Safety</p>
                    </div>
                    <div className="promo-bus-art">🚌</div>
                  </div>
                </div>

                {/* 3. Recent Notifications */}
                <div className="panel-white-card bottom-notifications-card">
                  <div className="panel-header-row">
                    <div className="panel-simple-title">
                      <Bell size={16} color="#005A50" />
                      <h4>Recent Notifications</h4>
                    </div>
                    <button 
                      type="button" 
                      className="panel-view-all-link"
                      onClick={() => selectTab('notifications')}
                    >
                      View All
                    </button>
                  </div>

                  <div className="admin-notif-column">
                    {data.recentNotifications.map((notif) => {
                      const Icon = notif.icon;
                      return (
                        <div key={notif.id} className="admin-notif-entry">
                          <div className={`notif-icon-box ${notif.color}`}>
                            <Icon size={14} />
                          </div>
                          <div className="notif-entry-text">
                            <strong>{notif.title}</strong>
                            <p>{notif.detail}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Subpage: Buses Tab */}
          {activeTab === 'buses' && (
            <div className="subpage-panel">
              <div className="subpage-header">
                <h2>🚌 Fleet & Vehicle Management</h2>
                <button type="button" className="btn-primary-admin" onClick={() => setModalType('bus')}>
                  <Plus size={16} /> Add Bus
                </button>
              </div>

              <div className="panel-white-card">
                <table className="admin-recent-table">
                  <thead>
                    <tr>
                      <th>Bus Number</th>
                      <th>Driver</th>
                      <th>Assigned Route</th>
                      <th>Location</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.buses.map((b) => (
                      <tr key={b.id}>
                        <td><strong>{b.number}</strong></td>
                        <td>{b.driver}</td>
                        <td>{b.route}</td>
                        <td>{b.location}</td>
                        <td>
                          <button
                            type="button"
                            onClick={() => handleCycleBusStatus(b)}
                            style={{ background: 'transparent', border: 'none', padding: 0, cursor: 'pointer' }}
                            title="Click to cycle status"
                          >
                            <span className={`status-tag ${b.status === 'On Time' ? 'tag-green' : b.status === 'Delayed' ? 'tag-yellow' : 'tag-gray'}`}>
                              {b.status}
                            </span>
                          </button>
                        </td>
                        <td>
                          <button 
                            type="button" 
                            style={{ background: 'transparent', border: 'none', color: '#dc2626', cursor: 'pointer' }}
                            onClick={() => {
                              fetch(`/api/buses/${b.id}`, { method: 'DELETE' }).catch(() => null);
                              setData(prev => ({ ...prev, buses: prev.buses.filter(x => x.id !== b.id) }));
                              showToast(`Removed ${b.number}`);
                            }}
                          >
                            <Trash2 size={15} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Subpage: Live Tracking Tab */}
          {activeTab === 'tracking' && (
            <div className="subpage-panel">
              <div className="subpage-header">
                <div>
                  <h2>📍 Live Campus Fleet Tracking</h2>
                  <p style={{ color: '#64748b', fontSize: '13px', margin: '4px 0 0' }}>
                    Real-time GPS monitor across {data.buses.length} active CDGI transit buses
                  </p>
                </div>
                <button type="button" className="btn-primary-admin" onClick={() => selectTab('dashboard')}>
                  ← Back to Dashboard
                </button>
              </div>

              <div className="panel-white-card" style={{ marginBottom: '20px', padding: '16px' }}>
                <LiveLeafletMap height="500px" />
              </div>

              <div className="panel-white-card">
                <h4 style={{ margin: '0 0 14px', fontSize: '15px' }}>Fleet Telemetry Status</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '14px' }}>
                  {data.buses.map((b) => (
                    <div key={b.id} style={{ border: '1px solid #e2e8f0', borderRadius: '10px', padding: '14px', background: '#fafbfc' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <strong style={{ color: '#005A50', fontSize: '15px' }}>{b.number}</strong>
                        <span className={`status-tag ${b.status === 'On Time' ? 'tag-green' : 'tag-yellow'}`}>{b.status}</span>
                      </div>
                      <p style={{ margin: '4px 0', fontSize: '13px', color: '#1e293b' }}><strong>Driver:</strong> {b.driver}</p>
                      <p style={{ margin: '4px 0', fontSize: '12px', color: '#64748b' }}><strong>Route:</strong> {b.route}</p>
                      <p style={{ margin: '4px 0', fontSize: '12px', color: '#64748b' }}><strong>Current Location:</strong> {b.location}</p>
                      <p style={{ margin: '4px 0', fontSize: '11px', color: '#94a3b8' }}>Arrival: {b.time || '08:45 AM'}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Subpage: Routes Tab */}
          {activeTab === 'routes' && (
            <div className="subpage-panel">
              <div className="subpage-header">
                <div>
                  <h2>🔀 Campus Transit Routes ({data.routes.length} Active Routes)</h2>
                  <p style={{ color: '#64748b', fontSize: '13px', margin: '4px 0 0' }}>
                    Connected to Official CDGI Indore Bus Transit Timetable
                  </p>
                </div>
                <button type="button" className="btn-primary-admin" onClick={() => setModalType('route')}>
                  <Plus size={16} /> Add Route
                </button>
              </div>

              <div className="panel-white-card">
                <table className="admin-recent-table">
                  <thead>
                    <tr>
                      <th>Route Name</th>
                      <th>Starting Point</th>
                      <th>Destination</th>
                      <th>Total Stops</th>
                      <th>Performance</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.routes.map((r, i) => {
                      const rName = r.routeName || r.name || `Route ${i + 1}`;
                      const rStart = r.origin || r.start || 'Start';
                      const rDest = r.destination || 'CDGI';
                      const rStopsCount = Array.isArray(r.stops) ? r.stops.length : (r.totalStops || r.stops || 0);
                      const rPerf = r.performance || (94 - ((i * 3) % 15));
                      return (
                        <tr key={r.id || i}>
                          <td><strong>{rName}</strong></td>
                          <td>{rStart}</td>
                          <td>{rDest}</td>
                          <td>{rStopsCount} stops</td>
                          <td>{rPerf}% on-time</td>
                          <td><span className="status-tag tag-green">{r.status || 'Active'}</span></td>
                          <td>
                            <button
                              type="button"
                              style={{ background: 'transparent', border: 'none', color: '#dc2626', cursor: 'pointer' }}
                              onClick={() => handleDeleteRoute(r)}
                              title="Delete route"
                            >
                              <Trash2 size={15} />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Subpage: Stops Tab */}
          {activeTab === 'stops' && (
            <div className="subpage-panel">
              <div className="subpage-header">
                <div>
                  <h2>📍 Transit Stops Database ({CDGI_ALL_STOPS.length} Official Stops)</h2>
                  <p style={{ color: '#64748b', fontSize: '13px', margin: '4px 0 0' }}>
                    Full pickup and drop-off coverage across Indore, Mhow, Dewas, Sanawad, Pithampur & Dhar
                  </p>
                </div>
                {selectedStopId !== null && (
                  <button
                    type="button"
                    className="clear-stop-filter"
                    onClick={() => setSelectedStopId(null)}
                  >
                    Show first 50 stops
                  </button>
                )}
              </div>

              <div className="panel-white-card">
                <table className="admin-recent-table">
                  <thead>
                    <tr>
                      <th>Stop #</th>
                      <th>Stop Location / Landmark</th>
                      <th>Assigned Route</th>
                      <th>Assigned Bus</th>
                      <th>Driver Name</th>
                      <th>Morning Pickup</th>
                      <th>Evening Dropoff</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleStops.map((st, idx) => (
                      <tr key={st.id || idx}>
                        <td><strong>#{idx + 1}</strong></td>
                        <td><span style={{ fontWeight: 600, color: '#0f172a' }}>{st.stopName}</span></td>
                        <td><span className="status-tag tag-blue">{st.routeName}</span></td>
                        <td><strong>{st.busNumber}</strong></td>
                        <td>{st.driverName}</td>
                        <td style={{ color: '#005A50', fontWeight: 600 }}>{st.morningPickup}</td>
                        <td style={{ color: '#f26a21', fontWeight: 600 }}>{st.eveningDropoff}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Subpage: Reports Tab */}
          {activeTab === 'reports' && (
            <div className="subpage-panel">
              <div className="subpage-header">
                <div>
                  <h2>📊 Fleet Analytics & Operations Report</h2>
                  <p style={{ color: '#64748b', fontSize: '13px', margin: '4px 0 0' }}>
                    Transit performance metrics and ridership analytics for CDGI Campus
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button type="button" className="btn-primary-admin" onClick={handleDownloadCsvReport}>
                    <FileDown size={16} /> Export CSV
                  </button>
                  <button type="button" className="btn-primary-admin" onClick={() => window.print()}>
                    <FileDown size={16} /> Print Report
                  </button>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '20px' }}>
                <div className="panel-white-card" style={{ padding: '16px' }}>
                  <span style={{ fontSize: '12px', color: '#64748b' }}>Total Active Routes</span>
                  <h3 style={{ fontSize: '28px', color: '#005A50', margin: '8px 0 4px' }}>{overview?.totalRoutes ?? data.routes.length}</h3>
                  <small style={{ color: '#059669' }}>100% Operational</small>
                </div>
                <div className="panel-white-card" style={{ padding: '16px' }}>
                  <span style={{ fontSize: '12px', color: '#64748b' }}>Total Transit Stops</span>
                  <h3 style={{ fontSize: '28px', color: '#0284c7', margin: '8px 0 4px' }}>{overview?.totalStops ?? totalStopsCount}</h3>
                  <small style={{ color: '#64748b' }}>Covering entire Indore Metro</small>
                </div>
                <div className="panel-white-card" style={{ padding: '16px' }}>
                  <span style={{ fontSize: '12px', color: '#64748b' }}>Fleet Capacity</span>
                  <h3 style={{ fontSize: '28px', color: '#f59e0b', margin: '8px 0 4px' }}>{overview?.totalCapacity ?? CDGI_TRANSIT_STATS.totalCapacity}</h3>
                  <small style={{ color: '#64748b' }}>Seats per shift</small>
                </div>
                <div className="panel-white-card" style={{ padding: '16px' }}>
                  <span style={{ fontSize: '12px', color: '#64748b' }}>Avg On-Time Rate</span>
                  <h3 style={{ fontSize: '28px', color: '#10b981', margin: '8px 0 4px' }}>{overview?.avgOnTimeRate ?? 96.4}%</h3>
                  <small style={{ color: '#059669' }}>Live DB calculation</small>
                </div>
              </div>

              <div className="panel-white-card">
                <h4 style={{ margin: '0 0 16px', fontSize: '15px' }}>Route Reliability Matrix</h4>
                <table className="admin-recent-table">
                  <thead>
                    <tr>
                      <th>Route</th>
                      <th>Starting Origin</th>
                      <th>Stops</th>
                      <th>Punctuality Rate</th>
                      <th>Avg Ridership</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(overview?.reliability || data.routes.slice(0, 10)).map((r, i) => {
                      const pct = r.punctualityRate ?? (92 + (i % 6));
                      const riders = r.avgRidership ?? (38 + (i % 5));
                      return (
                      <tr key={r.id || i}>
                        <td><strong>{r.routeName || r.name}</strong></td>
                        <td>{r.origin || r.start}</td>
                        <td>{Array.isArray(r.stops) ? r.stops.length : (r.totalStops || r.stops || 0)}</td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <div style={{ width: '80px', height: '6px', background: '#e2e8f0', borderRadius: '3px' }}>
                              <div style={{ width: `${pct}%`, height: '100%', background: '#005A50', borderRadius: '3px' }} />
                            </div>
                            <span>{pct}%</span>
                          </div>
                        </td>
                        <td>{riders} / 42 seats</td>
                      </tr>
                    );})}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Subpage: Notifications Tab */}
          {activeTab === 'notifications' && (
            <div className="subpage-panel">
              <div className="subpage-header">
                <h2>🔔 Broadcast Announcements</h2>
                <button type="button" className="btn-primary-admin" onClick={() => setModalType('notification')}>
                  <Plus size={16} /> New Broadcast
                </button>
              </div>

              <div className="panel-white-card">
                {data.recentNotifications.map((n) => (
                  <div key={n.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', padding: '14px 0', borderBottom: '1px solid #f1f5f9' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div className={`notif-icon-box ${n.color}`} style={{ width: '32px', height: '32px' }}>
                        <n.icon size={16} />
                      </div>
                      <div>
                        <strong style={{ fontSize: '13.5px' }}>{n.title}</strong>
                        <p style={{ fontSize: '12px', color: '#64748b' }}>{n.detail}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      style={{ background: 'transparent', border: 'none', color: '#dc2626', cursor: 'pointer' }}
                      onClick={() => handleDeleteNotification(n.id)}
                      title="Delete notification"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Subpage: Students Tab */}
          {activeTab === 'students' && (
            <div className="subpage-panel">
              <div className="subpage-header">
                <h2>👥 Registered Students ({data.students.length} Transit Passes)</h2>
                <button type="button" className="btn-primary-admin" onClick={() => setModalType('student')}>
                  <Plus size={16} /> Add Student
                </button>
              </div>
              <div className="panel-white-card">
                <table className="admin-recent-table">
                  <thead>
                    <tr>
                      <th>Student ID</th>
                      <th>Full Name</th>
                      <th>Department / Year</th>
                      <th>Assigned Bus</th>
                      <th>Pass Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.students.map((s) => (
                      <tr key={s.id}>
                        <td><strong>{s.studentId}</strong></td>
                        <td>{s.name}</td>
                        <td>{s.department}</td>
                        <td>{s.bus}</td>
                        <td>
                          <button
                            type="button"
                            onClick={() => handleToggleStudentBoarding(s)}
                            style={{ background: 'transparent', border: 'none', padding: 0, cursor: 'pointer' }}
                            title="Click to toggle boarding status"
                          >
                            <span className={`status-tag ${(s.boardingStatus || 'Boarded') === 'Boarded' ? 'tag-green' : 'tag-yellow'}`}>
                              {s.boardingStatus || 'Boarded'}
                            </span>
                          </button>
                        </td>
                        <td>
                          <button
                            type="button"
                            style={{ background: 'transparent', border: 'none', color: '#dc2626', cursor: 'pointer' }}
                            onClick={() => {
                              fetch(`/api/students/${s.id}`, { method: 'DELETE' }).catch(() => null);
                              setData(prev => ({ ...prev, students: prev.students.filter(x => x.id !== s.id) }));
                              showToast(`Removed student ${s.name}`);
                            }}
                          >
                            <Trash2 size={15} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Subpage: Settings Tab */}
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

      {/* Modal: Add Bus */}
      {modalType === 'bus' && (
        <div className="admin-modal-backdrop" onClick={() => setModalType(null)}>
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>Add New Bus</h3>
            <form onSubmit={handleAddBus}>
              <div className="modal-input-field">
                <label>Bus Number (e.g. Bus #9)</label>
                <input 
                  type="text" 
                  value={newBus.number} 
                  onChange={(e) => setNewBus({ ...newBus, number: e.target.value })} 
                  placeholder="Bus #9" 
                  required 
                />
              </div>
              <div className="modal-input-field">
                <label>Driver Name</label>
                <input 
                  type="text" 
                  value={newBus.driver} 
                  onChange={(e) => setNewBus({ ...newBus, driver: e.target.value })} 
                  placeholder="Driver Name" 
                />
              </div>
              <div className="modal-input-field">
                <label>Assigned Route</label>
                <select 
                  value={newBus.route} 
                  onChange={(e) => setNewBus({ ...newBus, route: e.target.value })}
                >
                  <option value="Route A">Route A (City → CDGI Main Gate)</option>
                  <option value="Route B">Route B (Hostels → Academic Block)</option>
                  <option value="Route C">Route C (Boarding → CDGI)</option>
                  <option value="Route D">Route D (Main Gate → Hostels)</option>
                </select>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={() => setModalType(null)}>Cancel</button>
                <button type="submit" className="btn-submit">Add Bus</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Add Route */}
      {modalType === 'route' && (
        <div className="admin-modal-backdrop" onClick={() => setModalType(null)}>
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>Add New Route</h3>
            <form onSubmit={handleAddRoute}>
              <div className="modal-input-field">
                <label>Route Name (e.g. Route F)</label>
                <input 
                  type="text" 
                  value={newRoute.name} 
                  onChange={(e) => setNewRoute({ ...newRoute, name: e.target.value })} 
                  placeholder="Route F" 
                  required 
                />
              </div>
              <div className="modal-input-field">
                <label>Start Point</label>
                <input 
                  type="text" 
                  value={newRoute.start} 
                  onChange={(e) => setNewRoute({ ...newRoute, start: e.target.value })} 
                  placeholder="e.g. Rajwada" 
                />
              </div>
              <div className="modal-input-field">
                <label>Destination</label>
                <input 
                  type="text" 
                  value={newRoute.destination} 
                  onChange={(e) => setNewRoute({ ...newRoute, destination: e.target.value })} 
                  placeholder="CDGI Main Gate" 
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={() => setModalType(null)}>Cancel</button>
                <button type="submit" className="btn-submit">Add Route</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Send Notification */}
      {modalType === 'notification' && (
        <div className="admin-modal-backdrop" onClick={() => setModalType(null)}>
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>Send Campus Transit Alert</h3>
            <form onSubmit={handleSendNotification}>
              <div className="modal-input-field">
                <label>Alert Title</label>
                <input 
                  type="text" 
                  value={newNotif.title} 
                  onChange={(e) => setNewNotif({ ...newNotif, title: e.target.value })} 
                  placeholder="e.g. Route B Slight Delay due to Khandwa Rd Traffic" 
                  required 
                />
              </div>
              <div className="modal-input-field">
                <label>Audience / Target</label>
                <select 
                  value={newNotif.detail} 
                  onChange={(e) => setNewNotif({ ...newNotif, detail: e.target.value })}
                >
                  <option value="Broadcast to all Students">All Students</option>
                  <option value="Broadcast to Drivers">All Drivers</option>
                  <option value="General Campus Alert">General Campus</option>
                </select>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={() => setModalType(null)}>Cancel</button>
                <button type="submit" className="btn-submit">Broadcast Alert</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modalType === 'stop' && (
        <div className="admin-modal-backdrop" onClick={() => setModalType(null)}>
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>Add New Transit Stop</h3>
            <form onSubmit={handleAddStop}>
              <div className="modal-input-field">
                <label>Stop Name / Landmark</label>
                <input
                  type="text"
                  value={newStop.stopName}
                  onChange={(e) => setNewStop({ ...newStop, stopName: e.target.value })}
                  placeholder="e.g. Bhanwarkuan Square"
                  required
                />
              </div>
              <div className="modal-input-field">
                <label>Assigned Route</label>
                <input
                  type="text"
                  value={newStop.routeName}
                  onChange={(e) => setNewStop({ ...newStop, routeName: e.target.value })}
                  placeholder="Route 1"
                />
              </div>
              <div className="modal-input-field">
                <label>Assigned Bus</label>
                <input
                  type="text"
                  value={newStop.busNumber}
                  onChange={(e) => setNewStop({ ...newStop, busNumber: e.target.value })}
                  placeholder="Bus #1"
                />
              </div>
              <div className="modal-input-field">
                <label>Morning Pickup</label>
                <input
                  type="text"
                  value={newStop.morningPickup}
                  onChange={(e) => setNewStop({ ...newStop, morningPickup: e.target.value })}
                  placeholder="07:45 AM"
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={() => setModalType(null)}>Cancel</button>
                <button type="submit" className="btn-submit">Add Stop</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modalType === 'student' && (
        <div className="admin-modal-backdrop" onClick={() => setModalType(null)}>
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>Register Student Transit Pass</h3>
            <form onSubmit={handleAddStudent}>
              <div className="modal-input-field">
                <label>Full Name</label>
                <input
                  type="text"
                  value={newStudent.name}
                  onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                  placeholder="e.g. Rohan Verma"
                  required
                />
              </div>
              <div className="modal-input-field">
                <label>College Email</label>
                <input
                  type="email"
                  value={newStudent.email}
                  onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })}
                  placeholder="rohan@cdgi.edu.in"
                />
              </div>
              <div className="modal-input-field">
                <label>Department & Year</label>
                <input
                  type="text"
                  value={newStudent.department}
                  onChange={(e) => setNewStudent({ ...newStudent, department: e.target.value })}
                  placeholder="CSE - 2nd Year"
                />
              </div>
              <div className="modal-input-field">
                <label>Assigned Bus</label>
                <input
                  type="text"
                  value={newStudent.bus}
                  onChange={(e) => setNewStudent({ ...newStudent, bus: e.target.value })}
                  placeholder="Bus #1"
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={() => setModalType(null)}>Cancel</button>
                <button type="submit" className="btn-submit">Add Student</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
