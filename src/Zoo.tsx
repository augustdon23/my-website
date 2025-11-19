import React, { useState, useEffect } from 'react';
import { Play, Pause, AlertCircle, Zap, MapPin } from 'lucide-react';
import './zoo.css';

interface Vehicle {
  id: number;
  name: string;
  active: boolean;
  speed: number;
  position: number;
  route: string;
  status: string;
  color: string;
}

interface Zone {
  name: string;
  position: { x: number; y: number };
  color: string;
}

interface RoutePoint {
  x: number;
  y: number;
  name: string;
}

const ZooTourManager: React.FC = () => {
  const [systemActive, setSystemActive] = useState(true);
  const [vehicles, setVehicles] = useState<Vehicle[]>([
    { id: 1, name: 'Red', active: true, speed: 10, position: 0, route: 'full', status: 'normal', color: '#ef4444' },
    { id: 2, name: 'Blue', active: true, speed: 10, position: 33, route: 'full', status: 'normal', color: '#3b82f6' },
    { id: 3, name: 'Green', active: false, speed: 0, position: 66, route: 'express', status: 'stopped', color: '#10b981' }
  ]);

  const zones: Zone[] = [
    { name: 'Entrance', position: { x: 10, y: 85 }, color: '#8b5cf6' },
    { name: 'Savanna', position: { x: 15, y: 35 }, color: '#f59e0b' },
    { name: 'Rainforest', position: { x: 50, y: 15 }, color: '#10b981' },
    { name: 'Arctic Zone', position: { x:85, y: 45 }, color: '#3b82f6' },
    { name: 'Gift Shop', position: { x: 15, y: 72 }, color: '#ec4899' }
  ];

  const routes: { [key: string]: RoutePoint[] } = {
    full: [
      { x: 10, y: 85, name: 'Entrance' },
      { x: 15, y: 72, name: 'Gift Shop' },
      { x: 15, y: 35, name: 'Savanna' },
      { x: 50, y: 15, name: 'Rainforest' },
      { x: 85, y: 45, name: 'Arctic' },
      { x: 10, y: 85, name: 'Entrance' }
    ],
    express: [
      { x: 10, y: 85, name: 'Entrance' },
      { x: 15, y: 35, name: 'Savanna' },
      { x: 50, y: 15, name: 'Rainforest' },
      { x: 10, y: 85, name: 'Entrance' }
    ]
  };

  const checkCollision = (v1: Vehicle, v2: Vehicle): boolean => {
    if (v1.id === v2.id) return false;
    if (v1.active && v2.active) return false;
    if (!v1.active && !v2.active) return false;

    const coords1 = getVehicleCoords(v1);
    const coords2 = getVehicleCoords(v2);

    const distance = Math.sqrt(
      Math.pow(coords1.x - coords2.x, 2) +
      Math.pow(coords1.y - coords2.y, 2)
    );

    return distance < 5;
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setVehicles(prev =>
        prev.map(v => {
          if (!v.active || !systemActive) return v;

          const newPosition = (v.position + 0.5) % 100;

          const wouldCollide = prev.some(
            other => !other.active && checkCollision({ ...v, position: newPosition }, other)
          );

          if (wouldCollide) {
            return { ...v, status: 'warning' };
          }

          return { ...v, position: newPosition, status: 'normal' };
        })
      );
    }, 100);

    return () => clearInterval(interval);
  }, [systemActive]);

  const toggleSystem = () => {
    setSystemActive(!systemActive);
    if (systemActive) {
      setVehicles(prev => prev.map(v => ({ ...v, active: true, speed: 10, status: 'normal' })));
    }
  };

  const toggleVehicle = (id: number) => {
    setVehicles(prev =>
      prev.map(v =>
        v.id === id
          ? {
              ...v,
              active: !v.active,
              speed: !v.active ? 10 : 0,
              status: !v.active ? 'normal' : 'stopped'
            }
          : v
      )
    );
  };

  const changeRoute = (id: number, newRoute: string) => {
    setVehicles(prev =>
      prev.map(v => {
        if (v.id !== id) return v;
  
        const currentCoords = getVehicleCoords(v);
        const newRoutePoints = routes[newRoute];
  
        const totalDistance = newRoutePoints.reduce((sum, point, i) => {
          if (i === 0) return sum;
          return sum + getDistance(newRoutePoints[i - 1], point);
        }, 0);
  
        let closestDistance = Infinity;
        let distanceAlongNewRoute = 0;
        let accumulated = 0;
  
        for (let i = 1; i < newRoutePoints.length; i++) {
          const p1 = newRoutePoints[i - 1];
          const p2 = newRoutePoints[i];
  
          const segLength = getDistance(p1, p2);
          const t = Math.max(
            0,
            Math.min(
              1,
              ((currentCoords.x - p1.x) * (p2.x - p1.x) +
                (currentCoords.y - p1.y) * (p2.y - p1.y)) /
                Math.pow(segLength, 2)
            )
          );
  
          const projX = p1.x + (p2.x - p1.x) * t;
          const projY = p1.y + (p2.y - p1.y) * t;
          const distToSegment = Math.sqrt(
            Math.pow(projX - currentCoords.x, 2) +
              Math.pow(projY - currentCoords.y, 2)
          );

          if (distToSegment < closestDistance) {
            closestDistance = distToSegment;
            distanceAlongNewRoute = accumulated + segLength * t;
          }
  
          accumulated += segLength;
        }

        const newPosition = (distanceAlongNewRoute / totalDistance) * 100;
 
        return {
          ...v,
          route: newRoute,
          position: newPosition,
          status: 'normal'
        };
      })
    );
  };
  

  const getDistance = (p1: RoutePoint, p2: RoutePoint): number =>
    Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));

  const getVehicleCoords = (vehicle: Vehicle): { x: number; y: number } => {
    const route = routes[vehicle.route];

    const totalDistance = route.reduce((sum, point, i) => {
      if (i === 0) return sum;
      return sum + getDistance(route[i - 1], point);
    }, 0);

    const distanceTraveled = (vehicle.position / 100) * totalDistance;

    let accumulated = 0;
    for (let i = 1; i < route.length; i++) {
      const segmentDist = getDistance(route[i - 1], route[i]);
      if (accumulated + segmentDist >= distanceTraveled) {
        const progress = (distanceTraveled - accumulated) / segmentDist;
        const current = route[i - 1];
        const next = route[i];
        return {
          x: current.x + (next.x - current.x) * progress,
          y: current.y + (next.y - current.y) * progress
        };
      }
      accumulated += segmentDist;
    }

    return route[route.length - 1];
  };

  const activeVehicles = vehicles.filter(v => v.active).length;

  return (
    <div className="zoo-tour-container">
      <div className="zoo-tour-content">
        <div className="zoo-header">
          <div>
            <h1 className="zoo-title">
              Zoo Tour Command Center
            </h1>
          </div>
          <button
            onClick={toggleSystem}
            className={`system-button ${systemActive ? 'system-stop' : 'system-start'}`}
          >
            {systemActive ? <Pause size={22} /> : <Play size={22} />}
            {systemActive ? 'STOP Alll' : 'START All'}
          </button>
        </div>
      

        <div className="status-grid">
          <div className="status-card">
            <div className="status-label">SYSTEM</div>
            <div className={`status-value ${systemActive ? 'status-active' : 'status-inactive'}`}>
              {systemActive ? '● ACTIVE' : '● OFFLINE'}
            </div>
          </div>
          <div className="status-card">
            <div className="status-label">VEHICLES</div>
            <div className="status-value status-blue">
              {activeVehicles} / {vehicles.length}
            </div>
          </div>
        </div>

        <div className="main-grid">
          <div className="map-container">
            <div className="map-header">
              <h2 className="map-title">
                <MapPin size={20} className="icon-emerald" />
                Park Map
              </h2>
              <div className="route-legend">
                <div className="legend-item">
                  <div className="legend-dot legend-blue"></div>
                  <span>Full Tour</span>
                </div>
                <div className="legend-item">
                  <div className="legend-dot legend-purple"></div>
                  <span>Express</span>
                </div>
              </div>
            </div>

            <div className="map-view">
              <svg className="routes-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path
                  d={`M ${routes.full.map(p => `${p.x},${p.y}`).join(' L ')}`}
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                  opacity="0.8"
                />
                <path
                  d={`M ${routes.express.map(p => `${p.x},${p.y}`).join(' L ')}`}
                  fill="none"
                  stroke="#a855f7"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                  opacity="0.8"
                />
              </svg>

              {zones.map((zone, i) => (
                <div
                  key={i}
                  className="zone"
                  style={{ left: `${zone.position.x}%`, top: `${zone.position.y}%` }}
                >
                  <div className="zone-content">
                    <div className="zone-circle" style={{ backgroundColor: zone.color }}>
                      <div className="zone-label">{zone.name}</div>
                    </div>
                  </div>
                </div>
              ))}

              {vehicles.map(vehicle => {
                const coords = getVehicleCoords(vehicle);
                return (
                  <div
                    key={vehicle.id}
                    className="vehicle"
                    style={{ left: `${coords.x}%`, top: `${coords.y}%` }}
                  >
                    <div className="vehicle-wrapper">
                      <div
                        className={`vehicle-dot ${vehicle.active ? 'vehicle-pulse' : ''}`}
                        style={{ backgroundColor: vehicle.color }}
                      ></div>
                      <div className="vehicle-label">{vehicle.name}</div>
                      {!vehicle.active && (
                        <div className="vehicle-stopped-badge">STOPPED</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="controls-panel">
            {vehicles.map(vehicle => (
              <div key={vehicle.id} className="vehicle-card">
                <div className="vehicle-card-header">
                  <div className="vehicle-info">
                    <div
                      className="vehicle-color-dot"
                      style={{ backgroundColor: vehicle.color }}
                    ></div>
                    <div>
                      <h3 className="vehicle-name">{vehicle.name}</h3>
                      <div className={`vehicle-status vehicle-status-${vehicle.status}`}>
                        ● {vehicle.status.toUpperCase()}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={e => {
                      e.stopPropagation();
                      toggleVehicle(vehicle.id);
                    }}
                    disabled={!systemActive}
                    className={`toggle-button ${
                      vehicle.active ? 'toggle-stop' : 'toggle-start'
                    }`}
                  >
                    {vehicle.active ? <Pause size={18} /> : <Play size={18} />}
                  </button>
                </div>

                <div className="vehicle-details">
                  

                  <div className="route-selector">
                    <label className="route-label">ROUTE SELECTION:</label>
                    <select
                      value={vehicle.route}
                      onChange={e => {
                        e.stopPropagation();
                        changeRoute(vehicle.id, e.target.value);
                      }}
                      disabled={!systemActive || vehicle.active}
                      className="route-select"
                    >
                      <option value="full">Full Tour 🔵(5 stops)</option>
                      <option value="express">Express 🟣(3 stops)</option>
                    </select>
                    {vehicle.active && (
                      <p className="route-warning">Stop vehicle to change route</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ZooTourManager;