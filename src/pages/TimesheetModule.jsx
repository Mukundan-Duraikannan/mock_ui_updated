import React, { useState } from 'react';
import { TIMESHEETS } from '../data/index.js';
import { statusBadge } from '../components/utils.jsx';

export default function TimesheetModule() {
  const [tab, setTab] = useState('submit');
  const days = ['Mon 23', 'Tue 24', 'Wed 25', 'Thu 26', 'Fri 27', 'Sat 28', 'Sun 29'];
  const [hours, setHours] = useState({
    NES001: [8, 8, 8, 7, 7, 0, 0],
    INT003: [0, 0, 0, 1, 1, 0, 0],
  });
  const projects = [
    { id: 'NES001', name: 'NES-001 — HR AI Assistant' },
    { id: 'INT003', name: 'INT-003 — CogniFlow Platform' },
  ];

  const updateHour = (pid, dayIdx, value) => {
    setHours(prev => {
      const next = { ...prev };
      next[pid] = [...next[pid]];
      next[pid][dayIdx] = Number(value);
      return next;
    });
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <h2>Timesheet Management</h2>
        <p>Log, submit, and track your working hours</p>
      </div>

      <div className="tabs">
        {[
          { k: 'submit',    l: '📝 Submit Timesheet' },
          { k: 'history',   l: '📋 History' },
          { k: 'approvals', l: '✅ Approvals' },
        ].map(t => (
          <div key={t.k} className={`tab ${tab === t.k ? 'active' : ''}`} onClick={() => setTab(t.k)}>
            {t.l}
          </div>
        ))}
      </div>

      {tab === 'submit' && (
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Week 26 — Jun 23–29, 2026</div>
              <div className="card-sub">Daily time entry · Max 8 hours/day</div>
            </div>
            <button className="btn btn-primary">🤖 AI Auto-fill</button>
          </div>

          <div className="scroll-x">
            <div style={{ minWidth: 700 }}>
              <div className="ts-grid">
                <div className="ts-cell header">Project</div>
                {days.map(d => <div key={d} className="ts-cell header">{d}</div>)}
                <div className="ts-cell header">Total</div>

                {projects.map(p => (
                  <React.Fragment key={p.id}>
                    <div className="ts-cell project" style={{ fontSize: 11 }}>{p.name}</div>
                    {days.map((d, i) => (
                      <div key={d} className="ts-cell hours">
                        <input
                          type="number"
                          min={0}
                          max={8}
                          value={hours[p.id][i]}
                          onChange={e => updateHour(p.id, i, e.target.value)}
                        />
                      </div>
                    ))}
                    <div className="ts-cell total">{hours[p.id].reduce((a, b) => a + b, 0)}h</div>
                  </React.Fragment>
                ))}

                <div className="ts-cell ts-footer">Daily Total</div>
                {days.map((d, i) => {
                  const t = projects.reduce((a, p) => a + hours[p.id][i], 0);
                  return (
                    <div key={d} className="ts-cell ts-footer" style={{
                      textAlign: 'center',
                      color: t > 8 ? 'var(--red)' : t === 8 ? 'var(--green)' : 'var(--text2)',
                    }}>
                      {t}h
                    </div>
                  );
                })}
                <div className="ts-cell ts-footer total">
                  {projects.reduce((a, p) => a + hours[p.id].reduce((x, y) => x + y, 0), 0)}h
                </div>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="form-group" style={{ width: 300 }}>
              <label>Notes / Description</label>
              <textarea placeholder="Describe your work this week..." />
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn btn-secondary">Save Draft</button>
              <button className="btn btn-primary">📤 Submit for Approval</button>
            </div>
          </div>
        </div>
      )}

      {tab === 'history' && (
        <div className="card">
          <div className="card-header"><div className="card-title">Timesheet History</div></div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>ID</th><th>Week</th><th>Project</th><th>Hours</th><th>Submitted</th><th>Status</th></tr>
              </thead>
              <tbody>
                {TIMESHEETS.map(t => (
                  <tr key={t.id}>
                    <td style={{ fontFamily: 'monospace', fontSize: 11, color: 'var(--accent)' }}>{t.id}</td>
                    <td style={{ fontSize: 12 }}>{t.week}</td>
                    <td>{t.project}</td>
                    <td style={{ fontWeight: 700 }}>{t.hours}h</td>
                    <td style={{ fontSize: 12, color: 'var(--text2)' }}>{t.submitted}</td>
                    <td>{statusBadge(t.status)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'approvals' && (
        <div>
          {TIMESHEETS.filter(t => t.status === 'Pending').map(t => (
            <div key={t.id} className="approval-card">
              <div style={{
                width: 40, height: 40, borderRadius: '50%',
                background: 'var(--accent-g)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 700, color: '#fff',
              }}>
                {t.employee.split(' ').map(w => w[0]).join('')}
              </div>
              <div className="approval-info">
                <div className="approval-name">{t.employee}</div>
                <div className="approval-meta">{t.project} · {t.hours}h · {t.week} · Submitted {t.submitted}</div>
              </div>
              <div className="approval-actions">
                <button className="btn btn-sm btn-success">✓ Approve</button>
                <button className="btn btn-sm btn-danger">✗ Reject</button>
                <button className="btn btn-sm btn-secondary">💬 Comment</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
