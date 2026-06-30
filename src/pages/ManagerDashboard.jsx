import React from 'react';
import { PROJECTS, EMPLOYEES, MILESTONES, TIMESHEETS } from '../data/index.js';
import { healthBadge, fmt, pct } from '../components/utils.jsx';

export default function ManagerDashboard({ user }) {
  const myProjects = PROJECTS.filter(p => p.pm === user.name || p.dm === user.name);
  const pendingTS  = TIMESHEETS.filter(t => t.status === 'Pending');
  const myTeam     = EMPLOYEES.filter(e => e.manager === user.name);

  return (
    <div className="fade-in">
      <div className="page-header">
        <h2>Manager Dashboard</h2>
        <p>Good morning, {user.name.split(' ')[0]} 👋 — Week 26, 2026</p>
      </div>

      <div className="stats-grid cols-4">
        {[
          { c: 'blue',   icon: '📁', label: 'My Projects',        val: myProjects.length,   sub: 'All active' },
          { c: 'yellow', icon: '📋', label: 'Pending Approvals',  val: pendingTS.length,    sub: 'Timesheets this week' },
          { c: 'green',  icon: '👥', label: 'My Team',            val: myTeam.length || 4,  sub: 'Active members' },
          { c: 'red',    icon: '⚠️', label: 'At-Risk Projects',   val: PROJECTS.filter(p => p.health !== 'green').length, sub: 'Need attention' },
        ].map((s, i) => (
          <div key={i} className={`stat-card ${s.c}`}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">{s.val}</div>
            <div className="stat-sub">{s.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid-21">
        <div>
          {/* My Projects */}
          <div className="card">
            <div className="card-header"><div className="card-title">My Projects</div></div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr><th>Project</th><th>Health</th><th>Progress</th><th>Budget Used</th></tr>
                </thead>
                <tbody>
                  {myProjects.map(p => (
                    <tr key={p.id}>
                      <td>
                        <strong style={{ fontSize: 12 }}>{p.id}</strong>
                        <div style={{ fontSize: 12, color: 'var(--text)' }}>{p.name}</div>
                        <div style={{ fontSize: 10, color: 'var(--text2)' }}>{p.customer}</div>
                      </td>
                      <td>{healthBadge(p.health)}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <div className="progress-bar" style={{ width: 80 }}>
                            <div className="progress-fill fill-gradient" style={{ width: p.progress + '%' }} />
                          </div>
                          <span style={{ fontSize: 11 }}>{p.progress}%</span>
                        </div>
                      </td>
                      <td>
                        <span style={{ fontSize: 12, fontWeight: 700 }}>{pct(p.consumed, p.budget)}%</span>
                        <div style={{ fontSize: 10, color: 'var(--text2)' }}>{fmt(p.consumed)} / {fmt(p.budget)}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pending Approvals */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">Pending Timesheet Approvals</div>
              <button className="btn btn-sm btn-secondary">Bulk Approve</button>
            </div>
            {pendingTS.map(t => (
              <div key={t.id} className="approval-card">
                <div style={{
                  width: 38, height: 38, borderRadius: '50%',
                  background: 'var(--accent-g)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 700, fontSize: 13, flexShrink: 0, color: '#fff',
                }}>
                  {t.employee.split(' ').map(w => w[0]).join('')}
                </div>
                <div className="approval-info">
                  <div className="approval-name">{t.employee}</div>
                  <div className="approval-meta">{t.project} · {t.hours}h · {t.week}</div>
                </div>
                <div className="approval-actions">
                  <button className="btn btn-sm btn-success">✓ Approve</button>
                  <button className="btn btn-sm btn-danger">✗ Reject</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          {/* Team Utilization */}
          <div className="card">
            <div className="card-title" style={{ marginBottom: 14 }}>Team Utilization</div>
            {(myTeam.length > 0 ? myTeam : EMPLOYEES.slice(0, 4)).map(e => (
              <div key={e.id} className="util-employee">
                <div style={{
                  width: 28, height: 28, borderRadius: '50%', background: e.avatar,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 10, fontWeight: 700, color: '#fff', flexShrink: 0,
                }}>
                  {e.name.split(' ').map(w => w[0]).join('')}
                </div>
                <div className="util-name" style={{ width: 90 }}>{e.name.split(' ')[0]}</div>
                <div className="util-bar-wrap">
                  <div className="progress-bar">
                    <div className="progress-fill" style={{
                      width: Math.min(e.utilization, 100) + '%',
                      background: e.utilization > 100 ? 'var(--red)' : e.utilization > 80 ? 'var(--green)' : 'var(--yellow)',
                    }} />
                  </div>
                </div>
                <div className="util-pct" style={{
                  color: e.utilization > 100 ? 'var(--red)' : e.utilization > 80 ? 'var(--green)' : 'var(--yellow)',
                }}>
                  {e.utilization}%
                </div>
              </div>
            ))}
          </div>

          {/* Upcoming Milestones */}
          <div className="card">
            <div className="card-title" style={{ marginBottom: 14 }}>Upcoming Milestones</div>
            {MILESTONES.filter(m => m.status !== 'done').slice(0, 4).map((m, i) => (
              <div key={i} className="milestone-row">
                <div style={{
                  width: 8, height: 8, borderRadius: '50%',
                  background: m.status === 'active' ? 'var(--accent)' : 'var(--surface3)',
                  flexShrink: 0,
                }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>{m.name}</div>
                  <div style={{ fontSize: 10, color: 'var(--text2)' }}>{m.project} · Due {m.due}</div>
                </div>
                <div className="progress-bar" style={{ width: 60 }}>
                  <div className="progress-fill fill-gradient" style={{ width: m.pct + '%' }} />
                </div>
                <span style={{ fontSize: 11, fontWeight: 700, width: 28, textAlign: 'right' }}>{m.pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
