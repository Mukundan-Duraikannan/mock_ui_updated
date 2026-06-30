import React from 'react';
import { PROJECTS, MILESTONES } from '../data/index.js';
import { healthBadge } from '../components/utils.jsx';

const STAGES = ['Draft', 'Management Approval', 'Project Created', 'Resources Assigned', 'Execution', 'QA', 'UAT', 'Go Live', 'Support', 'Closure'];
const CURRENT = 4;

export default function ProjectLifecycle() {
  return (
    <div className="fade-in">
      <div className="page-header">
        <h2>Project Lifecycle</h2>
        <p>Track project stages and approval workflow</p>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">NES-001 — HR AI Assistant</div>
          {healthBadge('green')}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 0, overflowX: 'auto', padding: '16px 0' }}>
          {STAGES.map((s, i) => (
            <React.Fragment key={s}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: '50%',
                  background: i < CURRENT ? 'var(--green)' : i === CURRENT ? 'var(--accent)' : 'var(--surface2)',
                  border: `2px solid ${i < CURRENT ? 'var(--green)' : i === CURRENT ? 'var(--accent)' : 'var(--border2)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, color: '#fff', fontWeight: 700,
                  boxShadow: i === CURRENT ? '0 0 16px rgba(59,130,246,.4)' : 'none',
                }}>
                  {i < CURRENT ? '✓' : i + 1}
                </div>
                <div style={{
                  fontSize: 10,
                  fontWeight: i === CURRENT ? 700 : 500,
                  color: i < CURRENT ? 'var(--green)' : i === CURRENT ? 'var(--accent)' : 'var(--text2)',
                  textAlign: 'center', maxWidth: 70,
                }}>
                  {s}
                </div>
              </div>
              {i < STAGES.length - 1 && (
                <div style={{ height: 2, flex: 1, minWidth: 20, background: i < CURRENT ? 'var(--green)' : 'var(--border2)', marginBottom: 16 }} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="grid-2">
        {/* Milestones */}
        <div className="card">
          <div className="card-header"><div className="card-title">Milestone Progress</div></div>
          {MILESTONES.map((m, i) => (
            <div key={i} className="milestone-row">
              <div style={{
                width: 10, height: 10, borderRadius: '50%',
                background: m.status === 'done' ? 'var(--green)' : m.status === 'active' ? 'var(--accent)' : 'var(--surface3)',
                border: `2px solid ${m.status === 'done' ? 'var(--green)' : m.status === 'active' ? 'var(--accent)' : 'var(--border2)'}`,
                flexShrink: 0,
              }} />
              <div className="milestone-name">{m.name}</div>
              <div style={{ width: 120 }}>
                <div className="progress-bar">
                  <div className="progress-fill" style={{
                    width: m.pct + '%',
                    background: m.status === 'done' ? 'var(--green)' : m.status === 'active' ? 'var(--accent)' : 'var(--surface3)',
                  }} />
                </div>
              </div>
              <div className="milestone-pct">{m.pct}%</div>
              <div style={{ fontSize: 11, color: 'var(--text2)', width: 80, textAlign: 'right' }}>{m.due}</div>
            </div>
          ))}
        </div>

        {/* All projects stage */}
        <div className="card">
          <div className="card-header"><div className="card-title">All Projects — Stage Overview</div></div>
          {PROJECTS.map(p => (
            <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
              <span style={{ fontFamily: 'monospace', fontSize: 11, color: 'var(--accent)', width: 70 }}>{p.id}</span>
              <div style={{ flex: 1, fontSize: 12, fontWeight: 500 }}>{p.name}</div>
              <span className="badge badge-blue" style={{ fontSize: 10 }}>
                {p.status === 'Active' ? 'Execution' : p.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
