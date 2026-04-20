import React from 'react';
import { useLocation } from 'react-router-dom';
import { Search, Bell } from 'lucide-react';

const BREADCRUMBS = {
  '/':          ['Overview', 'Dashboard'],
  '/prediction': ['Analysis', 'Prediction'],
};

const Navbar = () => {
  const location = useLocation();
  const crumbs = BREADCRUMBS[location.pathname] || ['Overview', 'Dashboard'];

  return (
    <header style={{
      height: '60px',
      display: 'flex',
      alignItems: 'center',
      padding: '0 24px',
      background: 'rgba(10,12,20,0.85)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
      position: 'sticky',
      top: 0,
      zIndex: 40,
      gap: '16px',
    }}>
      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1 }}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
        </svg>
        <span style={{ fontSize: '0.82rem', color: '#475569', fontWeight: '500' }}>{crumbs[0]}</span>
        <span style={{ color: '#334155', fontSize: '0.82rem' }}>/</span>
        <span style={{ fontSize: '0.9rem', color: '#f1f5f9', fontWeight: '700' }}>{crumbs[1]}</span>
      </div>

      {/* Search Bar */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '8px',
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: '10px', padding: '7px 14px', minWidth: '220px',
      }}>
        <Search size={14} color="#475569" />
        <input
          type="text"
          placeholder="Search..."
          style={{
            background: 'transparent', border: 'none', outline: 'none',
            color: '#94a3b8', fontSize: '0.8rem', width: '100%', fontFamily: 'inherit',
          }}
        />
        <kbd style={{
          fontSize: '0.65rem', color: '#334155', background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.08)', borderRadius: '4px', padding: '1px 5px',
        }}>⌘K</kbd>
      </div>

      {/* Bell */}
      <button style={{
        width: '36px', height: '36px', borderRadius: '10px',
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer', position: 'relative',
      }}>
        <Bell size={15} color="#64748b" />
        <span style={{
          position: 'absolute', top: '7px', right: '7px',
          width: '7px', height: '7px', borderRadius: '50%',
          background: '#7c3aed', border: '1.5px solid #0a0c14',
        }} />
      </button>

      {/* Avatar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: '600', color: '#f1f5f9' }}>Admin User</div>
          <div style={{ fontSize: '0.68rem', color: '#475569' }}>Analyst</div>
        </div>
        <div style={{
          width: '36px', height: '36px', borderRadius: '50%',
          background: 'linear-gradient(135deg, #7c3aed, #4f46e5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '0.8rem', fontWeight: '700', color: 'white',
          border: '2px solid rgba(124,58,237,0.4)',
          flexShrink: 0, cursor: 'pointer',
        }}>
          AU
        </div>
      </div>
    </header>
  );
};

export default Navbar;
