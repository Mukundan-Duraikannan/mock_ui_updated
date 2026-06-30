import React from 'react';
import { PROJECTS } from '../data/index.js';
import { healthBadge, pct } from '../components/utils.jsx';

export default function ProjectHealth() {
  return (
    <div className="fade-in">
      <div className="page-header">
        <h2>Project Health</h2>
        <p>Real-time delivery cockpit across all active projects</p>
      </div>

      <div className="stats-grid cols-3">
        {[
          { c: 'green',  icon: '🟢', label: 'On Track (Green)', val: 28, sub: `${Math.round(28 / 36 * 100)}% of active projects` },
          { c: 'yellow', icon: '🟡', label: 'At Risk (Yellow)', val: 6,  sub: 'Require monitoring' },
          { c: 'red',    icon: '🔴', label: 'Critical (Red)',   val: 2,  sub: 'Immediate escalation needed' },
        ].map((s, i) => (
          <div key={i} className={`stat-card ${s.c}`}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">{s.val}</div>
            <div className="stat-sub">{s.sub}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">Health Dashboard — All Active Projects</div>
          <button className="btn btn-sm btn-secondary">Override Health</button>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Project</th><th>Health</th><th>Timeline</th><th>Budget</th>
                <th>Timesheet</th><th>Resources</th><th>Milestone</th><th>Overall</th><th>Override</th>
              </tr>
            </thead>
            <tbody>
              {PROJECTS.filter(p => p.status === 'Active').map(p => {
                const b = pct(p.consumed, p.budget);
                const budgetH = b > 85 ? 'red' : b > 65 ? 'yellow' : 'green';
                return (
                  <tr key={p.id}>
                    <td>
                      <strong style={{ fontSize: 12 }}>{p.id}</strong>
                      <div style={{ fontSize: 11, color: 'var(--text2)' }}>{p.name}</div>
                    </td>
                    <td>{healthBadge(p.health)}</td>
                    <td><span className={`health-dot dot-${p.health}`} /></td>
                    <td><span className={`health-dot dot-${budgetH}`} /></td>
                    <td><span className="health-dot dot-green" /></td>
                    <td><span className={`health-dot dot-${p.team > 8 ? 'yellow' : 'green'}`} /></td>
                    <td><span className={`health-dot dot-${p.progress < 50 ? 'yellow' : 'green'}`} /></td>
                    <td>{healthBadge(p.health)}</td>
                    <td><button className="btn btn-sm btn-secondary" style={{ fontSize: 10 }}>Override</button></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title">Health Criteria Weights</div></div>
        <div className="grid-2">
          {[
            { label: 'Due Date / Timeline',    weight: 25, color: 'var(--accent)'  },
            { label: 'Timesheet Completion',   weight: 15, color: 'var(--green)'   },
            { label: 'Budget Consumption',     weight: 25, color: 'var(--yellow)'  },
            { label: 'Milestone Progress',     weight: 20, color: 'var(--purple)'  },
            { label: 'Resource Availability',  weight: 10, color: 'var(--orange)'  },
            { label: 'Pending Approvals',      weight: 5,  color: 'var(--pink)'    },
          ].map(c => (
            <div key={c.label} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0' }}>
              <div style={{ width: 130, fontSize: 12 }}>{c.label}</div>
              <div className="progress-bar" style={{ flex: 1 }}>
                <div className="progress-fill" style={{ width: c.weight * 4 + '%', background: c.color }} />
              </div>
              <div style={{ fontSize: 12, fontWeight: 700, width: 30, color: c.color }}>{c.weight}%</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
