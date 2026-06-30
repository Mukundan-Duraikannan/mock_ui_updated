import React, { useState } from 'react';
import { RISKS } from '../data/index.js';
import { riskBadge } from '../components/utils.jsx';

export default function DeliveryRisk() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="fade-in">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h2>Delivery Risk Register</h2>
            <p>Track and mitigate project risks</p>
          </div>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Log Risk</button>
        </div>
      </div>

      <div className="stats-grid cols-3">
        {[
          { c: 'red',    icon: '🔴', label: 'High Risks',   val: 2, sub: 'Immediate action' },
          { c: 'yellow', icon: '🟡', label: 'Medium Risks', val: 2, sub: 'Monitoring needed' },
          { c: 'green',  icon: '🟢', label: 'Low Risks',    val: 1, sub: 'Tracked' },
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
        <div className="card-header"><div className="card-title">Active Risks</div></div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Project</th><th>Risk Description</th><th>Level</th>
                <th>Owner</th><th>Raised</th><th>Mitigation</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              {RISKS.map((r, i) => (
                <tr key={i}>
                  <td style={{ fontFamily: 'monospace', fontSize: 11, color: 'var(--accent)' }}>{r.project}</td>
                  <td style={{ fontSize: 12, fontWeight: 500 }}>{r.title}</td>
                  <td>{riskBadge(r.level)}</td>
                  <td style={{ fontSize: 12 }}>{r.owner}</td>
                  <td style={{ fontSize: 11, color: 'var(--text2)' }}>{r.raised}</td>
                  <td><button className="btn btn-sm btn-secondary">Add Plan</button></td>
                  <td><span className="badge badge-yellow">Open</span></td>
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
              <h3>Log New Risk</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <div className="form-grid cols-2">
              <div className="form-group">
                <label>Project</label>
                <select>
                  <option>NES-001</option>
                  <option>TCS-002</option>
                  <option>ZOM-004</option>
                </select>
              </div>
              <div className="form-group">
                <label>Risk Level</label>
                <select>
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </div>
              <div className="form-group" style={{ gridColumn: '1/-1' }}>
                <label>Risk Description</label>
                <textarea placeholder="Describe the risk..." />
              </div>
              <div className="form-group">
                <label>Risk Owner</label>
                <input placeholder="Assign owner" />
              </div>
              <div className="form-group">
                <label>Risk Category</label>
                <select>
                  <option>Customer Delay</option>
                  <option>Resource</option>
                  <option>Technical</option>
                  <option>Infrastructure</option>
                  <option>Budget</option>
                </select>
              </div>
              <div className="form-group" style={{ gridColumn: '1/-1' }}>
                <label>Mitigation Plan</label>
                <textarea placeholder="Describe mitigation steps..." />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary">Log Risk</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
