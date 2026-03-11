import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import TopNav from './components/TopNav';
import Sidebar from './components/Sidebar';

// Page placeholders
import PlanningInBox from './pages/PlanningInBox';
import PiDecision from './pages/PiDecision';
import PiSemantic from './pages/PiSemantic';
import PiUnify from './pages/PiUnify';
import PiShield from './pages/PiShield';

function DummyPage({ title }) {
  return (
    <div className="glass-card" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <h1 className="header-title text-gradient">{title}</h1>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <TopNav />
        <div className="main-wrapper">
          <Sidebar />
          <main className="content-area">
            <Routes>
              <Route path="/" element={<PlanningInBox />} />
              <Route path="/decision" element={<PiDecision />} />
              <Route path="/semantic" element={<PiSemantic />} />
              <Route path="/unify" element={<PiUnify />} />
              <Route path="/shield" element={<PiShield />} />
              <Route path="*" element={<DummyPage title="Work In Progress" />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
