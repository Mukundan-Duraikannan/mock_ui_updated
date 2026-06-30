import React from 'react';
import { EMPLOYEES } from '../data/index.js';

export default function BenchManagement() {
  const bench = EMPLOYEES.filter(e => e.status === 'Bench');

  const suggestions = [
    { emp: 'Divya Singh',  skills: 'Docker, K8s, Azure',      reason: 'PRE-005 needs infra setup — ideal fit',          match: 94 },
    { emp: 'Karthik Nair', skills: 'Python, Spark, Azure ML', reason: 'INT-003 analytics module needs a data engineer',  match: 87 },
  ];

  return (
    <div className="fade-in">
      <div className="page-header">
        <h2>Bench Management</h2>
        <p>Identify and allocate unassigned resources</p>
      </div>

      <div className="stats-grid cols-3">
        {[
          { c: 'yellow', icon: '💺', label: 'On Bench',       val: bench.length, sub: 'Unassigned employees' },
          { c: 'blue',   icon: '⏱️', label: 'Avg. Bench Days', val: '18',        sub: 'Days without assignment' },
          { c: 'green',  icon: '🎯', label: 'Available Now',  val: bench.length, sub: 'Ready for allocation' },
        ].map((s, i) => (
          <div key={i} className={`stat-card ${s.c}`}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">{s.val}</div>
            <div className="stat-sub">{s.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <div className="card-title">Bench Employees</div>
            <button className="btn btn-sm btn-primary">Assign Resource</button>
          </div>
          {bench.length > 0 ? bench.map(e => (
            <div key={e.id} className="bench-person">
              <div className="person-avatar" style={{ background: e.avatar }}>
                {e.name.split(' ').map(w => w[0]).join('')}
              </div>
              <div className="bench-info">
                <div className="bench-name">{e.name}</div>
                <div className="bench-skill">{e.role} · {e.dept}</div>
                <div style={{ display: 'flex', gap: 4, marginTop: 4 }}>
                  {e.skills.map(s => <span key={s} className="badge badge-gray" style={{ fontSize: 9 }}>{s}</span>)}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="bench-days">18 days</div>
                <div style={{ fontSize: 10, color: 'var(--text2)' }}>on bench</div>
                <button className="btn btn-sm btn-primary" style={{ marginTop: 6 }}>Assign</button>
              </div>
            </div>
          )) : (
            <div className="empty">
              <div className="empty-icon">🎉</div>
              <h3>No one on bench</h3>
              <p>All employees are currently assigned.</p>
            </div>
          )}
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">AI Resource Suggestions</div>
            <span className="badge badge-purple">🤖 AI Powered</span>
          </div>
          {suggestions.map((s, i) => (
            <div key={i} style={{ padding: 12, background: 'var(--surface2)', borderRadius: 'var(--radius-sm)', marginBottom: 10, border: '1px solid var(--border2)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                <div style={{ fontSize: 13, fontWeight: 700 }}>{s.emp}</div>
                <span className="badge badge-green" style={{ fontSize: 10 }}>{s.match}% match</span>
              </div>
              <div style={{ fontSize: 11, color: 'var(--text2)', marginBottom: 6 }}>{s.skills}</div>
              <div style={{ fontSize: 12, color: 'var(--text)', background: 'rgba(99,102,241,.1)', padding: '6px 10px', borderRadius: 6, marginBottom: 8 }}>
                💡 {s.reason}
              </div>
              <button className="btn btn-sm btn-primary" style={{ width: '100%' }}>Accept Suggestion</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
