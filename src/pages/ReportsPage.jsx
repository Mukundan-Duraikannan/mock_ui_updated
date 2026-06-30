import React from 'react';
import { REPORTS } from '../data/index.js';

export default function ReportsPage() {
  return (
    <div className="fade-in">
      <div className="page-header">
        <h2>Reports & Analytics</h2>
        <p>Generate and export business intelligence reports</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 12, marginBottom: 24 }}>
        {REPORTS.map((r, i) => (
          <div key={i} className="report-card">
            <div className="report-icon" style={{ background: r.color }}>{r.icon}</div>
            <div className="report-info">
              <div className="report-name">{r.name}</div>
              <div className="report-desc">{r.desc}</div>
            </div>
            <div style={{ display: 'flex', gap: 6, marginLeft: 'auto' }}>
              <button className="btn btn-sm btn-secondary">📊 View</button>
              <button className="btn btn-sm btn-secondary">📥 Excel</button>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title">Quick Stats — June 2026</div></div>
        <div className="stats-grid cols-4">
          {[
            { c: 'blue',   label: 'Timesheets Submitted', val: '94%', sub: 'Of all employees' },
            { c: 'green',  label: 'On-Time Delivery',     val: '89%', sub: 'Green projects' },
            { c: 'purple', label: 'Avg Team Utilization', val: '84%', sub: 'All billable staff' },
            { c: 'yellow', label: 'Budget Compliance',    val: '92%', sub: 'Within PO limits' },
          ].map((s, i) => (
            <div key={i} className={`stat-card ${s.c}`}>
              <div className="stat-label">{s.label}</div>
              <div className="stat-value">{s.val}</div>
              <div className="stat-sub">{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
