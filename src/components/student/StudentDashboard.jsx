import React, { useEffect, useMemo, useState } from "react";
import {
  Home,
  MapPin,
  Route,
  Bell,
  Settings,
  Search,
  Bus,
  GitBranch,
  Clock,
  ChevronRight,
  ChevronDown,
  Navigation,
  Plus,
  Minus,
  Zap,
  Map as MapIcon,
  GraduationCap,
  UserRound,
  LogOut,
  RefreshCw,
  Building,
  CheckCircle2,
  AlertTriangle,
  Info,
  ShieldCheck,
  Menu,
  X,
  Trash2
} from "lucide-react";
import { CampusRideLogo } from "../common/BrandLogos";
import LiveLeafletMap from "../common/LiveLeafletMap";
import UnifiedSettings from "../common/UnifiedSettings";
import { CDGI_ROUTES, CDGI_BUSES, CDGI_ALL_STOPS, searchTransitStops } from "../../data/transitDatabase";
import { predictBusEta } from "../../services/mlApi";
import "./StudentDashboard.css";

const studentAvatarUrl = "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80";

const initialBuses = [
  {
    id: 1,
    name: "Route A",
    busNo: "Bus #4",
    route: "City → CDGI Main Gate",
    nextStop: "CDGI Main Gate",
    eta: 2,
    etaTime: "10:18 AM",
    status: "On Time",
    x: 440,
    y: 280,
    color: "green",
    stops: ["City Center", "Bhawarkua", "CDGI Main Gate"],
    times: ["8:10 AM", "9:20 AM", "11:30 AM"],
  },
  {
    id: 2,
    name: "Route B",
    busNo: "Bus #2",
    route: "Hostels → Academic Block",
    nextStop: "Academic Block",
    eta: 8,
    etaTime: "10:25 AM",
    status: "On Time",
    x: 180,
    y: 190,
    color: "blue",
    stops: ["Hostels", "Library", "Academic Block"],
    times: ["8:25 AM", "10:15 AM", "12:40 PM"],
  },
  {
    id: 3,
    name: "Route C",
    busNo: "Bus #6",
    route: "Boarding → CDGI",
    nextStop: "Hostel Block",
    eta: 14,
    etaTime: "10:35 AM",
    status: "On Time",
    x: 320,
    y: 140,
    color: "orange",
    stops: ["Boarding Point", "Palasia", "CDGI Main Gate"],
    times: ["8:00 AM", "9:45 AM", "12:00 PM"],
  }
];

const initialNotifications = [
  {
    id: 1,
    title: "Bus #4 (City → CDGI Main Gate)",
    desc: "Route A • 2 mins ago • 11:30 AM",
    unread: true,
    kind: "bus",
    iconColor: "teal",
    letter: "A"
  },
  {
    id: 2,
    title: "Route B maintenance",
    desc: "Service may be affected • 1 hr ago",
    unread: true,
    kind: "alert",
    iconColor: "orange",
    letter: "A"
  },
  {
    id: 3,
    title: "New route added",
    desc: "Route D • 3 hrs ago",
    unread: false,
    kind: "info",
    iconColor: "mint",
    letter: "i"
  },
];

const menu = [
  { icon: Home, label: "Dashboard" },
  { icon: MapPin, label: "Live Tracking" },
  { icon: Route, label: "My Routes" },
  { icon: Bell, label: "Notifications", badge: 3 },
  { icon: Settings, label: "Settings" },
];

function RealisticCampusMap({ buses, selectedBus, zoom, setZoom }) {
  const bus = buses.find((b) => b.id === selectedBus) || buses[0];

  return (
    <div className="campus-map-wrapper">
      <svg
        className="campus-map-svg"
        viewBox="0 0 760 410"
        preserveAspectRatio="xMidYMid meet"
        style={{ transform: `scale(${zoom})`, transformOrigin: "center" }}
      >
        <defs>
          <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000" floodOpacity="0.12" />
          </filter>
        </defs>

        {/* Base Ground */}
        <rect width="760" height="410" fill="#f3f8f4" />

        {/* Soft Campus Roads Grid */}
        <g stroke="#e2ece4" strokeWidth="2" strokeDasharray="6,4">
          <line x1="0" y1="90" x2="760" y2="90" />
          <line x1="0" y1="200" x2="760" y2="200" />
          <line x1="0" y1="310" x2="760" y2="310" />
          <line x1="160" y1="0" x2="160" y2="410" />
          <line x1="380" y1="0" x2="380" y2="410" />
          <line x1="580" y1="0" x2="580" y2="410" />
        </g>

        {/* Campus Green Lawns / Parcels */}
        <path d="M60 40 Q200 20 330 50 L310 160 Q180 170 80 130 Z" fill="#e3f2e4" opacity="0.85" />
        <path d="M430 40 Q580 30 700 60 L680 170 Q540 160 420 140 Z" fill="#e3f2e4" opacity="0.85" />
        <path d="M120 220 Q280 210 320 260 L290 370 Q140 380 90 320 Z" fill="#e3f2e4" opacity="0.85" />
        <path d="M440 220 Q600 210 680 250 L650 380 Q510 370 410 330 Z" fill="#e3f2e4" opacity="0.85" />

        {/* Pond on Right Side */}
        <path d="M600 190 Q650 180 670 210 Q685 240 655 260 Q620 270 595 240 Q585 210 600 190 Z" fill="#bae6fd" opacity="0.8" />

        {/* Looped Route Line (Turquoise Cyan) */}
        <path
          d="M 330 190 Q 340 185 365 180 L 410 185 Q 460 195 500 225 L 530 250 Q 560 280 540 325 Q 515 365 440 365 L 290 365 Q 215 360 215 305 L 215 250 Q 220 200 290 190 Z"
          fill="none"
          stroke="#00a389"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Route Stops Dots */}
        {[
          [340, 185],
          [410, 185],
          [465, 205],
          [505, 230],
          [530, 260],
          [540, 310],
          [480, 365],
          [360, 365],
          [280, 365],
          [215, 305],
          [215, 250],
          [270, 195],
        ].map(([sx, sy], idx) => (
          <g key={idx}>
            <circle cx={sx} cy={sy} r="6.5" fill="#ffffff" stroke="#008374" strokeWidth="3" />
            <circle cx={sx} cy={sy} r="2.5" fill="#008374" />
          </g>
        ))}

        {/* Campus Center Label */}
        <g transform="translate(345, 275)">
          <circle cx="20" cy="-6" r="14" fill="#005A50" opacity="0.1" />
          <text x="20" y="0" textAnchor="middle" fontSize="16">🎓</text>
          <text x="20" y="22" textAnchor="middle" fill="#1e3a47" fontSize="13" fontWeight="700">
            CDGI Campus
          </text>
        </g>

        {/* Stop 1: CDGI Main Gate (Orange Badge at Top Center) */}
        <g transform="translate(355, 150)" filter="url(#shadow)">
          <rect x="-8" y="-12" width="138" height="28" rx="14" fill="#F26A21" />
          <circle cx="6" cy="2" r="10" fill="#ffffff" />
          <text x="6" y="6" textAnchor="middle" fontSize="11">🏫</text>
          <text x="24" y="6" fill="#ffffff" fontSize="11" fontWeight="700">
            CDGI Main Gate
          </text>
        </g>

        {/* Stop 2: Hostels (Dark Teal Badge on Left) */}
        <g transform="translate(195, 255)" filter="url(#shadow)">
          <rect x="-6" y="-12" width="86" height="26" rx="13" fill="#094e47" />
          <circle cx="6" cy="1" r="9" fill="#ffffff" />
          <text x="6" y="5" textAnchor="middle" fontSize="10">🏢</text>
          <text x="20" y="5" fill="#ffffff" fontSize="11" fontWeight="700">
            Hostels
          </text>
        </g>

        {/* Stop 3: Academic Block (Teal Badge on Right) */}
        <g transform="translate(535, 270)" filter="url(#shadow)">
          <rect x="-6" y="-12" width="124" height="26" rx="13" fill="#00796B" />
          <circle cx="6" cy="1" r="9" fill="#ffffff" />
          <text x="6" y="5" textAnchor="middle" fontSize="10">📚</text>
          <text x="20" y="5" fill="#ffffff" fontSize="11" fontWeight="700">
            Academic Block
          </text>
        </g>

        {/* Active Bus #4 Marker on the Route */}
        <g transform="translate(480, 365)">
          <circle cx="0" cy="0" r="16" fill="#00a389" opacity="0.25">
            <animate attributeName="r" values="14;24;14" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.3;0;0.3" dur="2s" repeatCount="indefinite" />
          </circle>
          <circle cx="0" cy="0" r="14" fill="#008374" filter="url(#shadow)" />
          <text x="0" y="5" textAnchor="middle" fontSize="12">🚌</text>
        </g>

        {/* Floating Bus Info Card on Map (Matching Image 1) */}
        <g transform="translate(490, 340)" filter="url(#shadow)">
          <rect x="0" y="0" width="145" height="52" rx="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
          <text x="12" y="18" fill="#005A50" fontSize="11" fontWeight="700">Route A</text>
          <text x="12" y="32" fill="#475569" fontSize="9.5">Bus #4 · 2 mins away</text>
          <text x="12" y="44" fill="#64748b" fontSize="8.5" fontWeight="600">ETA: 10:18 AM</text>
        </g>
      </svg>

      {/* Floating Controls */}
      <button
        type="button"
        className="map-compass-btn"
        onClick={() => setZoom(1)}
        title="Reset Orientation"
      >
        <Navigation size={15} />
      </button>

      <div className="map-zoom-buttons">
        <button type="button" onClick={() => setZoom((z) => Math.min(1.4, z + 0.1))} title="Zoom In">
          <Plus size={16} />
        </button>
        <button type="button" onClick={() => setZoom((z) => Math.max(0.8, z - 0.1))} title="Zoom Out">
          <Minus size={16} />
        </button>
      </div>

      {/* Bottom Map Legend */}
      <div className="map-bottom-legend">
        <div className="legend-entry">
          <div className="legend-bus-dot">🚌</div>
          <span>Bus</span>
        </div>
        <div className="legend-entry">
          <div className="legend-route-line" />
          <span>Route</span>
        </div>
        <div className="legend-entry">
          <div className="legend-stop-dot" />
          <span>Stop</span>
        </div>
      </div>
    </div>
  );
}

export default function StudentDashboard({ user, currentPage = null, onPageChange = null, onLogout, onUpdateUser, onSwitchToAdmin, onSwitchToDriver }) {
  const [internalPage, setInternalPage] = useState("Dashboard");
  const page = currentPage || internalPage;
  const [query, setQuery] = useState("");
  const [buses, setBuses] = useState(initialBuses);
  const [routesList, setRoutesList] = useState(CDGI_ROUTES);
  const [routeFilter, setRouteFilter] = useState("");
  const [selectedBus, setSelectedBus] = useState(1);
  const [selectedRouteId, setSelectedRouteId] = useState(1);
  const [liveEta, setLiveEta] = useState(null);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [zoom, setZoom] = useState(1);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mlPrediction, setMlPrediction] = useState(null);
  const [mlLoading, setMlLoading] = useState(false);
  const [mlRefreshTick, setMlRefreshTick] = useState(0);
  const studentName = user?.name || "Harsh Gawde";

  useEffect(() => {
    let active = true;
    fetch('/api/routes')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data?.routes) && data.routes.length > 0) {
          setRoutesList(data.routes);
        }
      })
      .catch(() => null);
    fetch('/api/buses')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data?.buses) && data.buses.length > 0) {
          setBuses(
            data.buses.slice(0, 6).map((b, i) => ({
              id: b.id,
              name: b.route || `Route ${i + 1}`,
              busNo: b.number,
              route: `${b.origin || 'City'} → ${b.destination || 'CDGI'}`,
              nextStop: b.location || 'CDGI Main Gate',
              eta: 2 + (i * 3),
              etaTime: b.time || '08:10 AM',
              status: b.status || 'On Time',
              x: 440,
              y: 280,
              color: i === 0 ? 'green' : i === 1 ? 'blue' : 'orange',
              stops: [b.origin || 'City', b.location || 'Midway', b.destination || 'CDGI Main Gate'],
              times: ['8:10 AM', '9:20 AM', '11:30 AM']
            }))
          );
        }
      })
      .catch(() => null);
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    const loadEta = () => {
      fetch(`/api/eta/${selectedRouteId}`)
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (active && data?.ok) {
            setLiveEta(data);
          }
        })
        .catch(() => null);
    };
    loadEta();
    const etaTimer = setInterval(loadEta, 8000);
    return () => {
      active = false;
      clearInterval(etaTimer);
    };
  }, [selectedRouteId]);

  useEffect(() => {
    let active = true;

    const syncNotifications = async () => {
      try {
        const response = await fetch('/api/notifications');
        if (response.ok) {
          const data = await response.json();
          if (active && Array.isArray(data?.notifications)) {
            const visibleForStudent = data.notifications.filter(
              (item) => item.target !== 'Broadcast to Drivers'
            );
            setNotifications(visibleForStudent);
            return;
          }
        }
      } catch {
        try {
          const cached = JSON.parse(localStorage.getItem('cdgi_shared_notifications') || '[]');
          if (active && Array.isArray(cached) && cached.length > 0) {
            setNotifications((prev) => {
              const existingIds = new Set(prev.map((n) => n.id));
              const merged = cached.filter(
                (n) => n.target !== 'Broadcast to Drivers' && !existingIds.has(n.id)
              );
              return merged.length > 0 ? [...merged, ...prev] : prev;
            });
          }
        } catch {
          return;
        }
      }
    };

    syncNotifications();
    const timer = setInterval(syncNotifications, 4000);
    window.addEventListener('focus', syncNotifications);
    return () => {
      active = false;
      clearInterval(timer);
      window.removeEventListener('focus', syncNotifications);
    };
  }, []);

  const markNotificationRead = (notifId) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === notifId ? { ...item, unread: false } : item))
    );
    fetch(`/api/notifications/${notifId}/read`, { method: 'PATCH' }).catch(() => null);
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, unread: false })));
    fetch('/api/notifications/read-all', { method: 'PATCH' }).catch(() => null);
  };

  const deleteNotification = (notifId) => {
    setNotifications((prev) => prev.filter((item) => item.id !== notifId));
    fetch(`/api/notifications/${notifId}`, { method: 'DELETE' }).catch(() => null);
  };

  const filteredRoutes = useMemo(() => {
    const q = routeFilter.trim().toLowerCase();
    if (!q) return routesList;
    return routesList.filter(
      (r) =>
        String(r.routeName || '').toLowerCase().includes(q) ||
        String(r.origin || '').toLowerCase().includes(q) ||
        String(r.busNumber || '').toLowerCase().includes(q) ||
        String(r.driverName || '').toLowerCase().includes(q)
    );
  }, [routesList, routeFilter]);

  const searchResults = useMemo(() => {
    return searchTransitStops(query);
  }, [query]);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const selectedRoute = useMemo(
    () =>
      routesList.find(
        (r) =>
          Number(r.id) === Number(selectedRouteId) ||
          Number(r.routeNumber) === Number(selectedRouteId)
      ) ||
      routesList[0] ||
      CDGI_ROUTES[0],
    [routesList, selectedRouteId]
  );

  useEffect(() => {
    const matchingBus = buses.find(
      (b) =>
        Number(b.id) === Number(selectedRouteId) ||
        (selectedRoute?.busNumber && b.busNo === selectedRoute.busNumber)
    );
    setSelectedBus(matchingBus ? matchingBus.id : Number(selectedRouteId) || 1);
  }, [selectedRouteId, selectedRoute, buses]);

  const activeBus = useMemo(() => {
    const found = buses.find(
      (b) =>
        Number(b.id) === Number(selectedRouteId) ||
        (selectedRoute?.busNumber && b.busNo === selectedRoute.busNumber) ||
        Number(b.id) === Number(selectedBus)
    );
    const routeStops = (selectedRoute?.stops || []).map((s) => s.name || s);
    if (found) {
      return {
        ...found,
        name: selectedRoute?.routeName || found.name,
        busNo: selectedRoute?.busNumber || found.busNo,
        stops: routeStops.length > 0 ? routeStops : found.stops,
      };
    }
    return {
      id: Number(selectedRoute?.id || selectedRouteId) || 1,
      name: selectedRoute?.routeName || `Route ${selectedRouteId}`,
      busNo: selectedRoute?.busNumber || `Bus #${selectedRouteId}`,
      route: `${selectedRoute?.origin || "City"} → ${selectedRoute?.destination || "CDGI"}`,
      nextStop: routeStops[1] || routeStops[0] || "CDGI Main Gate",
      eta: Math.max(4, Math.min(45, (routeStops.length || 5) * 2)),
      etaTime: selectedRoute?.stops?.[0]?.morningPickup || "08:10 AM",
      status: selectedRoute?.status || "On Time",
      stops: routeStops.length > 0 ? routeStops : ["City Center", "Midway", "CDGI Main Gate"],
    };
  }, [buses, selectedBus, selectedRouteId, selectedRoute]);

  const matchingLiveEta =
    liveEta && Number(liveEta.routeId) === Number(selectedRouteId) ? liveEta : null;

  useEffect(() => {
    const controller = new AbortController();
    let isMounted = true;

    async function fetchPrediction() {
      setMlLoading(true);
      const routeIdNum = Number(selectedRoute?.id || selectedRouteId) || 1;
      const totalStops = Math.max(
        2,
        selectedRoute?.totalStops ||
          selectedRoute?.stops?.length ||
          activeBus.stops?.length ||
          6
      );
      const currentStopSeq = Math.min(
        Math.max(1, Math.floor(totalStops * 0.35)),
        totalStops - 1
      );
      const targetStopSeq = totalStops;
      const stopsRemaining = Math.max(1, targetStopSeq - currentStopSeq);

      const routeStatus =
        matchingLiveEta?.status || selectedRoute?.status || activeBus.status || "On Time";
      const trafficLevel =
        routeStatus === "Delayed"
          ? 3
          : routeStatus === "Slightly Delayed" || routeIdNum % 3 === 2
            ? 2
            : 1;
      const currentSpeed =
        Number(matchingLiveEta?.speedKmph) ||
        (trafficLevel === 3 ? 26.5 : trafficLevel === 2 ? 33.5 : 42.0);
      const previousStopDelay =
        matchingLiveEta?.delayMinutes !== undefined
          ? Number(matchingLiveEta.delayMinutes)
          : trafficLevel === 3
            ? 4.2
            : trafficLevel === 2
              ? 1.8
              : 0.4;
      const historicalAvgMins =
        Number(matchingLiveEta?.etaMinutes) ||
        Math.max(
          4,
          Math.round((stopsRemaining * 2.8 + (routeIdNum % 5) * 1.2) * 10) / 10
        );
      const distanceToTargetKm = Math.max(
        1.5,
        Math.round(((historicalAvgMins / 60) * currentSpeed) * 10) / 10
      );
      const dwellTimeMins = trafficLevel === 3 ? 1.5 : trafficLevel === 2 ? 1.0 : 0.6;

      const result = await predictBusEta(
        {
          route_id: routeIdNum,
          current_stop_sequence: currentStopSeq,
          target_stop_sequence: targetStopSeq,
          distance_to_target_km: distanceToTargetKm,
          current_speed_kmph: currentSpeed,
          historical_avg_time_mins: historicalAvgMins,
          traffic_level: trafficLevel,
          stops_remaining_count: stopsRemaining,
          dwell_time_at_last_stop_mins: dwellTimeMins,
          previous_stop_delay_mins: previousStopDelay,
        },
        { signal: controller.signal }
      );

      if (isMounted && !controller.signal.aborted) {
        setMlPrediction(result);
        setMlLoading(false);
      }
    }

    fetchPrediction();
    const intervalId = setInterval(fetchPrediction, 30000);

    return () => {
      isMounted = false;
      controller.abort();
      clearInterval(intervalId);
    };
  }, [
    selectedRouteId,
    selectedRoute,
    activeBus.id,
    activeBus.status,
    activeBus.stops,
    matchingLiveEta?.etaMinutes,
    matchingLiveEta?.speedKmph,
    matchingLiveEta?.delayMinutes,
    matchingLiveEta?.status,
    mlRefreshTick,
  ]);

  const predictedEta = mlPrediction?.predicted_eta_minutes ?? activeBus.eta;
  const predictedDelay = mlPrediction?.predicted_delay_minutes ?? 0;
  const predictedStatus = mlPrediction?.status ?? activeBus.status;
  const statusClass =
    predictedStatus === "Delayed"
      ? "status-delayed"
      : predictedStatus === "Slightly Delayed"
        ? "status-slightly-delayed"
        : "status-on-time";

  const go = (target) => {
    if (onPageChange) {
      onPageChange(target);
    } else {
      setInternalPage(target);
    }
    setProfileOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <div className="student-portal-app">
      {mobileMenuOpen && (
        <div
          className="sidebar-mobile-backdrop"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* 1. LEFT SIDEBAR */}
      <aside className={`portal-sidebar ${mobileMenuOpen ? "mobile-open" : ""}`}>
        {/* Brand Logo */}
        <div className="sidebar-brand-wrapper">
          <CampusRideLogo size="normal" showSubtitle={true} />
          <button
            type="button"
            className="sidebar-mobile-close-btn"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="sidebar-nav">
          {menu.map(({ icon: Icon, label, badge }) => {
            const displayBadge = label === "Notifications" ? unreadCount : badge;
            return (
              <button
                key={label}
                type="button"
                className={`nav-button-item ${page === label ? "active" : ""}`}
                onClick={() => go(label)}
              >
                <Icon size={19} />
                <span>{label}</span>
                {displayBadge > 0 && <span className="nav-red-badge">{displayBadge}</span>}
              </button>
            );
          })}
        </nav>

        {/* Bottom Sidebar Architectural Sketch */}
        <div className="sidebar-footer-art">
          <div className="footer-sketch-container">
            <img
              src="/assets/cdgi-illustration.png"
              alt="CDGI Campus Architecture"
              className="footer-building-sketch"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>
          <div className="footer-script-tagline">
            <em>Better Connectivity</em>
            <span>for a Smarter Campus!</span>
            <span className="bus-doodle">🚌</span>
          </div>
        </div>
      </aside>

      {/* 2. MAIN WORKSPACE */}
      <div className="portal-main-area">
        {/* Header Bar */}
        <header className="portal-topbar">
          <button
            type="button"
            className="mobile-hamburger-btn"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <Menu size={20} />
          </button>

          <div className="topbar-search-box" style={{ position: 'relative' }}>
            <Search size={17} className="search-icon" />
            <input
              type="text"
              placeholder="Search 380+ Indore stops, routes, drivers..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query.trim().length > 1 && (
              <div className="search-results-popup">
                {searchResults.length > 0 ? (
                  searchResults.slice(0, 8).map((st, i) => (
                    <div
                      key={i}
                      className="search-item-row"
                      onClick={() => {
                        setSelectedRouteId(Number(st.routeNumber) || 1);
                        go("Live Tracking");
                        setQuery("");
                      }}
                    >
                      <div className="search-item-main">
                        <MapPin size={14} color="#005A50" />
                        <div>
                          <strong>{st.stopName}</strong>
                          <small>{st.routeName} ({st.busNumber}) • Driver: {st.driverName}</small>
                        </div>
                      </div>
                      <div className="search-item-timings">
                        <span className="pickup-time">Pickup: {st.morningPickup}</span>
                        <span className="drop-time">Drop: {st.eveningDropoff}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="search-no-results">No stops found for "{query}"</div>
                )}
              </div>
            )}
          </div>

          <div className="topbar-user-section">
            {onSwitchToAdmin && (
              <button
                type="button"
                className="role-switcher-pill-btn"
                onClick={onSwitchToAdmin}
                title="Switch to Admin Dashboard View"
              >
                <ShieldCheck size={15} />
                <span>Admin View</span>
              </button>
            )}
            {onSwitchToDriver && (
              <button
                type="button"
                className="role-switcher-pill-btn"
                onClick={onSwitchToDriver}
                title="Switch to Driver Dashboard View"
              >
                <Bus size={15} />
                <span>Driver View</span>
              </button>
            )}

            <button
              type="button"
              className="topbar-bell-btn"
              onClick={() => go("Notifications")}
              title="Notifications"
            >
              <Bell size={20} />
              {unreadCount > 0 && <span className="bell-badge-count">{unreadCount}</span>}
            </button>

            {/* Profile Dropdown */}
            <div className="user-profile-widget" onClick={() => setProfileOpen(!profileOpen)}>
              <img
                src={studentAvatarUrl}
                alt="Student Harsh Gawde"
                className="user-profile-avatar"
              />
              <div className="user-profile-details">
                <span className="user-profile-name">{studentName}</span>
                <span className="user-profile-role">Student</span>
              </div>
              <ChevronDown size={14} className="profile-chevron" />

              {profileOpen && (
                <div className="profile-dropdown-menu" onClick={(e) => e.stopPropagation()}>
                  <div className="profile-dropdown-info">
                    <strong>{studentName}</strong>
                    <span>{user?.email || "harsh_gawde@cdgi.edu.in"}</span>
                    <small>B.Tech AI & DS • 3rd Year</small>
                  </div>
                  <hr />
                  <button type="button" onClick={() => go("Settings")}>
                    <UserRound size={15} /> Settings
                  </button>
                  {onSwitchToAdmin && (
                    <button type="button" onClick={onSwitchToAdmin}>
                      <ShieldCheck size={15} /> Switch to Admin View
                    </button>
                  )}
                  {onSwitchToDriver && (
                    <button type="button" onClick={onSwitchToDriver}>
                      <Bus size={15} /> Switch to Driver View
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

        {/* Main Body */}
        <main className="portal-dashboard-body">
          {page === "Dashboard" && (
            <>
              {/* Top Greeting Banner */}
              <section className="student-greeting-banner">
                <div className="greeting-left">
                  <div className="greeting-avatar-ring">
                    <img src={studentAvatarUrl} alt="Harsh" />
                  </div>
                  <div className="greeting-text">
                    <h2>Good Morning, {(studentName || "Harsh").split(" ")[0]} 👋</h2>
                    <p>Ready for your next ride?</p>
                    <div className="greeting-tags">
                      <span>CDGI, Indore</span>
                      <span className="tag-separator">|</span>
                      <span>AI & DS</span>
                      <span className="tag-separator">|</span>
                      <span>3rd Year</span>
                    </div>
                  </div>
                </div>

                <div className="greeting-right-card">
                  <img
                    src="/assets/cdgi-gate-cleaned.jpg"
                    alt="CDGI Building"
                    className="greeting-college-image"
                    onError={(e) => {
                      e.target.src = "/assets/cdgi-illustration.png";
                    }}
                  />
                  <div className="greeting-script-overlay">
                    <span>CDGI</span>
                    <em>Better Together</em>
                  </div>
                </div>
              </section>

              {/* 3 KPI Stat Cards */}
              <section className="student-stats-row">
                {/* 1. Next Bus */}
                <div className="student-stat-card card-mint">
                  <div className="stat-card-top">
                    <div className="stat-icon-wrapper mint-bg">
                      <Bus size={22} color="#005A50" />
                    </div>
                    <span className="stat-label">Next Bus</span>
                    <span className={`ml-status-badge ${statusClass}`}>
                      {predictedStatus}
                    </span>
                  </div>
                  <h3 className="stat-main-title">
                    {matchingLiveEta?.routeName || selectedRoute?.routeName || activeBus.name}
                  </h3>
                  <p className="stat-subtext">
                    {`${matchingLiveEta?.busNumber || selectedRoute?.busNumber || activeBus.busNo} • ${matchingLiveEta?.currentLocation || activeBus.nextStop}`}{" "}
                    •{" "}
                    <span className="ml-delay-meta">
                      {predictedDelay > 0
                        ? `+${predictedDelay} min delay`
                        : "0 min delay"}
                    </span>
                  </p>
                  <div className="stat-action-row ml-stat-actions">
                    <button
                      type="button"
                      className="pill-action-btn mint-pill"
                      onClick={() => go("Live Tracking")}
                    >
                      <span>
                        {mlLoading
                          ? "Predicting..."
                          : `${mlPrediction ? predictedEta : (matchingLiveEta?.etaMinutes ?? predictedEta)} mins ETA`}
                      </span>
                      <ChevronRight size={13} />
                    </button>
                    <button
                      type="button"
                      className="ml-refresh-btn"
                      onClick={() => setMlRefreshTick((t) => t + 1)}
                      title={
                        mlLoading
                          ? "Syncing ML prediction..."
                          : mlPrediction?.isFallback
                            ? "Offline estimate (click to retry ML service)"
                            : mlPrediction
                              ? "Live ML prediction (click to refresh)"
                              : "Estimated ETA (click to refresh)"
                      }
                      aria-label="Refresh ETA prediction"
                    >
                      <RefreshCw size={12} className={mlLoading ? "spin-icon" : ""} />
                      <span>
                        {mlLoading
                          ? "ML Syncing..."
                          : !mlPrediction
                            ? "Est. ETA"
                            : mlPrediction.isFallback
                              ? "Offline Est."
                              : "ML Live"}
                      </span>
                    </button>
                  </div>
                </div>

                {/* 2. My Routes */}
                <div className="student-stat-card card-purple">
                  <div className="stat-card-top">
                    <div className="stat-icon-wrapper purple-bg">
                      <GitBranch size={22} color="#7c3aed" />
                    </div>
                    <span className="stat-label">My Routes</span>
                  </div>
                  <h3 className="stat-main-title">2 Active</h3>
                  <p className="stat-subtext">A & B</p>
                  <div className="stat-action-row">
                    <button
                      type="button"
                      className="link-action-btn"
                      onClick={() => go("My Routes")}
                    >
                      <span>View Routes</span>
                      <ChevronRight size={13} />
                    </button>
                  </div>
                </div>

                {/* 4. Unread Notifications */}
                <div className="student-stat-card card-peach">
                  <div className="stat-card-top">
                    <div className="stat-icon-wrapper peach-bg">
                      <Bell size={22} color="#ea580c" />
                    </div>
                    <span className="stat-label">Unread Notifications</span>
                    <button
                      type="button"
                      className="stat-top-link"
                      onClick={() => go("Notifications")}
                    >
                      Manage →
                    </button>
                  </div>
                  <h3 className="stat-main-title">{unreadCount} New</h3>
                  <p className="stat-subtext">Bus delay, maintenance</p>
                  <div className="stat-action-row">
                    <button
                      type="button"
                      className="link-action-btn"
                      onClick={() => go("Notifications")}
                    >
                      <span>View All</span>
                      <ChevronRight size={13} />
                    </button>
                  </div>
                </div>
              </section>

              {/* Middle Section: Live Bus Tracking (Left) + Upcoming Buses & Notifications (Right) */}
              <div className="student-middle-grid">
                {/* Left (65% width): Live Bus Tracking Map */}
                <div className="middle-left-panel">
                  <div className="panel-white-card">
                    <div className="panel-header-row">
                      <div className="panel-header-title">
                        <div className="panel-title-icon-box">
                          <Bus size={18} color="#ffffff" />
                        </div>
                        <div>
                          <h4>Live Bus Tracking</h4>
                          <p>Track your bus in real-time</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        className="panel-view-all-link"
                        onClick={() => go("Live Tracking")}
                      >
                        View All Buses →
                      </button>
                    </div>

                    <LiveLeafletMap
                      routeId={selectedRouteId}
                      onRouteChange={setSelectedRouteId}
                      height="415px"
                    />
                  </div>
                </div>

                {/* Right (35% width): Upcoming Buses + Recent Notifications */}
                <div className="middle-right-panel">
                  {/* Card 1: Upcoming Buses */}
                  <div className="panel-white-card upcoming-card">
                    <div className="panel-header-row">
                      <div className="panel-simple-title">
                        <Clock size={16} color="#005A50" />
                        <h4>Upcoming Buses</h4>
                      </div>
                      <button
                        type="button"
                        className="panel-view-all-link"
                        onClick={() => go("My Routes")}
                      >
                        View All →
                      </button>
                    </div>

                    <div className="upcoming-bus-list">
                      <div
                        className="upcoming-bus-item"
                        style={{ cursor: "pointer" }}
                        onClick={() => {
                          setSelectedBus(1);
                          setSelectedRouteId(1);
                          go("Live Tracking");
                        }}
                      >
                        <div className="route-circle-badge circle-green">A</div>
                        <div className="upcoming-item-details">
                          <div className="upcoming-item-top">
                            <strong>Route A</strong>
                            <span className="route-path-text">(City → CDGI Main Gate)</span>
                          </div>
                          <div className="upcoming-time-pills">
                            <span>8:10 AM</span>
                            <span>9:20 AM</span>
                            <span>11:30 AM</span>
                          </div>
                        </div>
                        <ChevronRight size={15} className="item-arrow" />
                      </div>

                      <div
                        className="upcoming-bus-item"
                        style={{ cursor: "pointer" }}
                        onClick={() => {
                          setSelectedBus(2);
                          setSelectedRouteId(2);
                          go("Live Tracking");
                        }}
                      >
                        <div className="route-circle-badge circle-blue">B</div>
                        <div className="upcoming-item-details">
                          <div className="upcoming-item-top">
                            <strong>Route B</strong>
                            <span className="route-path-text">(Hostels → Academic Block)</span>
                          </div>
                          <div className="upcoming-time-pills">
                            <span>8:25 AM</span>
                            <span>10:15 AM</span>
                            <span>12:40 PM</span>
                          </div>
                        </div>
                        <ChevronRight size={15} className="item-arrow" />
                      </div>
                    </div>

                    <button
                      type="button"
                      className="view-all-routes-btn"
                      onClick={() => go("My Routes")}
                    >
                      <GitBranch size={16} />
                      <span>View All Routes</span>
                    </button>
                  </div>

                  {/* Card 2: Recent Notifications */}
                  <div className="panel-white-card notifications-card">
                    <div className="panel-header-row">
                      <div className="panel-simple-title">
                        <Clock size={16} color="#005A50" />
                        <h4>Recent Notifications</h4>
                      </div>
                      <button
                        type="button"
                        className="panel-view-all-link"
                        onClick={() => go("Notifications")}
                      >
                        View All →
                      </button>
                    </div>

                    <div className="recent-notif-list">
                      {notifications.map((notif) => (
                        <div
                          key={notif.id}
                          className="recent-notif-item"
                          style={{ cursor: "pointer", opacity: notif.unread ? 1 : 0.72 }}
                          onClick={() => {
                            markNotificationRead(notif.id);
                            go("Notifications");
                          }}
                        >
                          <div className={`notif-icon-circle ${notif.iconColor}`}>
                            {notif.letter}
                          </div>
                          <div className="recent-notif-details">
                            <strong>{notif.title}</strong>
                            <p>{notif.desc}</p>
                          </div>
                          <ChevronRight size={14} className="item-arrow" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Section: Quick Actions + Promo Card */}
              <div className="student-bottom-grid">
                {/* 1. Quick Actions */}
                <div className="panel-white-card bottom-card-quick">
                  <div className="panel-header-row">
                    <div className="panel-simple-title">
                      <Zap size={16} color="#005A50" />
                      <h4>Quick Actions</h4>
                    </div>
                  </div>

                  <div className="quick-actions-2x2">
                    <button
                      type="button"
                      className="quick-tile tile-mint"
                      onClick={() => go("Live Tracking")}
                    >
                      <Bus size={22} />
                      <span>Track Live Bus</span>
                    </button>

                    <button
                      type="button"
                      className="quick-tile tile-sky"
                      onClick={() => go("My Routes")}
                    >
                      <GitBranch size={22} />
                      <span>View My Routes</span>
                    </button>

                    <button
                      type="button"
                      className="quick-tile tile-peach"
                      onClick={() => go("Notifications")}
                    >
                      <Bell size={22} />
                      <span>Notifications</span>
                    </button>

                    <button
                      type="button"
                      className="quick-tile tile-purple"
                      onClick={() => go("Live Tracking")}
                    >
                      <MapIcon size={22} />
                      <span>Campus Map</span>
                    </button>
                  </div>
                </div>

                {/* 2. Promo Banner Card */}
                <div className="panel-white-card bottom-card-promo">
                  <div className="promo-bus-photo-wrapper">
                    <img
                      src="/assets/cdgi-formal-gate-bus.jpg"
                      alt="CDGI Green Bus"
                      className="promo-bus-image"
                      onError={(e) => {
                        e.target.src = "/assets/cdgi-gate-hd.jpg";
                      }}
                    />
                    <div className="promo-script-header">
                      <em>Safe Ride</em>
                      <span>Happy Campus!</span>
                    </div>
                    <div className="promo-bus-badge">
                      <Bus size={18} color="#005A50" />
                    </div>
                  </div>

                  <div className="promo-quote-body">
                    <p>"Because every journey brings you closer to your dreams."</p>
                    <div className="promo-footer-brand">
                      <span>CampusRide</span>
                      <span className="divider">|</span>
                      <span>CDGI</span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Subpage: Live Tracking */}
          {page === "Live Tracking" && (
            <div className="subpage-container">
              <div className="subpage-header">
                <h2>📍 Live Transit Map & Radar</h2>
                <button type="button" className="subpage-back-btn" onClick={() => go("Dashboard")}>
                  ← Back to Dashboard
                </button>
              </div>
              <div className="panel-white-card" style={{ padding: "16px" }}>
                <LiveLeafletMap
                  routeId={selectedRouteId}
                  onRouteChange={setSelectedRouteId}
                  height="520px"
                />
              </div>
            </div>
          )}

          {/* Subpage: My Routes */}
          {page === "My Routes" && (
            <div className="subpage-container">
              <div className="subpage-header">
                <div>
                  <h2>🔀 Official CDGI Transit Routes ({routesList.length} Routes • 380+ Stops)</h2>
                  <p style={{ color: '#64748b', fontSize: '12.5px', margin: '4px 0 0' }}>
                    Connected to official transit database: Indore, Mhow, Dewas, Sanawad, Pithampur & Dhar
                  </p>
                </div>
                <button type="button" className="subpage-back-btn" onClick={() => go("Dashboard")}>
                  ← Back to Dashboard
                </button>
              </div>
              <div style={{ marginBottom: '14px' }}>
                <input
                  type="text"
                  value={routeFilter}
                  onChange={(e) => setRouteFilter(e.target.value)}
                  placeholder="Filter routes by name, origin, bus, or driver..."
                  style={{
                    width: '100%',
                    maxWidth: '420px',
                    padding: '10px 14px',
                    borderRadius: '10px',
                    border: '1px solid #cbd5e1',
                    fontSize: '13px'
                  }}
                />
              </div>
              <div className="subpage-routes-grid">
                {filteredRoutes.map((r) => (
                  <div key={r.id} className="panel-white-card" style={{ padding: "18px" }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span className="route-badge-pill">{r.busNumber}</span>
                        <h3 style={{ margin: 0, fontSize: '15px' }}>{r.routeName}</h3>
                      </div>
                      <span className="stops-count-pill">{r.totalStops} Stops</span>
                    </div>

                    <p style={{ color: "#005A50", fontWeight: 700, margin: '6px 0 2px', fontSize: '13px' }}>
                      Driver: {r.driverName}
                    </p>
                    <p style={{ color: "#64748b", fontSize: '12px', margin: '0 0 10px' }}>
                      <strong>Route:</strong> {r.origin} ➔ CDGI Main Gate (Arrival: 08:45 AM | Departure: 03:00 PM)
                    </p>

                    <button
                      type="button"
                      className="pill-action-btn mint-pill"
                      style={{ marginBottom: '10px' }}
                      onClick={() => {
                        setSelectedRouteId(r.id);
                        go("Live Tracking");
                      }}
                    >
                      <MapPin size={13} />
                      <span>Track Live</span>
                    </button>

                    <details style={{ marginTop: '10px', fontSize: '12px' }}>
                      <summary style={{ cursor: 'pointer', fontWeight: 700, color: '#005A50' }}>
                        View All {(r.stops || []).length} Stops & Pickup Timings ▾
                      </summary>
                      <div className="route-stops-scroll-list">
                        {(r.stops || []).map((st, i) => (
                          <div key={i} className="route-stop-row-item">
                            <span>{st.stopNumber || (i + 1)}. {st.name}</span>
                            <span className="stop-time-tag">{st.morningPickup || "08:00 AM"}</span>
                          </div>
                        ))}
                      </div>
                    </details>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Subpage: Notifications */}
          {page === "Notifications" && (
            <div className="subpage-container">
              <div className="subpage-header">
                <h2>🔔 Real-time Notifications & Alerts</h2>
                <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                  {unreadCount > 0 && (
                    <button type="button" className="subpage-back-btn" onClick={markAllNotificationsRead}>
                      Mark All Read ({unreadCount})
                    </button>
                  )}
                  <button type="button" className="subpage-back-btn" onClick={() => go("Dashboard")}>
                    ← Back to Dashboard
                  </button>
                </div>
              </div>
              <div className="panel-white-card" style={{ padding: "20px" }}>
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    onClick={() => markNotificationRead(n.id)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "14px",
                      padding: "12px 0",
                      borderBottom: "1px solid #f1f5f9",
                      cursor: "pointer",
                      opacity: n.unread ? 1 : 0.72
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div className={`notif-icon-circle ${n.iconColor}`}>{n.letter}</div>
                      <div>
                        <strong>{n.title}</strong>
                        <p style={{ fontSize: "12px", color: "#64748b" }}>{n.desc}</p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontSize: "11px", fontWeight: 700, color: n.unread ? "#ea580c" : "#059669" }}>
                        {n.unread ? "Unread" : "Read"}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteNotification(n.id);
                        }}
                        title="Delete notification"
                        style={{ background: 'transparent', border: 'none', color: '#dc2626', cursor: 'pointer', padding: '4px' }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Subpage: Settings */}
          {page === "Settings" && (
            <UnifiedSettings
              user={user}
              onLogout={onLogout}
              onUpdateUser={onUpdateUser}
              onBack={() => go("Dashboard")}
            />
          )}
        </main>
      </div>
    </div>
  );
}
