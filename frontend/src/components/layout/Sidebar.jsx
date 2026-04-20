import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Zap, Settings, HelpCircle, ChevronLeft } from 'lucide-react';

const NAV_SECTIONS = [
  {
    label: 'Overview',
    items: [
      { to: '/',          icon: LayoutDashboard, label: 'Dashboard' },
    ]
  },
  {
    label: 'Analysis',
    items: [
      { to: '/prediction', icon: Zap,  label: 'Prediction' },
    ]
  },
  {
    label: 'System',
    items: [
      { to: '/settings', icon: Settings, label: 'Settings',  badge: null },
      { to: '/support',  icon: HelpCircle, label: 'Support', badge: '2' },
    ]
  },
];

const Sidebar = () => {
  return (
    <aside
      className="hidden md:flex flex-col flex-shrink-0 h-full"
      style={{
        width: '240px',
        background: 'var(--bg-sidebar)',
        borderRight: '1px solid var(--border)',
        position: 'sticky',
        top: 0,
        height: '100vh',
        overflowY: 'auto',
      }}
    >
      {/* Logo & Brand */}
      <div style={{ padding: '20px 16px 12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '34px', height: '34px', borderRadius: '10px',
              background: 'linear-gradient(135deg, #7c3aed, #4f46e5)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(124,58,237,0.4)',
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
              </svg>
            </div>
            <div>
              <div style={{ fontSize: '0.95rem', fontWeight: '700', color: '#f1f5f9', letterSpacing: '-0.01em' }}>
                IntelSys
              </div>
              <div style={{ fontSize: '0.65rem', color: '#475569', fontWeight: '500' }}>
                AI-Powered Platform
              </div>
            </div>
          </div>
          <button style={{
            width: '24px', height: '24px', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.08)',
            background: 'rgba(255,255,255,0.04)', cursor: 'pointer', display: 'flex',
            alignItems: 'center', justifyContent: 'center', color: '#475569',
          }}>
            <ChevronLeft size={13} />
          </button>
        </div>
      </div>

      {/* User Welcome */}
      <div style={{
        margin: '8px 12px 4px', padding: '14px',
        background: 'rgba(124,58,237,0.08)',
        border: '1px solid rgba(124,58,237,0.15)',
        borderRadius: '12px',
      }}>
        <div style={{ fontSize: '1.25rem', fontWeight: '800', color: '#f1f5f9', lineHeight: 1.2, letterSpacing: '-0.02em' }}>
          Welcome Back
        </div>
        <div style={{ fontSize: '1.05rem', fontWeight: '700', color: '#a78bfa', letterSpacing: '-0.02em' }}>
          Analyst
        </div>
        <div style={{ fontSize: '0.7rem', color: '#475569', marginTop: '6px', fontWeight: '500' }}>
          Last login: Today, 6:30 PM
        </div>
      </div>

      {/* Nav Sections */}
      <nav style={{ flex: 1, padding: '4px 8px' }}>
        {NAV_SECTIONS.map((section) => (
          <div key={section.label}>
            <div className="section-label">{section.label}</div>
            {section.items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
              >
                {({ isActive }) => (
                  <>
                    <item.icon size={16} style={{ color: isActive ? '#a78bfa' : '#475569', flexShrink: 0 }} />
                    <span style={{ flex: 1 }}>{item.label}</span>
                    {item.badge && (
                      <span style={{
                        fontSize: '0.65rem', fontWeight: '700', minWidth: '18px', height: '18px',
                        background: 'rgba(124,58,237,0.2)', color: '#a78bfa',
                        borderRadius: '99px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 5px',
                      }}>
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      {/* Bottom Help Card */}
      <div style={{ padding: '12px' }}>
        <div style={{
          background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '12px', padding: '14px',
        }}>
          <div style={{ fontSize: '0.8rem', fontWeight: '600', color: '#94a3b8', marginBottom: '4px' }}>Documentation</div>
          <div style={{ fontSize: '0.72rem', color: '#475569', marginBottom: '10px' }}>Explore the API reference and ML model docs.</div>
          <button style={{
            width: '100%', padding: '7px 0', borderRadius: '8px', fontSize: '0.75rem',
            fontWeight: '600', color: '#a78bfa', background: 'rgba(124,58,237,0.12)',
            border: '1px solid rgba(124,58,237,0.25)', cursor: 'pointer',
          }}>
            View Docs →
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
