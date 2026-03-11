import React from 'react';
import { NavLink } from 'react-router-dom';
import { Lightbulb, Megaphone, Calendar, Wrench, Truck, Package, Undo2 } from 'lucide-react';

const TOP_MENU = [
  { name: 'Idea', icon: Lightbulb, path: '/idea' },
  { name: 'Marketing & Sales', icon: Megaphone, path: '/marketing' },
  { name: 'Plan', icon: Calendar, path: '/' },
  { name: 'Make', icon: Wrench, path: '/make' },
  { name: 'Source', icon: Truck, path: '/source' },
  { name: 'Deliver', icon: Package, path: '/deliver' },
  { name: 'Return', icon: Undo2, path: '/return' },
];

export default function TopNav() {
  return (
    <header className="glass-panel" style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 2rem',
      height: '64px',
      borderBottomLeftRadius: '0',
      borderBottomRightRadius: '0',
      borderTop: 'none',
      borderLeft: 'none',
      borderRight: 'none',
      zIndex: 10,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <div style={{ width: 32, height: 32, background: 'var(--primary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>A</div>
        <span style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.025em' }}>Alfagres <span className="text-gradient">S&OP System</span></span>
      </div>

      <nav style={{ display: 'flex', gap: '1rem', height: '100%' }}>
        {TOP_MENU.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: isActive ? 'var(--primary)' : 'var(--text-muted)',
              textDecoration: 'none',
              fontSize: '0.875rem',
              fontWeight: 500,
              padding: '0 1rem',
              borderBottom: isActive ? '2px solid var(--primary)' : '2px solid transparent',
              transition: 'all 0.2s ease',
            })}
          >
            <item.icon size={16} />
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }}></div>
      </div>
    </header>
  );
}
