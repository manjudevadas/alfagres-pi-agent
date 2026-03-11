import React, { useState } from 'react';
import { Send, Bot, User, BrainCircuit, AlertCircle } from 'lucide-react';

export default function PiDecision() {
  const [messages, setMessages] = useState([
    { role: 'agent', content: 'Hello. I am your Pi Agent. I can help you evaluate scenarios to improve Alfagres EBITDA and optimize inventory. How can I assist you today?' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    const newMessages = [...messages, { role: 'user', content: input }];
    setMessages(newMessages);
    setInput('');
    
    // Simulate AI response
    setTimeout(() => {
      setMessages([...newMessages, { 
        role: 'agent', 
        content: `Based on your request regarding "${input}", Pi.Semantic logic suggests: \n1. Reallocate Category A stock from Soacha to Barranquilla.\n2. Reduce production on Kiln 4 to prevent overstock.\nEstimated impact: +1.2% Margin.` 
      }]);
    }, 1000);
  };

  return (
    <div style={{ display: 'flex', height: '100%', gap: '1.5rem' }}>
      {/* Chat Interface */}
      <div className="glass-card" style={{ flex: 2, display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.2)' }}>
          <h2 className="header-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><BrainCircuit className="text-gradient" /> Pi Agent (Prescriptive)</h2>
          <p className="text-sm">Natural language interface for complex reasoning & What-If evaluation</p>
        </div>
        
        <div style={{ flex: 1, padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {messages.map((msg, i) => (
            <div key={i} style={{ 
              display: 'flex', 
              gap: '1rem', 
              alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
              maxWidth: '80%'
            }}>
              {msg.role === 'agent' && <div style={{ background: 'var(--primary)', width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Bot size={18} /></div>}
              <div style={{ 
                background: msg.role === 'user' ? 'var(--primary)' : 'rgba(255,255,255,0.05)', 
                padding: '1rem', 
                borderRadius: '12px',
                borderTopRightRadius: msg.role === 'user' ? 0 : '12px',
                borderTopLeftRadius: msg.role === 'agent' ? 0 : '12px',
                border: msg.role === 'agent' ? '1px solid var(--glass-border)' : 'none'
              }}>
                <p style={{ whiteSpace: 'pre-line', lineHeight: '1.5' }}>{msg.content}</p>
              </div>
              {msg.role === 'user' && <div style={{ background: 'rgba(255,255,255,0.2)', width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><User size={18} /></div>}
            </div>
          ))}
        </div>

        <div style={{ padding: '1rem', borderTop: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.2)', display: 'flex', gap: '1rem' }}>
          <input 
            type="text" 
            placeholder="e.g. How do I decrease inventory by 10%?"
            style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '8px', padding: '0.75rem 1rem', color: 'white', outline: 'none' }}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <button className="btn-primary" style={{ padding: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={handleSend}>
            <Send size={20} />
          </button>
        </div>
      </div>

      {/* Intelligence Sidebar */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div className="glass-card">
          <h3 className="header-title" style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertCircle size={18} color="var(--warning)" /> Predictive Alerts
          </h3>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <li style={{ background: 'rgba(245, 158, 11, 0.1)', border: '1px solid rgba(245, 158, 11, 0.3)', padding: '0.75rem', borderRadius: '8px' }}>
              <p style={{ fontWeight: 600, color: 'var(--warning)', fontSize: '0.9rem' }}>Desupply Risk (18w)</p>
              <p className="text-sm">Kiln 2 scheduled maintenance conflicts with forecasted peak for Product XYZ.</p>
            </li>
            <li style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', padding: '0.75rem', borderRadius: '8px' }}>
              <p style={{ fontWeight: 600, color: 'var(--danger)', fontSize: '0.9rem' }}>Immobilized Capital</p>
              <p className="text-sm">Tail management identified 15 SKUs to liquidate. Action required.</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
