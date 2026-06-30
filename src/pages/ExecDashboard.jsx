import React from 'react';
import { PROJECTS, RISKS } from '../data/index.js';
import { healthBadge, riskBadge, fmt, pct, DonutChart } from '../components/utils.jsx';

export default function ExecDashboard() {
  const rev = [8.2, 9.1, 10.4, 11.2, 12.8, 13.5, 14.5];
  const revMonths = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

  return (
    <div className="fade-in">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h2>Executive Dashboard</h2>
            <p>Last updated: Monday, June 29, 2026 at 09:41 AM</p>
          </div>
          <button className="btn btn-primary">📥 Download Report</button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="kpi-row">
        {[
          { label: 'Active Projects',  val: '36',       sub: '48 total',             color: '#3b82f6' },
          { label: 'Revenue (FY26)',   val: '₹14.5 Cr', sub: '↑ 18% YoY',           color: '#10b981' },
          { label: 'Team Utilization', val: '84%',      sub: 'Target: 80%',          color: '#6366f1' },
          { label: 'Projects Delayed', val: '2',        sub: 'ZOM-004, TCS-002',     color: '#ef4444' },
        ].map((k, i) => (
          <div key={i} className="kpi-card">
            <div className="kpi-glow" style={{ background: k.color }} />
            <div className="kpi-val" style={{ color: k.color }}>{k.val}</div>
            <div className="kpi-label">{k.label}</div>
            <div style={{ fontSize: 11, color: 'var(--text2)', marginTop: 6 }}>{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="stats-grid cols-4">
        {[
          { c: 'blue',   icon: '📁', label: 'Projects',         val: 48, sub: '36 active · 10 completed' },
          { c: 'green',  icon: '✅', label: 'On Track (Green)', val: 28, sub: '58% of active' },
          { c: 'yellow', icon: '⚠️', label: 'At Risk (Yellow)', val: 6,  sub: '12% need attention' },
          { c: 'red',    icon: '🔴', label: 'Critical (Red)',   val: 2,  sub: 'Immediate action needed' },
        ].map((s, i) => (
          <div key={i} className={`stat-card ${s.c}`}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">{s.val}</div>
            <div className="stat-sub">{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Resource Utilization</div>
              <div className="card-sub">Across 210 employees</div>
            </div>
          </div>
          <div className="donut-wrap">
            <DonutChart size={130} stroke={16} segments={[
              { pct: 68, color: 'var(--accent)' },
              { pct: 10, color: 'var(--purple)' },
              { pct: 12, color: 'var(--green)' },
              { pct: 10, color: 'var(--yellow)' },
            ]} />
            <div className="donut-legend">
              {[
                { c: 'var(--accent)',  l: 'Billable',  v: '68%' },
                { c: 'var(--purple)', l: 'Internal',  v: '10%' },
                { c: 'var(--green)',  l: 'Training',  v: '12%' },
                { c: 'var(--yellow)', l: 'Bench',     v: '10%' },
              ].map((d, i) => (
                <div key={i} className="donut-legend-item">
                  <div className="donut-legend-dot" style={{ background: d.c }} />
                  <span style={{ color: 'var(--text2)' }}>{d.l}</span>
                  <strong style={{ marginLeft: 'auto', paddingLeft: 16 }}>{d.v}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><div className="card-title">Revenue Trend (₹ Cr)</div></div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 100, marginBottom: 8 }}>
            {rev.map((v, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <div style={{ fontSize: 9, color: 'var(--text2)' }}>{v}</div>
                <div style={{
                  width: '100%',
                  height: `${(v / 15) * 90}px`,
                  background: i === 6 ? 'var(--accent-g)' : 'var(--surface3)',
                  borderRadius: '4px 4px 0 0',
                  border: i === 6 ? 'none' : '1px solid var(--border2)',
                }} />
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 4, justifyContent: 'space-around' }}>
            {revMonths.map(m => <span key={m} style={{ fontSize: 9, color: 'var(--text3)', flex: 1, textAlign: 'center' }}>{m}</span>)}
          </div>
        </div>
      </div>

      {/* Projects table */}
      <div className="card">
        <div className="card-header">
          <div className="card-title">Active Projects Overview</div>
          <span className="badge badge-blue">{PROJECTS.filter(p => p.status === 'Active').length} Projects</span>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Project</th><th>Customer</th><th>PM</th>
                <th>Health</th><th>Progress</th><th>End Date</th>
              </tr>
            </thead>
            <tbody>
              {PROJECTS.filter(p => p.status === 'Active').map(p => (
                <tr key={p.id}>
                  <td>
                    <strong>{p.id}</strong>
                    <div style={{ fontSize: 11, color: 'var(--text2)' }}>{p.name}</div>
                  </td>
                  <td>{p.customer}</td>
                  <td>{p.pm}</td>
                  <td>{healthBadge(p.health)}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="progress-bar" style={{ flex: 1 }}>
                        <div className="progress-fill fill-gradient" style={{ width: p.progress + '%' }} />
                      </div>
                      <span style={{ fontSize: 11, fontWeight: 700, width: 30 }}>{p.progress}%</span>
                    </div>
                  </td>
                  <td style={{ color: 'var(--text2)' }}>{p.end}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Risks */}
      <div className="card">
        <div className="card-header">
          <div className="card-title">Top Delivery Risks</div>
          <span className="badge badge-red">{RISKS.length} Active</span>
        </div>
        {RISKS.map((r, i) => (
          <div key={i} className="risk-item">
            {riskBadge(r.level)}
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{r.title}</div>
              <div style={{ fontSize: 11, color: 'var(--text2)', marginTop: 2 }}>
                {r.project} · Owner: {r.owner} · Raised {r.raised}
              </div>
            </div>
            <button className="btn btn-sm btn-secondary">View</button>
          </div>
        ))}
      </div>
    </div>
  );
}
