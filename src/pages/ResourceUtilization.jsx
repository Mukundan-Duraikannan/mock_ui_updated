import React from 'react';
import { EMPLOYEES } from '../data/index.js';
import { DonutChart } from '../components/utils.jsx';

export default function ResourceUtilization() {
  const weeks = [72, 68, 75, 80, 84, 78, 84];
  const weekLabels = ['W20', 'W21', 'W22', 'W23', 'W24', 'W25', 'W26'];

  return (
    <div className="fade-in">
      <div className="page-header">
        <h2>Resource Utilization</h2>
        <p>Billable, bench, and internal work breakdown</p>
      </div>

      <div className="stats-grid cols-4">
        {[
          { c: 'blue',   icon: '💼', label: 'Billable',      val: '68%', sub: '143 employees' },
          { c: 'purple', icon: '🏢', label: 'Internal Work', val: '10%', sub: '21 employees'  },
          { c: 'yellow', icon: '💺', label: 'Bench',         val: '10%', sub: '21 employees'  },
          { c: 'green',  icon: '📚', label: 'Training',      val: '12%', sub: '25 employees'  },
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
          <div className="card-header"><div className="card-title">Utilization Distribution</div></div>
          <div className="donut-wrap" style={{ justifyContent: 'center', padding: '8px 0' }}>
            <DonutChart size={160} stroke={20} segments={[
              { pct: 68, color: 'var(--accent)'  },
              { pct: 10, color: 'var(--purple)'  },
              { pct: 12, color: 'var(--green)'   },
              { pct: 10, color: 'var(--yellow)'  },
            ]} />
            <div className="donut-legend">
              {[
                { c: 'var(--accent)',  l: 'Billable', v: '68%', n: 143 },
                { c: 'var(--purple)', l: 'Internal', v: '10%', n: 21  },
                { c: 'var(--green)',  l: 'Training', v: '12%', n: 25  },
                { c: 'var(--yellow)', l: 'Bench',    v: '10%', n: 21  },
              ].map((d, i) => (
                <div key={i} className="donut-legend-item">
                  <div className="donut-legend-dot" style={{ background: d.c }} />
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600 }}>{d.l}</div>
                    <div style={{ fontSize: 11, color: 'var(--text2)' }}>{d.n} employees</div>
                  </div>
                  <strong style={{ marginLeft: 'auto', paddingLeft: 12, color: d.c }}>{d.v}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><div className="card-title">Weekly Utilization Trend</div></div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 100, marginBottom: 8 }}>
            {weeks.map((v, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <div style={{ fontSize: 9, color: 'var(--text2)' }}>{v}%</div>
                <div style={{
                  width: '100%', height: `${v}px`,
                  background: i === 6 ? 'var(--accent-g)' : 'rgba(59,130,246,.3)',
                  borderRadius: '4px 4px 0 0',
                }} />
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 4, justifyContent: 'space-around' }}>
            {weekLabels.map(w => (
              <span key={w} style={{ fontSize: 9, color: 'var(--text3)', flex: 1, textAlign: 'center' }}>{w}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">Individual Utilization</div>
          <button className="btn btn-sm btn-secondary">Export</button>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Employee</th><th>Role</th><th>Department</th><th>Current Project</th>
                <th>Utilization</th><th>Category</th><th>Alert</th>
              </tr>
            </thead>
            <tbody>
              {EMPLOYEES.map(e => (
                <tr key={e.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{
                        width: 28, height: 28, borderRadius: '50%', background: e.avatar,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 10, fontWeight: 700, color: '#fff',
                      }}>
                        {e.name.split(' ').map(w => w[0]).join('')}
                      </div>
                      {e.name}
                    </div>
                  </td>
                  <td style={{ fontSize: 12 }}>{e.role}</td>
                  <td style={{ fontSize: 12, color: 'var(--text2)' }}>{e.dept}</td>
                  <td style={{ fontFamily: 'monospace', fontSize: 11, color: 'var(--accent)' }}>{e.project}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="progress-bar" style={{ width: 80 }}>
                        <div className="progress-fill" style={{
                          width: Math.min(e.utilization, 100) + '%',
                          background: e.utilization > 100 ? 'var(--red)' : e.utilization > 80 ? 'var(--green)' : 'var(--yellow)',
                        }} />
                      </div>
                      <span style={{
                        fontWeight: 700,
                        color: e.utilization > 100 ? 'var(--red)' : e.utilization > 80 ? 'var(--green)' : 'var(--yellow)',
                      }}>
                        {e.utilization}%
                      </span>
                    </div>
                  </td>
                  <td>
                    <span className={`badge ${e.status === 'Billable' ? 'badge-green' : e.status === 'Bench' ? 'badge-yellow' : 'badge-blue'}`}>
                      {e.status}
                    </span>
                  </td>
                  <td>
                    {e.utilization > 100
                      ? <span className="badge badge-red">🔴 Over</span>
                      : e.utilization < 30
                      ? <span className="badge badge-yellow">⚠️ Under</span>
                      : <span className="badge badge-green">✓ OK</span>
                    }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
