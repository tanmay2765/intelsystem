import React, { useState } from 'react';
import { Activity, TrendingUp, Brain, MapPin } from 'lucide-react';
import axios from 'axios';
import { MapContainer, TileLayer } from 'react-leaflet';
import HeatmapLayer from '../components/map/HeatmapLayer';
import 'leaflet/dist/leaflet.css';

const mockHeatmapData = [
  [38.9072, -77.0369, 85], [38.8977, -77.0365, 95],
  [38.9102, -77.0450, 45], [38.8893, -77.0502, 30],
  [38.9000, -77.0100, 75], [40.7128, -74.0060, 95],
  [40.7200, -74.0100, 80], [40.7500, -73.9800, 60],
  [40.6500, -73.9500, 40],
];

const InputField = ({ label, value, onChange, placeholder }) => (
  <div>
    <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: '700', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>
      {label}
    </label>
    <input
      type="number"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="dark-input"
    />
  </div>
);

const Prediction = () => {
  const [formData, setFormData] = useState({ price_growth: '', demand: '', infra_score: '' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handlePredict = async () => {
    try {
      setLoading(true);
      setError(null);
      setResult(null);
      const res = await axios.post('/api/predict', {
        price_growth: parseFloat(formData.price_growth) || 0,
        demand:       parseFloat(formData.demand)       || 0,
        infra_score:  parseFloat(formData.infra_score)  || 0,
      });
      setResult(res.data.growth_score);
    } catch {
      setError('Failed to reach ML service. Verify the Python FastAPI microservice is running on port 8000.');
    } finally {
      setLoading(false);
    }
  };

  const scoreLevel  = result === null ? null : result > 75 ? 'high' : result > 40 ? 'moderate' : 'low';
  const scoreColor  = scoreLevel === 'high' ? '#ef4444' : scoreLevel === 'moderate' ? '#eab308' : '#22c55e';
  const scoreLabel  = scoreLevel === 'high' ? 'High Sprawl Risk' : scoreLevel === 'moderate' ? 'Moderate Growth' : 'Low Activity';
  const scoreBadge  = scoreLevel === 'high' ? 'badge-red' : scoreLevel === 'moderate' ? 'badge-yellow' : 'badge-green';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

      {/* Page Header */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
          <Brain size={14} color="#7c3aed" />
          <span style={{ fontSize: '0.72rem', color: '#475569', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.08em' }}>ML Inference Engine</span>
        </div>
        <h1 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: '800', letterSpacing: '-0.04em', color: '#f1f5f9', lineHeight: 1.1, margin: '0 0 6px' }}>
          Predictive Urban <span style={{ color: '#7c3aed' }}>Growth Model</span>
        </h1>
        <p style={{ fontSize: '0.85rem', color: '#475569', fontWeight: '400' }}>
          Run weighted linear inference on real estate factors to predict growth sprawl.
        </p>
      </div>

      {/* Main Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '20px', alignItems: 'start' }}>

        {/* Left Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

          {/* Inference Form Card */}
          <div className="glass-card" style={{ padding: '22px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <div className="icon-box" style={{ background: 'rgba(124,58,237,0.15)', border: '1px solid rgba(124,58,237,0.25)' }}>
                <Activity size={16} color="#a78bfa" />
              </div>
              <div>
                <div style={{ fontSize: '0.95rem', fontWeight: '700', color: '#f1f5f9' }}>Calculated Inference</div>
                <div style={{ fontSize: '0.72rem', color: '#475569' }}>Input local metrics (0–100 scales)</div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <InputField
                label="Price Growth"
                value={formData.price_growth}
                onChange={e => setFormData({ ...formData, price_growth: e.target.value })}
                placeholder="e.g. 75"
              />
              <InputField
                label="Demand Base"
                value={formData.demand}
                onChange={e => setFormData({ ...formData, demand: e.target.value })}
                placeholder="e.g. 80"
              />
              <InputField
                label="Infrastructure Score"
                value={formData.infra_score}
                onChange={e => setFormData({ ...formData, infra_score: e.target.value })}
                placeholder="e.g. 60"
              />
            </div>

            <button
              onClick={handlePredict}
              disabled={loading}
              className="accent-btn"
              style={{ width: '100%', marginTop: '20px', padding: '12px' }}
            >
              {loading ? '⟳ Processing Model…' : 'Predict Growth Target →'}
            </button>

            {error && <div className="alert-dark-error" style={{ marginTop: '14px' }}>{error}</div>}
          </div>

          {/* Result Card */}
          {result !== null && (
            <div className="glass-card" style={{
              padding: '22px',
              borderColor: `${scoreColor}30`,
              boxShadow: `0 0 28px ${scoreColor}15`,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <TrendingUp size={16} color={scoreColor} />
                  <span style={{ fontSize: '0.85rem', fontWeight: '600', color: '#94a3b8' }}>Prediction Result</span>
                </div>
                <span className={scoreBadge}>{scoreLabel}</span>
              </div>

              {/* Score Display */}
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '6px', marginBottom: '14px' }}>
                <span style={{
                  fontSize: '3.5rem', fontWeight: '900', lineHeight: 1,
                  letterSpacing: '-0.05em', color: scoreColor,
                  textShadow: `0 0 30px ${scoreColor}40`,
                }}>
                  {result}
                </span>
                <span style={{ fontSize: '1.2rem', color: '#475569', fontWeight: '600', marginBottom: '6px' }}>%</span>
              </div>

              {/* Progress Bar */}
              <div className="progress-bar-dark" style={{ marginBottom: '10px' }}>
                <div
                  className="progress-bar-fill"
                  style={{ width: `${result}%`, background: `linear-gradient(90deg, ${scoreColor}88, ${scoreColor})` }}
                />
              </div>

              {/* Scale Labels */}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', color: '#334155', fontWeight: '600' }}>
                <span>0 — Low</span>
                <span>40 — Moderate</span>
                <span>75 — High Risk</span>
                <span>100</span>
              </div>

              {/* Factor Summary */}
              <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ fontSize: '0.7rem', color: '#334155', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>Input Factors</div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {[
                    { label: 'Price Growth', value: formData.price_growth || '—', weight: '30%' },
                    { label: 'Demand',       value: formData.demand       || '—', weight: '50%' },
                    { label: 'Infra',        value: formData.infra_score  || '—', weight: '20%' },
                  ].map(f => (
                    <div key={f.label} style={{
                      flex: 1, minWidth: '80px', padding: '8px 10px',
                      background: 'rgba(255,255,255,0.03)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)',
                    }}>
                      <div style={{ fontSize: '0.65rem', color: '#334155', fontWeight: '600', textTransform: 'uppercase' }}>{f.label}</div>
                      <div style={{ fontSize: '1rem', fontWeight: '700', color: '#94a3b8', margin: '2px 0' }}>{f.value}</div>
                      <div style={{ fontSize: '0.62rem', color: '#475569' }}>weight {f.weight}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column — Heatmap */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MapPin size={14} color="#475569" />
            <span style={{ fontSize: '0.72rem', color: '#475569', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Growth Density Heatmap
            </span>
          </div>
          <div className="map-container-dark" style={{ height: '540px', position: 'relative' }}>
            <MapContainer
              center={[38.9072, -77.0369]}
              zoom={6}
              style={{ height: '100%', width: '100%', zIndex: 0 }}
            >
              <TileLayer
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                attribution="&copy; CARTO"
              />
              <HeatmapLayer points={mockHeatmapData} />
            </MapContainer>

            {/* Map Legend Overlay */}
            <div style={{
              position: 'absolute', bottom: '16px', right: '16px', zIndex: 1000,
              background: 'rgba(10,12,20,0.88)', backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px',
              padding: '14px 16px', minWidth: '160px',
              pointerEvents: 'none',
            }}>
              <div style={{ fontSize: '0.68rem', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '10px' }}>
                Growth Intensity
              </div>
              {[
                { color: '#ef4444', label: 'High  (80–100)' },
                { color: '#eab308', label: 'Moderate (60–80)' },
                { color: '#22c55e', label: 'Low  (0–60)' },
              ].map(({ color, label }) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '3px', background: color, boxShadow: `0 0 6px ${color}80` }} />
                  <span style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: '500' }}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Prediction;
