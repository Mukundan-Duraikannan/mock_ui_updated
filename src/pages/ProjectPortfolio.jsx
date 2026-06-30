import React, { useState } from 'react';
import { PROJECTS } from '../data/index.js';
import { healthBadge, statusBadge, fmt, pct } from '../components/utils.jsx';

export default function ProjectPortfolio() {
  const [search, setSearch]     = useState('');
  const [filter, setFilter]     = useState('All');
  const [showModal, setShowModal] = useState(false);

  const filtered = PROJECTS.filter(p =>
    (filter === 'All' || p.status === filter) &&
    (
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.id.toLowerCase().includes(search.toLowerCase()) ||
      p.customer.toLowerCase().includes(search.toLowerCase())
    )
  );

  return (
    <div className="fade-in">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h2>Project Portfolio</h2>
            <p>{PROJECTS.length} total projects · {PROJECTS.filter(p => p.status === 'Active').length} active</p>
          </div>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>＋ New Project</button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10, marginBottom: 16, alignItems: 'center' }}>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search projects..."
          style={{
            padding: '8px 12px', background: 'var(--surface)', border: '1px solid var(--border2)',
            borderRadius: 'var(--radius-sm)', color: 'var(--text)', fontSize: 13, outline: 'none',
            width: 240, fontFamily: 'inherit',
          }}
        />
        {['All', 'Active', 'Planning', 'Completed', 'On Hold'].map(f => (
          <button key={f} onClick={() => setFilter(f)} className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-secondary'}`}>
            {f}
          </button>
        ))}
      </div>

      <div className="card" style={{ padding: 0 }}>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Code</th><th>Project Name</th><th>Customer</th><th>Type</th>
                <th>Health</th><th>Progress</th><th>Budget</th><th>Billing</th>
                <th>Status</th><th>End Date</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id} style={{ cursor: 'pointer' }}>
                  <td><span style={{ fontFamily: 'monospace', fontSize: 12, color: 'var(--accent)', fontWeight: 600 }}>{p.id}</span></td>
                  <td>
                    <strong>{p.name}</strong>
                    <div style={{ fontSize: 11, color: 'var(--text2)' }}>PM: {p.pm}</div>
                  </td>
                  <td>{p.customer}</td>
                  <td><span className="badge badge-gray" style={{ fontSize: 10 }}>{p.type}</span></td>
                  <td>{healthBadge(p.health)}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <div className="progress-bar" style={{ width: 70 }}>
                        <div className="progress-fill fill-gradient" style={{ width: p.progress + '%' }} />
                      </div>
                      <span style={{ fontSize: 11 }}>{p.progress}%</span>
                    </div>
                  </td>
                  <td>
                    <div style={{ fontSize: 12, fontWeight: 700 }}>{fmt(p.budget)}</div>
                    <div style={{ fontSize: 10, color: 'var(--text2)' }}>Used: {pct(p.consumed, p.budget)}%</div>
                  </td>
                  <td><span className="badge badge-cyan" style={{ fontSize: 10 }}>{p.billing}</span></td>
                  <td>{statusBadge(p.status)}</td>
                  <td style={{ fontSize: 12, color: 'var(--text2)' }}>{p.end}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) setShowModal(false); }}>
          <div className="modal">
            <div className="modal-header">
              <h3>Create New Project</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <div className="form-grid cols-2">
              {[
                { l: 'Project Code', ph: 'e.g. NES-2026-002' },
                { l: 'Project Name', ph: 'Enter project name' },
                { l: 'Customer',     ph: 'Select customer' },
                { l: 'PO Number',    ph: 'e.g. PO-3424' },
                { l: 'Project Manager', ph: 'Select PM' },
                { l: 'Delivery Manager', ph: 'Select DM' },
                { l: 'Start Date', ph: '', type: 'date' },
                { l: 'End Date',   ph: '', type: 'date' },
                { l: 'PO Value (₹)', ph: 'e.g. 5000000' },
                { l: 'Budget Hours',  ph: 'e.g. 2000' },
              ].map(f => (
                <div key={f.l} className="form-group">
                  <label>{f.l}</label>
                  <input type={f.type || 'text'} placeholder={f.ph} />
                </div>
              ))}
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary">Create Project</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
