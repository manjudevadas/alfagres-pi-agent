import React from 'react';
import { Network, Factory, Box } from 'lucide-react';

export default function PiSemantic() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', height: '100%' }}>
       <header>
        <h1 className="header-title">Pi Semantic (Digital Twin)</h1>
        <p className="text-sm">Rough Cut Capacity Planning (RCCP) and Constraints Mapping</p>
      </header>

      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '2rem' }}>
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem', marginBottom: '1rem' }}>
            <Factory color="var(--secondary)" /> Plants
          </h3>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px' }}>
              <h4>Soacha Facility</h4>
              <p className="text-sm">Utilization: 85%</p>
              <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', marginTop: '0.5rem' }}>
                <div style={{ width: '85%', height: '100%', background: 'var(--success)', borderRadius: '4px' }}></div>
              </div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px' }}>
              <h4>Barranquilla Facility</h4>
              <p className="text-sm">Utilization: 92% (Constraint)</p>
              <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', marginTop: '0.5rem' }}>
                <div style={{ width: '92%', height: '100%', background: 'var(--warning)', borderRadius: '4px' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="glass-card grid-col-span-2">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem', marginBottom: '1rem' }}>
            <Network color="var(--primary)" /> Kiln Configuration Logic
          </h3>
          <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: '12px', padding: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '300px' }}>
             <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                <Box size={48} style={{ opacity: 0.5, marginBottom: '1rem' }} />
                <p>Digital Twin graph visualization mapping BOMs to physical constraints.</p>
                <p className="text-sm mt-2">Powered by Pi Semantic Engine</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
