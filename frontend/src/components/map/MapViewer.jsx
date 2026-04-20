import React from 'react';
import { MapContainer, TileLayer, Marker, Tooltip } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const createIcon = (color, glow) => new L.divIcon({
  className: 'custom-marker',
  html: `<div style="
    background-color:${color};
    width:14px; height:14px; border-radius:50%;
    border:2px solid rgba(255,255,255,0.2);
    box-shadow:0 0 10px ${glow}, 0 0 4px ${color};
  "></div>`,
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

const iconConfig = {
  OSINT:  createIcon('#3b82f6', 'rgba(59,130,246,0.6)'),
  HUMINT: createIcon('#ef4444', 'rgba(239,68,68,0.6)'),
  IMINT:  createIcon('#22c55e', 'rgba(34,197,94,0.6)'),
};

const MapViewer = ({ markers, loading }) => {
  if (loading) return (
    <div style={{
      height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: '#334155', fontSize: '0.85rem', flexDirection: 'column', gap: '10px',
    }}>
      <div style={{ width: '28px', height: '28px', borderRadius: '50%', border: '2px solid rgba(124,58,237,0.4)', borderTopColor: '#7c3aed', animation: 'spin 0.8s linear infinite' }} />
      Loading intel data…
    </div>
  );

  return (
    <MapContainer
      center={[38.9072, -77.0369]}
      zoom={3}
      style={{ height: '100%', width: '100%', zIndex: 0 }}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution="&copy; CARTO"
      />
      {markers.map((marker, index) => (
        <Marker
          key={marker._id || index}
          position={[marker.latitude, marker.longitude]}
          icon={iconConfig[marker.type] || iconConfig['OSINT']}
        >
          <Tooltip direction="top" offset={[0, -10]} opacity={1} className="!p-0 !border-0 !bg-transparent !shadow-none">
            <div style={{
              background: 'rgba(10,12,20,0.95)', backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px',
              overflow: 'hidden', width: '210px',
            }}>
              <div style={{
                padding: '8px 12px',
                background: 'rgba(124,58,237,0.1)',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
              }}>
                <span style={{
                  fontSize: '0.68rem', fontWeight: '700', textTransform: 'uppercase',
                  letterSpacing: '0.1em', color: '#a78bfa',
                }}>
                  {marker.type}
                </span>
              </div>
              <div style={{ padding: '10px 12px', fontSize: '0.75rem', color: '#64748b' }}>
                <p style={{ margin: '0 0 4px' }}>
                  <span style={{ color: '#475569' }}>Lat: </span>
                  <span style={{ color: '#94a3b8', fontWeight: '600' }}>{marker.latitude.toFixed(4)}</span>
                  <span style={{ color: '#475569', marginLeft: '8px' }}>Lng: </span>
                  <span style={{ color: '#94a3b8', fontWeight: '600' }}>{marker.longitude.toFixed(4)}</span>
                </p>
                {marker.metadata && Object.keys(marker.metadata).length > 0 && (
                  <div style={{ marginTop: '8px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '8px' }}>
                    {Object.entries(marker.metadata).map(([key, val]) => (
                      <p key={key} style={{ margin: '0 0 3px', fontSize: '0.72rem' }}>
                        <span style={{ color: '#475569', textTransform: 'capitalize' }}>{key}: </span>
                        <span style={{ color: '#94a3b8' }}>{String(val)}</span>
                      </p>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Tooltip>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default MapViewer;
