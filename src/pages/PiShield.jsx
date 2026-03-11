import React from 'react';
import { ShieldCheck, Lock, Users, Key } from 'lucide-react';

export default function PiShield() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', height: '100%' }}>
      <header>
        <h1 className="header-title">Pi Shield (Security & Governance)</h1>
        <p className="text-sm">Enterprise-grade security policies and role-based access control</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
        <div className="glass-card">
          <ShieldCheck size={32} color="var(--success)" style={{ marginBottom: '1rem' }} />
          <h3 style={{ marginBottom: '0.5rem' }}>Network Security</h3>
          <p className="text-sm text-muted">Active Site-to-Site VPN connected to SAP ECC.</p>
          <div style={{ marginTop: '1rem' }}>
            <span className="badge badge-green">Encrypted</span>
          </div>
        </div>

        <div className="glass-card">
          <Users size={32} color="var(--primary)" style={{ marginBottom: '1rem' }} />
          <h3 style={{ marginBottom: '0.5rem' }}>Access Governance</h3>
          <p className="text-sm text-muted">S&OP Steering Committee and Planner roles mapped.</p>
          <div style={{ marginTop: '1rem' }}>
            <span className="badge badge-blue">45 Active Roles</span>
          </div>
        </div>

        <div className="glass-card">
          <Lock size={32} color="var(--secondary)" style={{ marginBottom: '1rem' }} />
          <h3 style={{ marginBottom: '0.5rem' }}>Data Separation</h3>
          <p className="text-sm text-muted">Tenant data fully isolated on Google Cloud Architecture.</p>
          <div style={{ marginTop: '1rem' }}>
            <span className="badge badge-blue">Compliant</span>
          </div>
        </div>
      </div>

      <div className="glass-card" style={{ flex: 1 }}>
        <h3 className="header-title" style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Key size={20} color="var(--text-muted)" /> Recent Audit Logs
        </h3>
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--glass-border)', color: 'var(--text-muted)' }}>
              <th style={{ padding: '1rem' }}>Timestamp</th>
              <th style={{ padding: '1rem' }}>User</th>
              <th style={{ padding: '1rem' }}>Event</th>
              <th style={{ padding: '1rem' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {[1,2,3].map((i) => (
              <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>2026-03-10 14:0{i}:00</td>
                <td style={{ padding: '1rem' }}>system_admin</td>
                <td style={{ padding: '1rem' }}>VPN Certificate Renewal</td>
                <td style={{ padding: '1rem' }}><span className="badge badge-green">Success</span></td>
              </tr>
            ))}
            <tr>
                <td style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>2026-03-10 13:45:00</td>
                <td style={{ padding: '1rem' }}>jdoe_planner</td>
                <td style={{ padding: '1rem' }}>Manual Override on Segment A Forecast</td>
                <td style={{ padding: '1rem' }}><span className="badge badge-blue">Logged</span></td>
              </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
