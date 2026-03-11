import React, { useState } from 'react';
import { TrendingDown, TrendingUp, AlertTriangle, Layers, Banknote, Calendar } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const DEMAND_DATA = [
  { month: 'Jan', baseline: 4000, aiForecast: 4200, actual: 4150 },
  { month: 'Feb', baseline: 3000, aiForecast: 3200, actual: 3100 },
  { month: 'Mar', baseline: 2000, aiForecast: 2500, actual: 2450 },
  { month: 'Apr', baseline: 2780, aiForecast: 3000, actual: null },
  { month: 'May', baseline: 1890, aiForecast: 2200, actual: null },
  { month: 'Jun', baseline: 2390, aiForecast: 2800, actual: null },
];

export default function PlanningInBox() {
  const [scenario, setScenario] = useState('Conservative');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="header-title">Planning in a Box</h1>
          <p className="text-sm">Strategic S&OP Operations & Demand Consensus for Alfagres</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <select 
            className="glass-card" 
            style={{ padding: '0.5rem 1rem', display: 'flex', color: 'white', border: '1px solid rgba(255,255,255,0.2)' }}
            value={scenario}
            onChange={(e) => setScenario(e.target.value)}
          >
            <option style={{color: 'black'}}>Conservative</option>
            <option style={{color: 'black'}}>Optimistic</option>
            <option style={{color: 'black'}}>Pessimistic</option>
          </select>
          <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Calendar size={18} />
            Run Consensus
          </button>
        </div>
      </header>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ background: 'rgba(59, 130, 246, 0.2)', padding: '0.75rem', borderRadius: '12px' }}>
              <Banknote color="#3b82f6" />
            </div>
            <span className="badge badge-green">Target: Improve 37%</span>
          </div>
          <div className="metric-value">
            -78.09% <span style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text-muted)' }}>EBITDA</span>
          </div>
          <p className="text-sm" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.5rem' }}>
            <TrendingUp size={14} className="metric-trend positive" /> +2.4% vs internal baseline
          </p>
        </div>

        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ background: 'rgba(239, 68, 68, 0.2)', padding: '0.75rem', borderRadius: '12px' }}>
              <Layers color="#ef4444" />
            </div>
          </div>
          <div className="metric-value">
            0.06% <span style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text-muted)' }}>Quick Ratio</span>
          </div>
          <p className="text-sm" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.5rem' }}>
            <TrendingDown size={14} className="metric-trend negative" /> Critical liquidity constraints
          </p>
        </div>
        
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '0.75rem', borderRadius: '12px' }}>
              <AlertTriangle color="#10b981" />
            </div>
            <span className="badge badge-red">High Risk</span>
          </div>
          <div className="metric-value">
            $24.5M <span style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text-muted)' }}>Immobilized Value</span>
          </div>
          <p className="text-sm" style={{ marginTop: '0.5rem' }}>
            Capital locked in overstock.
          </p>
        </div>
      </div>

      {/* Charts Section */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
        <div className="glass-card grid-col-span-2">
          <h3 className="header-title" style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Demand Consensus vs Actuals</h3>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={DEMAND_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="month" stroke="var(--text-muted)" />
                <YAxis stroke="var(--text-muted)" />
                <RechartsTooltip contentStyle={{ background: 'rgba(30, 41, 59, 0.9)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px' }} />
                <Line type="monotone" dataKey="actual" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} name="Actuals" />
                <Line type="monotone" dataKey="aiForecast" stroke="#3b82f6" strokeWidth={3} strokeDasharray="5 5" name="AI Forecast" />
                <Line type="monotone" dataKey="baseline" stroke="#ef4444" strokeWidth={2} name="Internal Baseline" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="glass-card text-sm" style={{ display: 'flex', flexDirection: 'column' }}>
          <h3 className="header-title" style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>S&OP Tuning Activity</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1, overflowY: 'auto' }}>
            {[1,2,3,4].map((i) => (
             <div key={i} style={{ padding: '0.75rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', borderLeft: '3px solid var(--primary)' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                 <strong style={{ color: 'var(--text-main)' }}>Manual Override</strong>
                 <span style={{ fontSize: '0.7rem' }}>2h ago</span>
               </div>
               <p>Adjusted Ceramic Format A forecast down by 5% due to capacity constraints.</p>
               <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.5rem' }}>
                 <span className="badge badge-blue">User: jdoe</span>
               </div>
             </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
