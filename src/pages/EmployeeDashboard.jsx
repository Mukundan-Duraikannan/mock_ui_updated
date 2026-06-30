import React from 'react';
import { EMPLOYEES } from '../data/index.js';
import { pct, ProgressRing } from '../components/utils.jsx';

export default function EmployeeDashboard({ user }) {
  const emp = EMPLOYEES.find(e => e.name === user.name) || EMPLOYEES[0];

  const tasks = [
    { task: 'Payment Gateway API — unit testing', project: 'NES-001', priority: 'High',   done: true  },
    { task: 'Review PR #234 — Auth module',       project: 'NES-001', priority: 'Medium', done: true  },
    { task: 'Frontend: User profile component',   project: 'NES-001', priority: 'High',   done: false },
    { task: 'Architecture doc update',            project: 'INT-003', priority: 'Low',    done: false },
    { task: 'Submit Week 26 timesheet',           project: '—',       priority: 'High',   done: false },
  ];

  const leaves = [
    { type: 'Annual Leave', used: 8,  total: 24, color: 'var(--accent)' },
    { type: 'Sick Leave',   used: 2,  total: 12, color: 'var(--green)'  },
    { type: 'Comp Off',     used: 0,  total: 3,  color: 'var(--purple)' },
  ];

  return (
    <div className="fade-in">
      <div className="page-header">
        <h2>My Dashboard</h2>
        <p>Good morning, {user.name.split(' ')[0]} 👋 — Monday, June 29, 2026</p>
      </div>

      <div className="stats-grid cols-4">
        {[
          { c: 'blue',   icon: '📁', label: 'Assigned Projects', val: 2,                   sub: 'NES-001, INT-003' },
          { c: 'yellow', icon: '📋', label: 'Pending Timesheet', val: 1,                   sub: 'Week 26 due today' },
          { c: 'green',  icon: '⏱️', label: 'Hours This Week',  val: '32h',               sub: 'of 40h target' },
          { c: 'purple', icon: '🎯', label: 'My Utilization',   val: `${emp.utilization}%`, sub: emp.status },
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
        {/* Tasks */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Today's Tasks</div>
            <button className="btn btn-sm btn-primary">+ Add Task</button>
          </div>
          {tasks.map((t, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 0', borderBottom: '1px solid var(--border)' }}>
              <div style={{
                width: 16, height: 16, borderRadius: 4,
                border: `2px solid ${t.done ? 'var(--green)' : 'var(--border2)'}`,
                background: t.done ? 'rgba(16,185,129,.2)' : 'transparent',
                flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 10, color: 'var(--green)',
              }}>
                {t.done ? '✓' : ''}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, textDecoration: t.done ? 'line-through' : 'none', color: t.done ? 'var(--text2)' : 'var(--text)' }}>
                  {t.task}
                </div>
                <div style={{ fontSize: 10, color: 'var(--text3)' }}>{t.project}</div>
              </div>
              <span className={`badge ${t.priority === 'High' ? 'badge-red' : t.priority === 'Medium' ? 'badge-yellow' : 'badge-gray'}`} style={{ fontSize: 9 }}>
                {t.priority}
              </span>
            </div>
          ))}
        </div>

        <div>
          {/* Utilization ring */}
          <div className="card">
            <div className="card-header"><div className="card-title">My Utilization</div></div>
            <div style={{ display: 'flex', justifyContent: 'center', padding: '8px 0' }}>
              <ProgressRing
                pct={emp.utilization}
                size={100}
                stroke={8}
                color={emp.utilization > 100 ? 'var(--red)' : 'var(--accent)'}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 12 }}>
              {[
                { l: 'Billable',  v: '68%', c: 'var(--accent)'  },
                { l: 'Internal',  v: '24%', c: 'var(--purple)'  },
                { l: 'Learning',  v: '8%',  c: 'var(--green)'   },
              ].map(d => (
                <div key={d.l} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 15, fontWeight: 800, color: d.c }}>{d.v}</div>
                  <div style={{ fontSize: 10, color: 'var(--text2)' }}>{d.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Leave balance */}
          <div className="card">
            <div className="card-header"><div className="card-title">Leave Balance</div></div>
            {leaves.map(l => (
              <div key={l.type} style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 12, fontWeight: 500 }}>{l.type}</span>
                  <span style={{ fontSize: 12, color: 'var(--text2)' }}>{l.total - l.used} days left</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: pct(l.used, l.total) + '%', background: l.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
