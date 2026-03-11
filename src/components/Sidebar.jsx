import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BrainCircuit, Network, Database, ShieldCheck } from 'lucide-react';

const SIDEBAR_MENU = [
  { name: 'Planning in a Box', icon: LayoutDashboard, path: '/' },
  { name: 'Pi Decision', icon: BrainCircuit, path: '/decision' },
  { name: 'Pi Semantic', icon: Network, path: '/semantic' },
  { name: 'Pi Unify', icon: Database, path: '/unify' },
  { name: 'Pi Shield', icon: ShieldCheck, path: '/shield' },
];

export default function Sidebar() {
  return (
    <aside className="glass-panel" style={{
      width: '260px',
      display: 'flex',
      flexDirection: 'column',
      padding: '1.5rem 1rem',
      gap: '0.5rem',
      borderRadius: '0',
      borderTop: 'none',
      borderBottom: 'none',
      borderLeft: 'none',
    }}>
      <div style={{ padding: '0 0.75rem 1rem', marginBottom: '1rem', borderBottom: '1px solid var(--glass-border)' }}>
        <h3 className="text-sm" style={{ letterSpacing: '0.05em', textTransform: 'uppercase' }}>Core Intelligence</h3>
      </div>
      
      {SIDEBAR_MENU.map((item) => (
        <NavLink
          key={item.name}
          to={item.path}
          style={({ isActive }) => ({
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.75rem 1rem',
            borderRadius: '8px',
            textDecoration: 'none',
            color: isActive ? 'var(--text-main)' : 'var(--text-muted)',
            background: isActive ? 'rgba(59, 130, 246, 0.15)' : 'transparent',
            fontWeight: isActive ? 600 : 500,
            transition: 'all 0.2s ease',
            border: isActive ? '1px solid rgba(59, 130, 246, 0.3)' : '1px solid transparent',
          })}
        >
          <item.icon size={18} color={item.path === '/' ? 'var(--primary)' : 'currentColor'} />
          {item.name}
        </NavLink>
      ))}

      <div style={{ marginTop: 'auto', padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
        <p className="text-sm">Environment</p>
        <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, fontSize: '0.875rem', marginTop: '0.25rem' }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--success)', display: 'inline-block' }}></span>
          Google Cloud Cortex
        </p>
      </div>
    </aside>
  );
}
