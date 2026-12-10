import React, { useEffect, useRef, useState, useMemo } from 'react';
import 'leaflet/dist/leaflet.css';
import { Bus, MapPin, Play, Pause, Search, Layers, Compass, Navigation } from 'lucide-react';
import { CDGI_CAMPUS_COORDS, getStopCoordinates } from '../../utils/geoCoordinates';
import { CDGI_ROUTES, CDGI_ALL_STOPS } from '../../data/transitDatabase';
import './LiveLeafletMap.css';

const ROUTE_PALETTE = [
  '#005A50', '#F26A21', '#0284c7', '#7c3aed', '#db2777',
  '#059669', '#d97706', '#dc2626', '#0891b2', '#4f46e5',
  '#16a34a', '#ea580c', '#0369a1', '#9333ea', '#e11d48'
];

export function LiveLeafletMap({ 
  routeId = 1, 
  onRouteChange = null,
  onSelectStop = null, 
  height = '460px', 
  showControls = true 
}) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersLayerRef = useRef(null);
  const polylineLayerRef = useRef(null);
  const allBusesLayerRef = useRef(null);
  const busMarkerRef = useRef(null);
  const leafletLibRef = useRef(null);

  const [activeRouteId, setActiveRouteId] = useState(routeId);
  const [viewMode, setViewMode] = useState('single'); // 'single' or 'all'
  const [isSimulating, setIsSimulating] = useState(true);
  const [busProgress, setBusProgress] = useState(0.35);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);

  useEffect(() => {
    setActiveRouteId(routeId);
    setViewMode('single');
  }, [routeId]);

  const currentRoute = useMemo(() => {
    return CDGI_ROUTES.find(r => r.id === Number(activeRouteId)) || CDGI_ROUTES[0];
  }, [activeRouteId]);

  // Search filter across all 419 official database stops
  const filteredStops = useMemo(() => {
    if (!searchQuery || searchQuery.trim().length < 2) return [];
    const query = searchQuery.trim().toUpperCase();
    return CDGI_ALL_STOPS.filter(st => 
      st.stopName.toUpperCase().includes(query) ||
      st.routeName.toUpperCase().includes(query) ||
      st.busNumber.toUpperCase().includes(query)
    ).slice(0, 8);
  }, [searchQuery]);

  // 1. Initialize Leaflet Map (Browser-safe dynamic import)
  useEffect(() => {
    let isMounted = true;

    async function setupMap() {
      if (typeof window === 'undefined' || !mapContainerRef.current) return;

      try {
        const leafletModule = await import('leaflet');
        const L = leafletModule.default || leafletModule;
        leafletLibRef.current = L;

        if (!isMounted || !mapContainerRef.current) return;

        if (!mapInstanceRef.current) {
          const map = L.map(mapContainerRef.current, {
            center: CDGI_CAMPUS_COORDS,
            zoom: 12,
            zoomControl: false,
            attributionControl: false
          });

          L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19
          }).addTo(map);

          L.control.zoom({ position: 'topright' }).addTo(map);

          polylineLayerRef.current = L.layerGroup().addTo(map);
          markersLayerRef.current = L.layerGroup().addTo(map);
          allBusesLayerRef.current = L.layerGroup().addTo(map);

          mapInstanceRef.current = map;
          setMapLoaded(true);
        }
      } catch (err) {
        console.error('Leaflet load error:', err);
      }
    }

    setupMap();

    return () => {
      isMounted = false;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // 2. Render Polylines & Stops (Single Route Mode vs All 29 Routes Network Mode)
  useEffect(() => {
    const map = mapInstanceRef.current;
    const L = leafletLibRef.current;
    if (!map || !L || !markersLayerRef.current || !polylineLayerRef.current || !allBusesLayerRef.current) return;

    markersLayerRef.current.clearLayers();
    polylineLayerRef.current.clearLayers();
    allBusesLayerRef.current.clearLayers();
    busMarkerRef.current = null;

    // CDGI Campus Hub Marker (Permanent)
    const cdgiIconHtml = `
      <div class="leaflet-cdgi-campus-marker">
        <div class="marker-pulse"></div>
        <div class="marker-inner cdgi-hub">🎓</div>
        <div class="marker-callout">CDGI Main Gate</div>
      </div>
    `;
    const cdgiIcon = L.divIcon({
      className: 'custom-leaflet-div-icon',
      html: cdgiIconHtml,
      iconSize: [42, 42],
      iconAnchor: [21, 21]
    });
    const cdgiMarker = L.marker(CDGI_CAMPUS_COORDS, { icon: cdgiIcon, zIndexOffset: 2000 }).addTo(markersLayerRef.current);
    cdgiMarker.bindPopup(`
      <div class="leaflet-popup-card">
        <div class="popup-header" style="background:#005A50;color:#fff;">
          <strong>🎓 Chameli Devi Group of Institutions (CDGI)</strong>
        </div>
        <div class="popup-body">
          <p><strong>Location:</strong> Khandwa Road, Near Toll Naka, Indore</p>
          <p><strong>Fleet Hub:</strong> Central Terminal for all 29 Official Routes</p>
          <p><strong>Shift Arrival:</strong> 08:35 AM • <strong>Shift Departure:</strong> 04:30 PM</p>
        </div>
      </div>
    `);

    // MODE A: All 29 Routes Transit Network
    if (viewMode === 'all') {
      const allBounds = L.latLngBounds([]);
      allBounds.extend(CDGI_CAMPUS_COORDS);

      CDGI_ROUTES.forEach((route, rIdx) => {
        const color = ROUTE_PALETTE[rIdx % ROUTE_PALETTE.length];
        const routeStops = route.stops || [];
        const routeCoords = [];

        routeStops.forEach((st, sIdx) => {
          const coords = getStopCoordinates(st.name, sIdx, routeStops.length, route.id);
          routeCoords.push(coords);
          allBounds.extend(coords);

          // Plot key stops in network view (first stop, middle stop)
          if (sIdx === 0 || sIdx === Math.floor(routeStops.length / 2)) {
            const stopIconHtml = `
              <div class="leaflet-transit-stop-marker" style="background:${color};">
                <div class="stop-badge" style="background:#fff;color:${color};font-weight:700;">${st.stopNumber}</div>
              </div>
            `;
            const stopIcon = L.divIcon({
              className: 'custom-leaflet-div-icon',
              html: stopIconHtml,
              iconSize: [22, 22],
              iconAnchor: [11, 11]
            });
            const marker = L.marker(coords, { icon: stopIcon }).addTo(markersLayerRef.current);
            marker.bindPopup(`
              <div class="leaflet-popup-card">
                <div class="popup-header" style="background:${color};color:#fff;">
                  <strong>${route.routeName} • Stop #${st.stopNumber}</strong>
                </div>
                <div class="popup-body">
                  <p><strong>Stop Name:</strong> ${st.name}</p>
                  <p><strong>Bus:</strong> ${route.busNumber} • <strong>Driver:</strong> ${route.driverName}</p>
                  <p><strong>Morning Pickup:</strong> ${st.morningPickup} | <strong>Drop:</strong> ${st.eveningDropoff}</p>
                </div>
              </div>
            `);
          }
        });

        if (routeCoords.length > 1) {
          L.polyline(routeCoords, {
            color: color,
            weight: 3.5,
            opacity: 0.75,
            lineCap: 'round',
            lineJoin: 'round'
          }).addTo(polylineLayerRef.current);

          // Fleet Bus Marker along each route
          const busMidIndex = Math.floor(routeCoords.length * 0.4);
          const busCoord = routeCoords[busMidIndex] || routeCoords[0];
          const fleetBusHtml = `
            <div class="leaflet-network-bus-pill" style="border-color:${color};">
              <span class="bus-tiny-dot" style="background:${color};"></span>
              <strong>${route.busNumber}</strong>
            </div>
          `;
          const fleetBusIcon = L.divIcon({
            className: 'custom-leaflet-div-icon',
            html: fleetBusHtml,
            iconSize: [64, 22],
            iconAnchor: [32, 11]
          });
          const fleetBusMarker = L.marker(busCoord, { icon: fleetBusIcon }).addTo(allBusesLayerRef.current);
          fleetBusMarker.bindPopup(`
            <div class="leaflet-popup-card">
              <div class="popup-header" style="background:${color};color:#fff;">
                <strong>🚌 ${route.busNumber} (${route.routeName})</strong>
              </div>
              <div class="popup-body">
                <p><strong>Origin:</strong> ${route.origin} ➔ CDGI Main Gate</p>
                <p><strong>Pilot:</strong> ${route.driverName} (${route.driverPhone})</p>
                <p><strong>Total Stops:</strong> ${route.stops.length} Managed Boarding Points</p>
              </div>
            </div>
          `);
        }
      });

      if (allBounds.isValid()) {
        map.fitBounds(allBounds, { padding: [30, 30] });
      }
      return;
    }

    // MODE B: Single Active Route Focus Mode (with all individual numbered stops)
    const stops = currentRoute.stops || [];
    const latLngs = [];

    stops.forEach((st, idx) => {
      const coords = getStopCoordinates(st.name, idx, stops.length, currentRoute.id);
      latLngs.push(coords);

      const isCdgi = idx === stops.length - 1;
      if (isCdgi) return; // CDGI Hub already added

      const iconHtml = `
        <div class="leaflet-transit-stop-marker">
          <div class="stop-badge">${st.stopNumber}</div>
        </div>
      `;

      const customIcon = L.divIcon({
        className: 'custom-leaflet-div-icon',
        html: iconHtml,
        iconSize: [26, 26],
        iconAnchor: [13, 13]
      });

      const marker = L.marker(coords, { icon: customIcon }).addTo(markersLayerRef.current);

      const popupContent = `
        <div class="leaflet-popup-card">
          <div class="popup-header">
            <strong>Stop #${st.stopNumber}: ${st.name}</strong>
          </div>
          <div class="popup-body">
            <p><strong>Route:</strong> ${currentRoute.routeName} (${currentRoute.busNumber})</p>
            <p><strong>Driver:</strong> ${currentRoute.driverName} (${currentRoute.driverPhone})</p>
            <div class="popup-timings">
              <span>🌅 Morning Pickup: <b>${st.morningPickup}</b></span>
              <span>🌆 Evening Drop: <b>${st.eveningDropoff}</b></span>
            </div>
          </div>
        </div>
      `;
      marker.bindPopup(popupContent);

      if (onSelectStop) {
        marker.on('click', () => onSelectStop(st));
      }
    });

    if (latLngs.length > 1) {
      const polyline = L.polyline(latLngs, {
        color: '#005A50',
        weight: 5.5,
        opacity: 0.9,
        lineCap: 'round',
        lineJoin: 'round'
      }).addTo(polylineLayerRef.current);

      map.fitBounds(polyline.getBounds(), { padding: [40, 40] });
    }
  }, [activeRouteId, viewMode, mapLoaded]);

  // 3. Live Animated Bus GPS Marker (Single Route Mode)
  useEffect(() => {
    if (viewMode !== 'single') return;

    const map = mapInstanceRef.current;
    const L = leafletLibRef.current;
    if (!map || !L || !markersLayerRef.current) return;

    const stops = currentRoute.stops || [];
    if (stops.length < 2) return;

    const segmentCount = stops.length - 1;
    const virtualIndex = busProgress * segmentCount;
    const currentSegmentIndex = Math.min(Math.floor(virtualIndex), segmentCount - 1);
    const segmentFraction = virtualIndex - currentSegmentIndex;

    const p1 = getStopCoordinates(stops[currentSegmentIndex].name, currentSegmentIndex, stops.length, currentRoute.id);
    const p2 = getStopCoordinates(stops[currentSegmentIndex + 1].name, currentSegmentIndex + 1, stops.length, currentRoute.id);

    const busLat = p1[0] + (p2[0] - p1[0]) * segmentFraction;
    const busLng = p1[1] + (p2[1] - p1[1]) * segmentFraction;

    const nextStopName = stops[currentSegmentIndex + 1]?.name || 'CDGI Main Gate';

    const busIconHtml = `
      <div class="leaflet-live-bus-marker">
        <div class="bus-pulse-ring"></div>
        <div class="bus-badge-inner">🚌</div>
        <div class="bus-label-tag">${currentRoute.busNumber} • Live GPS</div>
      </div>
    `;

    const busDivIcon = L.divIcon({
      className: 'custom-bus-div-icon',
      html: busIconHtml,
      iconSize: [36, 36],
      iconAnchor: [18, 18]
    });

    if (!busMarkerRef.current) {
      busMarkerRef.current = L.marker([busLat, busLng], { icon: busDivIcon, zIndexOffset: 1500 }).addTo(markersLayerRef.current);
    } else {
      busMarkerRef.current.setLatLng([busLat, busLng]);
    }

    const busPopup = `
      <div class="leaflet-popup-card">
        <div class="popup-header" style="background:#005A50;color:#fff;">
          <strong>🚌 ${currentRoute.busNumber} • Real-Time GPS</strong>
        </div>
        <div class="popup-body">
          <p><strong>Route:</strong> ${currentRoute.routeName} (${currentRoute.origin} ➔ CDGI)</p>
          <p><strong>Driver:</strong> ${currentRoute.driverName} • ${currentRoute.driverPhone}</p>
          <p><strong>Approaching:</strong> <span style="color:#005A50;font-weight:700;">${nextStopName}</span></p>
          <p><strong>Live Speed:</strong> 42 km/h (Normal Corridors)</p>
          <p><strong>Status:</strong> <span style="color:#059669;font-weight:700;">● Active on Schedule</span></p>
        </div>
      </div>
    `;
    busMarkerRef.current.bindPopup(busPopup);
  }, [busProgress, activeRouteId, viewMode, mapLoaded]);

  // 4. Movement Simulation Loop
  useEffect(() => {
    if (!isSimulating || viewMode !== 'single') return;

    const interval = setInterval(() => {
      setBusProgress(prev => {
        const next = prev + 0.012;
        return next >= 1 ? 0.05 : next;
      });
    }, 1200);

    return () => clearInterval(interval);
  }, [isSimulating, viewMode]);

  const recenterCdgi = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo(CDGI_CAMPUS_COORDS, 14, { duration: 1.2 });
    }
  };

  const centerOnBus = () => {
    if (mapInstanceRef.current && busMarkerRef.current) {
      mapInstanceRef.current.flyTo(busMarkerRef.current.getLatLng(), 15, { duration: 1.2 });
    }
  };

  const handleSelectSearchStop = (st) => {
    const nextRouteId = Number(st.routeNumber) || 1;
    setSearchQuery('');
    setShowSearchResults(false);
    setViewMode('single');
    setActiveRouteId(nextRouteId);
    if (onRouteChange) {
      onRouteChange(nextRouteId);
    }

    setTimeout(() => {
      if (mapInstanceRef.current) {
        const coords = getStopCoordinates(st.stopName, 1, 10, st.routeNumber);
        mapInstanceRef.current.flyTo(coords, 15, { duration: 1.2 });
      }
    }, 200);
  };

  return (
    <div className="live-leaflet-map-wrapper" style={{ height }}>
      {showControls && (
        <div className="map-floating-ribbon">
          {/* View Mode Toggle */}
          <div className="map-view-toggle-pills">
            <button 
              type="button" 
              className={`view-pill-btn ${viewMode === 'single' ? 'active' : ''}`}
              onClick={() => setViewMode('single')}
            >
              <Bus size={13} />
              <span>Route Focus</span>
            </button>
            <button 
              type="button" 
              className={`view-pill-btn ${viewMode === 'all' ? 'active' : ''}`}
              onClick={() => setViewMode('all')}
            >
              <Layers size={13} />
              <span>All 29 Routes Network</span>
            </button>
          </div>

          {/* Route Dropdown (All 29 Routes available) */}
          {viewMode === 'single' && (
            <div className="ribbon-route-picker">
              <span className="ribbon-label">Route:</span>
              <select 
                value={activeRouteId} 
                onChange={(e) => {
                  const nextRouteId = Number(e.target.value);
                  setActiveRouteId(nextRouteId);
                  if (onRouteChange) {
                    onRouteChange(nextRouteId);
                  }
                }}
                className="ribbon-select"
              >
                {CDGI_ROUTES.map(r => (
                  <option key={r.id} value={r.id}>
                    {r.routeName}: {r.origin} ➔ CDGI ({r.busNumber}) • {r.stops.length} stops
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Map Search Box across 419 stops */}
          <div className="map-search-box-wrap">
            <Search size={13} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search 419 stops (e.g. Palasia, Bhawarkua)..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSearchResults(true);
              }}
              onFocus={() => setShowSearchResults(true)}
              className="map-search-input"
            />
            {showSearchResults && filteredStops.length > 0 && (
              <div className="map-search-dropdown-menu">
                {filteredStops.map(st => (
                  <div 
                    key={st.id} 
                    className="map-search-item"
                    onClick={() => handleSelectSearchStop(st)}
                  >
                    <strong>{st.stopName}</strong>
                    <small>{st.routeName} ({st.busNumber}) • Pickup: {st.morningPickup}</small>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Control Actions */}
          <div className="ribbon-actions">
            {viewMode === 'single' && (
              <button 
                type="button" 
                className="ribbon-btn"
                onClick={() => setIsSimulating(!isSimulating)}
                title={isSimulating ? 'Pause GPS tracking' : 'Resume live GPS tracking'}
              >
                {isSimulating ? <Pause size={13} /> : <Play size={13} />}
                <span>{isSimulating ? 'Live' : 'Paused'}</span>
              </button>
            )}

            {viewMode === 'single' && (
              <button type="button" className="ribbon-btn" onClick={centerOnBus} title="Center active bus">
                <Navigation size={13} />
                <span>Bus</span>
              </button>
            )}

            <button type="button" className="ribbon-btn highlight" onClick={recenterCdgi} title="Recenter to CDGI Campus">
              <Compass size={13} />
              <span>Campus</span>
            </button>
          </div>
        </div>
      )}

      {/* Map Canvas */}
      <div ref={mapContainerRef} className="leaflet-map-container" />

      {/* Bottom Live Telemetry Overlay Bar */}
      <div className="map-bottom-telemetry-badge">
        <span className="live-dot-pulse">●</span>
        <span>
          {viewMode === 'all' 
            ? `Active Network: 29 CDGI Transit Routes • 419 Indore Stops Plotted`
            : `${currentRoute.routeName} (${currentRoute.busNumber}) • Driver: ${currentRoute.driverName} (${currentRoute.driverPhone}) • ${currentRoute.stops.length} Stops`
          }
        </span>
      </div>
    </div>
  );
}

export default LiveLeafletMap;
