import React from 'react';
import { EMPLOYEES } from '../data/index.js';
import { ProgressRing } from '../components/utils.jsx';

export default function ResourceAllocation() {
  return (
    <div className="fade-in">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h2>Resource Allocation</h2>
            <p>Assign and manage employee allocations across projects</p>
          </div>
          <button className="btn btn-primary">＋ Allocate Resource</button>
        </div>
      </div>

      <div className="stats-grid cols-4">
        {[
          { c: 'blue',   icon: '👥', label: 'Total Employees',  val: 210,   sub: 'Across all departments' },
          { c: 'green',  icon: '💼', label: 'Billable',         val: '68%', sub: '143 employees' },
          { c: 'yellow', icon: '💺', label: 'On Bench',         val: '10%', sub: '21 employees' },
          { c: 'red',    icon: '🔴', label: 'Over-allocated',   val: 3,     sub: 'Above 100%' },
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
          <div className="card-title">Employee Allocation Matrix</div>
          <button className="btn btn-sm btn-secondary">Export</button>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Employee</th><th>Role</th><th>Project</th><th>Allocation</th>
                <th>Utilization</th><th>Status</th><th>Skills</th><th>Action</th>
              </tr>
            </thead>
            <tbody>
              {EMPLOYEES.map(e => (
                <tr key={e.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{
                        width: 30, height: 30, borderRadius: '50%', background: e.avatar,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 11, fontWeight: 700, color: '#fff', flexShrink: 0,
                      }}>
                        {e.name.split(' ').map(w => w[0]).join('')}
                      </div>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 600 }}>{e.name}</div>
                        <div style={{ fontSize: 10, color: 'var(--text2)' }}>{e.dept}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontSize: 12 }}>{e.role}</td>
                  <td><span style={{ fontFamily: 'monospace', fontSize: 11, color: 'var(--accent)' }}>{e.project}</span></td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <div className="progress-bar" style={{ width: 60 }}>
                        <div className="progress-fill" style={{
                          width: Math.min(e.utilization, 100) + '%',
                          background: e.utilization > 100 ? 'var(--red)' : e.utilization > 80 ? 'var(--green)' : 'var(--yellow)',
                        }} />
                      </div>
                      <span style={{
                        fontSize: 11, fontWeight: 700,
                        color: e.utilization > 100 ? 'var(--red)' : e.utilization > 80 ? 'var(--green)' : 'var(--yellow)',
                      }}>
                        {e.utilization}%
                      </span>
                    </div>
                  </td>
                  <td>
                    <ProgressRing pct={Math.min(e.utilization, 100)} size={36} stroke={3}
                      color={e.utilization > 100 ? 'var(--red)' : 'var(--accent)'} />
                  </td>
                  <td>
                    <span className={`badge ${e.status === 'Billable' ? 'badge-green' : e.status === 'Bench' ? 'badge-yellow' : 'badge-blue'}`}>
                      {e.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                      {e.skills.slice(0, 2).map(s => (
                        <span key={s} className="badge badge-gray" style={{ fontSize: 9 }}>{s}</span>
                      ))}
                    </div>
                  </td>
                  <td><button className="btn btn-sm btn-secondary">Edit</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
