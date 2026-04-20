import React, { useState, useEffect, useMemo } from 'react';
import { Database, Layers, RadioTower, Filter, RefreshCw, Clock } from 'lucide-react';
import MapViewer from '../components/map/MapViewer';
import axios from 'axios';

const FILTER_CONFIG = {
  OSINT:  { activeClass: 'active-blue',  label: 'OSINT' },
  HUMINT: { activeClass: 'active-red',   label: 'HUMINT' },
  IMINT:  { activeClass: 'active-green', label: 'IMINT' },
};

const StatCard = ({ title, value, icon: Icon, color, sub }) => (
  <div className="glass-card-hover" style={{ padding: '20px' }}>
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '14px' }}>
      <div className="icon-box" style={{ background: `${color}1a`, border: `1px solid ${color}30` }}>
        <Icon size={16} style={{ color }} />
      </div>
      <span style={{ fontSize: '0.68rem', color: '#334155', fontWeight: '600', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
        {title}
      </span>
    </div>
    <div className="stat-value" style={{ marginBottom: '4px' }}>{value}</div>
    {sub && <div style={{ fontSize: '0.72rem', color: '#475569', fontWeight: '500' }}>{sub}</div>}
  </div>
);

const Dashboard = () => {
  const [markers, setMarkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({ OSINT: true, HUMINT: true, IMINT: true });
  const [lastUpdated, setLastUpdated] = useState(new Date());

  useEffect(() => {
    const fetchMarkers = async () => {
      try {
        setError(null);
        const response = await axios.get('/api/get-markers');
        if (response.data?.success) {
          setMarkers(response.data.data);
          setLastUpdated(new Date());
        }
      } catch {
        setError('Failed to fetch intelligence data. Ensure the backend is active.');
      } finally {
        setLoading(false);
      }
    };
    fetchMarkers();
  }, []);

  const toggleFilter = (type) => setFilters(prev => ({ ...prev, [type]: !prev[type] }));
  const filteredMarkers = useMemo(() => markers.filter(m => filters[m.type] !== false), [markers, filters]);
  const activeSourcesCount = Object.values(filters).filter(Boolean).length;

  const getTimeSince = () => {
    const secs = Math.floor((Date.now() - lastUpdated) / 1000);
    if (secs < 60) return `${secs}s ago`;
    return `${Math.floor(secs / 60)}m ago`;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

      {/* Page Header */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <div className="glow-dot" />
            <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '500' }}>
              Last update: <strong style={{ color: '#94a3b8' }}>{getTimeSince()}</strong>
            </span>
          </div>
          <h1 style={{
            fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: '800',
            letterSpacing: '-0.04em', color: '#f1f5f9', lineHeight: 1.1, margin: 0,
          }}>
            Intelligence Fusion <span style={{ color: '#7c3aed' }}>Dashboard</span>
          </h1>
          <p style={{ fontSize: '0.85rem', color: '#475569', marginTop: '6px', fontWeight: '400' }}>
            Visualize and analyze OSINT, HUMINT and IMINT sources across all geo layers.
          </p>
        </div>

        {/* Filters */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '6px',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '12px', padding: '6px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', paddingRight: '6px', borderRight: '1px solid rgba(255,255,255,0.06)' }}>
            <Filter size={13} color="#334155" />
          </div>
          {Object.entries(FILTER_CONFIG).map(([type, { activeClass, label }]) => (
            <button
              key={type}
              onClick={() => toggleFilter(type)}
              className={`filter-chip ${filters[type] ? activeClass : ''}`}
            >
              {label}
            </button>
          ))}
          <button
            onClick={() => { setLoading(true); setError(null); axios.get('/api/get-markers').then(r => { if (r.data?.success) { setMarkers(r.data.data); setLastUpdated(new Date()); } }).catch(() => setError('Refresh failed')).finally(() => setLoading(false)); }}
            style={{
              marginLeft: '2px', padding: '6px 8px', borderRadius: '8px',
              background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(124,58,237,0.2)',
              cursor: 'pointer', display: 'flex', alignItems: 'center',
            }}
          >
            <RefreshCw size={13} color="#a78bfa" />
          </button>
        </div>
      </div>

      {/* Alerts */}
      {error && (
        <div className="alert-dark-error" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '1rem' }}>⚠️</span> {error}
        </div>
      )}
      {loading && !error && (
        <div className="alert-dark-info" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ animation: 'spin 1s linear infinite', display: 'inline-block', fontSize: '1rem' }}>⟳</span>
          Synchronizing with live intelligence layers…
        </div>
      )}

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
        <StatCard title="Total Markers"   value={markers.length}          icon={Database}    color="#7c3aed" sub="All ingested sources" />
        <StatCard title="Visible Markers" value={filteredMarkers.length}  icon={Layers}      color="#3b82f6" sub="After filter applied" />
        <StatCard title="Active Sources"  value={`${activeSourcesCount}/3`} icon={RadioTower} color="#22c55e" sub="Source layers enabled" />
      </div>

      {/* Map */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <Clock size={14} color="#475569" />
          <span style={{ fontSize: '0.72rem', color: '#475569', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Live Intel Map
          </span>
        </div>
        <div className="map-container-dark" style={{ height: '480px' }}>
          {!error && <MapViewer markers={filteredMarkers} loading={loading} />}
          {error && (
            <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#334155', fontSize: '0.9rem' }}>
              Map unavailable — backend offline
            </div>
          )}
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
