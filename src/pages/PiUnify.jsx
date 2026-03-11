import React from 'react';
import { Database, ArrowRight, Server, Cloud, Activity } from 'lucide-react';

export default function PiUnify() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', height: '100%' }}>
       <header>
        <h1 className="header-title">Pi Unify (Data Pipeline)</h1>
        <p className="text-sm">Bidirectional Synchronization: SAP ECC &lt;-&gt; Pi System of Intelligence</p>
      </header>
      
      <div className="glass-card" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
             <Activity color="var(--success)" /> Pipeline Health: Optimal
          </h3>
          <span className="badge badge-green">Sync Active</span>
        </div>

        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 4rem' }}>
          {/* SAP ECC Source */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', width: '250px' }}>
            <div style={{ background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.3)', width: 100, height: 100, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Server size={48} color="var(--primary)" />
            </div>
            <h4 style={{ margin: 0 }}>SAP ECC</h4>
            <div className="text-sm" style={{ textAlign: 'center' }}>
              <p>System of Record</p>
              <p>Masters & Transactional</p>
            </div>
          </div>

          {/* Integration Arrow */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, gap: '0.5rem' }}>
             <div style={{ background: 'rgba(255,255,255,0.05)', padding: '0.5rem 1rem', borderRadius: '16px', fontSize: '0.8rem', color: 'var(--success)' }}>
               124,530 rows / min
             </div>
             <div style={{ height: '4px', background: 'linear-gradient(90deg, var(--primary), var(--secondary))', width: '100%', position: 'relative' }}>
                <ArrowRight size={24} style={{ position: 'absolute', right: -12, top: -10, color: 'var(--secondary)' }} />
             </div>
             <p className="text-sm" style={{ marginTop: '0.5rem' }}>Google Cloud Cortex Framework / VPN</p>
          </div>

          {/* BigQuery / Pi Agent Target */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', width: '250px' }}>
             <div style={{ background: 'rgba(139, 92, 246, 0.1)', border: '1px solid rgba(139, 92, 246, 0.3)', width: 100, height: 100, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Database size={48} color="var(--secondary)" />
            </div>
            <h4 style={{ margin: 0 }}>Pi.Unify (BigQuery)</h4>
            <div className="text-sm" style={{ textAlign: 'center' }}>
              <p>Single Source of Truth</p>
              <p>AI-Ready Datasets</p>
            </div>
          </div>
        </div>

        {/* Integration Jobs */}
        <div style={{ marginTop: 'auto' }}>
           <h4 style={{ marginBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>Active Sync Jobs</h4>
           <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
              <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px' }}>
                <p style={{ fontWeight: 600 }}>Master Data (Product, Cust)</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem' }}>
                   <span className="text-sm">Frequency: Scheduled</span>
                   <span className="badge badge-green">Success</span>
                </div>
              </div>
              <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px' }}>
                <p style={{ fontWeight: 600 }}>Transactional (Sales, Stock)</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem' }}>
                   <span className="text-sm">Frequency: Real-time</span>
                   <span className="badge badge-green">Success</span>
                </div>
              </div>
              <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px' }}>
                <p style={{ fontWeight: 600 }}>Confirmed Plan Injection</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem' }}>
                   <span className="text-sm">Protocol: BAPI / IDOC</span>
                   <span className="badge badge-blue">Pending</span>
                </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
